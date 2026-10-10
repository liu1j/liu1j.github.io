# Journey atlas

Retrieved 2026-10-09. Libraries and boundaries are served locally; no external map tiles or API token.

- Global countries: Natural Earth via world-atlas 2.0.2, https://github.com/topojson/world-atlas . Natural Earth data is public domain: https://www.naturalearthdata.com/about/terms-of-use/ . Conversion code license at LICENSE-world-atlas.txt.
- China provinces: Alibaba Cloud DataV, https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json . Attribution appears beneath the visualization.
- US states: us-atlas 3.0.1, https://github.com/topojson/us-atlas (US Census Bureau source). Conversion code license at LICENSE-us-atlas.txt.
- Approximate place coordinates: GeoNames cities15000, https://download.geonames.org/export/dump/ (retrieved 2026-10-09), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/ . Rounded to four decimal places where appropriate; original 12 city coordinates retained. Attribution appears beneath the map. The full gazetteer is not distributed or loaded by visitors.
- Additional representative points: Bali island via https://www.geonames.org/search.html?country=ID&q=Bali ; Lingshui county via https://www.geonames.org/advanced-search.html?q=Hai+Nan+Province ; Oahu island via USGS https://pubs.usgs.gov/pp/pp1590/pdf/Locator.pdf ; Antelope Canyon via Apple Maps https://maps.apple.com/?ll=36.8614,-111.3745&q=Antelope%20Canyon . Xiong'an uses an approximate representative coordinate, not a specific address. Aba and Liangshan use approximate administrative-seat points; the labels remain prefectures, not inferred visits to individual cities.
- D3 7.9.0: https://d3js.org/ (ISC), license at assets/vendor/LICENSE-d3.txt.
- TopoJSON client 3.1.0: https://github.com/topojson/topojson-client (ISC), license at assets/vendor/LICENSE-topojson.txt.
- Country-list flags: the 10 corresponding `flags/4x3/*.svg` files from flag-icons, https://github.com/lipis/flag-icons/tree/086f7e97d657358203916dbe84f61c2bccaa81eb/flags/4x3 (MIT), license at LICENSE-flags.txt. Inlined into `travel.js` after whitespace/root-element removal, namespace-safe ID prefixing and conversion from `xlink:href` to SVG 2 `href`. Full-color flag artwork is unchanged. Only the visited countries are bundled; visitors load no flag library, font, CDN or separate flag images.

`prepare-atlas.cjs` wraps downloaded source data as geography.js for local previews. Globe rotation is west to east at an accelerated speed for browsing, rather than the real 24-hour period.
Place coordinates are approximate city centers or representative area/island/landmark points, not personal location tracks. Visits come only from the owner's supplied list, never inferred from photos. The expanded list has 83 unique places in 10 countries: China 54, Russia 2, Japan 4, South Korea 1, US 13, Australia 3, Indonesia 1, France 1, Italy 3, Switzerland 1. Jersey City uses the GeoNames cities15000 entry 5099836, https://www.geonames.org/US/NJ/largest-cities-in-NewJersey.html , and is assigned to New Jersey (state FIPS 34). Yosemite National Park is a landmark in California (FIPS 06), using the approximate park coordinate listed by NPS at https://npgallery.nps.gov/HFC/AssetDetail/c51f64fd-51dc-400e-b562-d02789c95933 ; this is not a specific visitor location or route. Qinhuangdao is assigned to Hebei; Hong Kong is a Chinese region. No extra visits to Honolulu, Denpasar, Macau, Taiwan or other nearby locations are inferred.

## Selected world-scale boundary presentation

Updated 2026-10-09 at the site owner's explicit request. This is a selected boundary viewpoint, not a statement of actual control or a record of visiting every part of a highlighted country.

- Taiwan's existing geometry is merged into the China feature (156); it is not added as a separate visited-country or city entry.
- Hong Kong's separate 50m geometry (344) is merged into China for consistent coloring and country click handling; its visit is recorded under Chinese region 810000. At 110m it is already generalized into China.
- The eastern China/India disputed-region polygon (Zangnan / southern Tibet) is extracted from the difference between Natural Earth's Chinese-view and default-view China geometries. Only that complete source polygon is transferred; other differences in the Chinese-view dataset are not applied. The same polygon is clipped from overlapping generalized neighboring features, avoiding duplicate fills and hit regions.
- Crimea's isolated polygon is removed from Russia (643) and merged into the unhighlighted Ukraine base feature (804). No visit to Ukraine or Crimea is added.
- The changes are applied to both world-scale globe and flat-map datasets. Country borders, zoom bounds and click containment use the resulting shared topology. Province/state and city-visit data remain unchanged.

Source: Natural Earth 5.1.1, `ne_10m_admin_0_countries_chn` and `ne_10m_admin_0_countries`, https://github.com/nvkelso/natural-earth-vector/tree/ca96624a56bd078437bca8184e78163e5039ad19/10m_cultural . Viewpoint policy: https://www.naturalearthdata.com/about/disputed-boundaries-policy/ . Natural Earth geometry is public domain.

`china-south-claim.json` retains the exact selected source polygon. `world-110m-adjusted.json` and `world-50m-adjusted.json` are generated from the unchanged original world-atlas datasets by `prepare-boundaries.cjs`, using Mapshaper 0.7.83 and its polygon-clipping dependency for build-time processing. Research shapefiles and build dependencies in `boundary-research/` are ignored by Git and never loaded by visitors. The generated geography wrapper contains no additional network requests.

To reproduce: install the one-time dependencies using the command at the top of `prepare-boundaries.cjs`, then run `node prepare-boundaries.cjs`. `node prepare-atlas.cjs` alone wraps the already-adjusted world datasets without resetting this viewpoint.
