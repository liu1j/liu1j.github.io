// Run after updating the atlas: node validate-travel.cjs (no npm dependencies).
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const topo=require('./assets/vendor/topojson-client.min.js');
const context={window:{}};vm.runInNewContext(fs.readFileSync('travel-data.js','utf8'),context);
const data=context.window.SITE_TRAVEL;
const unique=(items,key,label)=>assert.equal(new Set(items.map(key)).size,items.length,'Duplicate '+label);
const localized=item=>{assert(item.name.zh&&item.name.en,'Missing bilingual name: '+(item.id||item.code))};
unique(data.countries,c=>c.code,'country code');unique(data.countries,c=>Number(c.id),'country geometry');
unique(data.regions,r=>r.country+':'+r.id,'region');unique(data.cities,p=>p.id,'place id');
unique(data.cities,p=>p.country+':'+p.name.zh,'Chinese place');unique(data.cities,p=>p.country+':'+p.name.en,'English place');
const globe=JSON.parse(fs.readFileSync('assets/atlas/world-110m-adjusted.json','utf8'));
const detail=JSON.parse(fs.readFileSync('assets/atlas/world-50m-adjusted.json','utf8'));
const china=JSON.parse(fs.readFileSync('assets/atlas/china-provinces.json','utf8')).features;
const usa=JSON.parse(fs.readFileSync('assets/atlas/us-states.json','utf8'));
const regionKeys=new Set([...china.map(f=>'CN:'+f.properties.adcode),...topo.feature(usa,usa.objects.states).features.map(f=>'US:'+f.id)]);
for(const country of data.countries){
 localized(country);
 assert(globe.objects.countries.geometries.some(f=>Number(f.id)===Number(country.id)),'Missing globe geometry: '+country.code);
 assert(detail.objects.countries.geometries.some(f=>Number(f.id)===Number(country.id)),'Missing map geometry: '+country.code);
}
for(const region of data.regions){localized(region);assert(regionKeys.has(region.country+':'+region.id),'Missing province/state geometry: '+region.id)}
for(const place of data.cities){
 localized(place);const country=data.countries.find(c=>c.code===place.country);assert(country,'Unknown country: '+place.id);
 assert(place.coordinates.length===2&&place.coordinates.every(Number.isFinite),'Invalid coordinates: '+place.id);
 const [lon,lat]=place.coordinates;assert(lon>=-180&&lon<=180&&lat>=-90&&lat<=90,'Coordinates out of range: '+place.id);
 if(country.hierarchy)assert(data.regions.some(r=>r.country===place.country&&r.id===place.region),'Missing region metadata: '+place.id);
}
console.log('PASS unique ids and names, bilingual labels, coordinates, country and province/state geometry.');
console.log(data.cities.length+' places in '+new Set(data.cities.map(p=>p.country)).size+' countries; '+data.regions.length+' province/state entries.');
