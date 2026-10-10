// Build the site's explicitly selected world-scale boundary presentation.
// One-time tooling: npm install --prefix boundary-research --no-save --package-lock=false --ignore-scripts mapshaper@0.7.83
// Browser visitors do not load these build dependencies or the research shapefiles.
const fs=require('node:fs');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const d3=require('./assets/vendor/d3.min.js');
const topo=require('./assets/vendor/topojson-client.min.js');
const clipping=require('./boundary-research/node_modules/polygon-clipping');
const mapshaper=path.resolve('boundary-research/node_modules/mapshaper/bin/mapshaper');
const research=path.resolve('boundary-research');
const atlas=path.resolve('assets/atlas');
const sourceRevision='ca96624a56bd078437bca8184e78163e5039ad19';
const read=file=>JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
const asPolygons=geometry=>geometry.type==='Polygon'?[geometry.coordinates]:geometry.coordinates;
const featureOf=coordinates=>({type:'Feature',properties:{},geometry:{type:'MultiPolygon',coordinates}});

async function source(view){
 const base='ne_10m_admin_0_countries'+(view?'_chn':'');
 for(const extension of ['shp','shx','dbf']){
  const target=path.join(research,base+'.'+extension);
  if(!fs.existsSync(target)){
   const response=await fetch('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/'+sourceRevision+'/10m_cultural/'+base+'.'+extension);
   if(!response.ok)throw new Error('Natural Earth source download failed: '+response.status);
   fs.writeFileSync(target,Buffer.from(await response.arrayBuffer()));
  }
 }
 const target=path.join(research,view?'china-pov.json':'china-default.json');
 execFileSync(process.execPath,[mapshaper,path.join(research,base+'.shp'),'-filter',"ADM0_A3 == 'CHN'",'-o','format=geojson',target,'force'],{stdio:'inherit'});
 return read(target).features[0];
}

function adjust(topology,south){
 const features=topo.feature(topology,topology.objects.countries).features;
 const byId=id=>features.find(f=>Number(f.id)===id);
 const china=byId(156),taiwan=byId(158),hongKong=byId(344),russia=byId(643),ukraine=byId(804);
 if(!china||!taiwan||!russia||!ukraine)throw new Error('Expected source features not present');
 // Transfer only the requested eastern China/India claim polygon, not every
 // difference in the Chinese-view source (which contains other disputed areas).
 china.geometry={type:'MultiPolygon',coordinates:clipping.union(asPolygons(china.geometry),asPolygons(taiwan.geometry),south)};
 // Hong Kong is a visited Chinese region, not a separate visited country.
 // It is already generalized into China at 110m; merge its separate 50m feature.
 if(hongKong)china.geometry={type:'MultiPolygon',coordinates:clipping.union(asPolygons(china.geometry),asPolygons(hongKong.geometry))};
 // Clip the same exact mask out of neighboring generalized polygons so the
 // country fills, border mesh and click hit-testing all share one topology.
 for(const id of [356,64,104]){
  const neighbor=byId(id);if(neighbor)neighbor.geometry={type:'MultiPolygon',coordinates:clipping.difference(asPolygons(neighbor.geometry),south)};
 }
 const russianPolygons=asPolygons(russia.geometry);
 const crimea=russianPolygons.filter(coordinates=>d3.geoContains({type:'Polygon',coordinates},[34.1,45.2]));
 if(crimea.length!==1)throw new Error('Crimea could not be isolated safely');
 const b=d3.geoBounds({type:'Polygon',coordinates:crimea[0]});
 if(b[0][0]<31||b[1][0]>38||b[0][1]<43||b[1][1]>48)throw new Error('Unexpected Crimea polygon extent');
 russia.geometry={type:'MultiPolygon',coordinates:russianPolygons.filter(p=>p!==crimea[0])};
 ukraine.geometry={type:'MultiPolygon',coordinates:clipping.union(asPolygons(ukraine.geometry),crimea)};
 return {type:'FeatureCollection',features:features.filter(f=>![158,344].includes(Number(f.id))).map(f=>({...f,properties:{...f.properties,atlasId:String(f.id)}}))};
}

(async()=>{
 fs.mkdirSync(research,{recursive:true});
 const [pov,standard]=await Promise.all([source(true),source(false)]);
 const changes=clipping.difference(asPolygons(pov.geometry),asPolygons(standard.geometry));
 // Select complete source polygons by location; this box is a selector, not
 // a replacement boundary or a hand-drawn clipping edge.
 const south=changes.filter(p=>{const points=p.flat(),xs=points.map(v=>v[0]),ys=points.map(v=>v[1]);return Math.min(...xs)>91&&Math.max(...xs)<98&&Math.min(...ys)>26&&Math.max(...ys)<30});
 if(south.length!==1)throw new Error('Expected one eastern disputed-region source polygon');
 fs.writeFileSync(path.join(atlas,'china-south-claim.json'),JSON.stringify({...featureOf(south),properties:{source:'Natural Earth 5.1.1 Chinese-view / default-view difference',presentation:'Included in China for this site; not a statement of actual control'}})+'\n');
 for(const scale of ['110m','50m']){
  const result=adjust(read(path.join(atlas,'world-'+scale+'.json')),south);
  const intermediate=path.join(research,'adjusted-world-'+scale+'.geojson');
  const target=path.join(atlas,'world-'+scale+'-adjusted.json');
  fs.writeFileSync(intermediate,JSON.stringify(result));
  execFileSync(process.execPath,[mapshaper,intermediate,'-rename-layers','countries','-o','format=topojson','id-field=atlasId','quantization=1000000',target,'force'],{stdio:'inherit'});
  // Planar exporters can invert small polygons crossing +/-180 degrees.
  // Normalize each spherical polygon independently (not the entire country),
  // reversing arc references without changing shared boundary coordinates.
  const output=read(target);
  for(const geometry of output.objects.countries.geometries){
   const feature=topo.feature(output,geometry);
   const polygons=asPolygons(feature.geometry);
   const arcs=geometry.type==='Polygon'?[geometry.arcs]:geometry.arcs;
   polygons.forEach((coordinates,i)=>{if(d3.geoArea({type:'Polygon',coordinates})>2*Math.PI)arcs[i].forEach(ring=>{ring.reverse();for(let j=0;j<ring.length;j++)ring[j]=~ring[j]})});
  }
  fs.writeFileSync(target,JSON.stringify(output)+'\n');
  console.log('Prepared',target,fs.statSync(target).size,'bytes');
 }
 execFileSync(process.execPath,['prepare-atlas.cjs'],{stdio:'inherit'});
})().catch(error=>{console.error(error);process.exitCode=1});
