// Mechanical source-data conversion: support file:// previews without fetch requests.
const fs=require('node:fs');
const read=name=>JSON.parse(fs.readFileSync('assets/atlas/'+name,'utf8').replace(/^\uFEFF/,''));
const data={globe:read('world-110m-adjusted.json'),detail:read('world-50m-adjusted.json'),china:read('china-provinces.json'),usa:read('us-states.json')};
fs.writeFileSync('assets/atlas/geography.js','window.TRAVEL_GEOGRAPHY='+JSON.stringify(data)+';\n');
console.log('Local atlas prepared:',fs.statSync('assets/atlas/geography.js').size,'bytes');
