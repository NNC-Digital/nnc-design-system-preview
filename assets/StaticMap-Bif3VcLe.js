import{b as s,u as M,R as a}from"./iframe-CFqLI1FY.js";import{A as f}from"./CookieBanner-DmvLX5lS.js";const h=s.div`
  display: block;
`,b=s.img`
  max-width: 100%;
`,v=s.div`
  background-color: ${e=>e.theme.theme_vars.colours.focus};
  padding: ${e=>e.theme.theme_vars.spacingSizes.medium};
`,$=s.button`
  outline: none;
  background: transparent;
  border: none;
  margin: 0;
  padding: 0;
  cursor: pointer;
  font-size: ${e=>e.theme.theme_vars.fontSizes.small};
  color: ${e=>e.theme.theme_vars.colours.action};
  text-decoration: underline;
  ${e=>e.theme.theme_vars.linkStyles}

  &:hover {
    ${e=>e.theme.linkStylesHover}
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus}
  }
  &:active {
    ${e=>e.theme.linkStylesActive}
  }
`,i=({centre:e,imageAltText:r,mapMarkers:o=[],mapType:c="roadmap",size:p="640x320",zoom:l=14,apiKey:m})=>{const n=M(),d=m||n.googleMapsApiKey||n.nextPublicGoogleMapsApiKey||"",y=o.map(t=>{const u=t.size??"normal",g=t.colour??"red",S=t.label?`%7Clabel:${t.label}`:"";return`&markers=size:${u}%7Ccolor:${g}${S}%7C${t.lat},${t.lng}`}).join("");return a.createElement(h,{"data-testid":"StaticMap"},a.createElement(v,null,a.createElement("span",null,"To interact with the map, you need to ",a.createElement($,{onClick:f},"accept cookies"),".")),a.createElement(b,{src:`https://maps.googleapis.com/maps/api/staticmap?center=${e}&size=${p}&zoom=${l}&maptype=${c}${y}&key=${d}`,alt:r}))};try{i.displayName="StaticMap",i.__docgenInfo={description:"A static Google map with optional markers",displayName:"StaticMap",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/StaticMap/StaticMap.tsx",methods:[],props:{centre:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/StaticMap/StaticMap.types.ts",name:"StaticMapProps"}],description:"Where to centre the map, in the format lat,lng",name:"centre",parent:{fileName:"nnc-design-system/src/library/components/StaticMap/StaticMap.types.ts",name:"StaticMapProps"},required:!0,tags:{},type:{name:"string"}},imageAltText:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/StaticMap/StaticMap.types.ts",name:"StaticMapProps"}],description:"The alt text for the static map image",name:"imageAltText",parent:{fileName:"nnc-design-system/src/library/components/StaticMap/StaticMap.types.ts",name:"StaticMapProps"},required:!0,tags:{},type:{name:"string"}},mapType:{defaultValue:{value:"roadmap"},declarations:[{fileName:"nnc-design-system/src/library/components/StaticMap/StaticMap.types.ts",name:"StaticMapProps"}],description:"The type of map",name:"mapType",parent:{fileName:"nnc-design-system/src/library/components/StaticMap/StaticMap.types.ts",name:"StaticMapProps"},required:!1,tags:{},type:{name:"enum",raw:'"roadmap" | "satellite" | "terrain" | "hybrid"',value:[{value:'"roadmap"'},{value:'"satellite"'},{value:'"terrain"'},{value:'"hybrid"'}]}},mapMarkers:{defaultValue:{value:"[]"},declarations:[{fileName:"nnc-design-system/src/library/components/StaticMap/StaticMap.types.ts",name:"StaticMapProps"}],description:"An array of map markers",name:"mapMarkers",parent:{fileName:"nnc-design-system/src/library/components/StaticMap/StaticMap.types.ts",name:"StaticMapProps"},required:!1,tags:{},type:{name:"MapMarkerProps[]"}},size:{defaultValue:{value:"640x320"},declarations:[{fileName:"nnc-design-system/src/library/components/StaticMap/StaticMap.types.ts",name:"StaticMapProps"}],description:"The size of the map in the format wxh, such as 640x320",name:"size",parent:{fileName:"nnc-design-system/src/library/components/StaticMap/StaticMap.types.ts",name:"StaticMapProps"},required:!1,tags:{},type:{name:"string"}},zoom:{defaultValue:{value:"14"},declarations:[{fileName:"nnc-design-system/src/library/components/StaticMap/StaticMap.types.ts",name:"StaticMapProps"}],description:"The optional zoom level, between 1 and 20. 1 = world, 20 = buildings",name:"zoom",parent:{fileName:"nnc-design-system/src/library/components/StaticMap/StaticMap.types.ts",name:"StaticMapProps"},required:!1,tags:{},type:{name:"number"}},apiKey:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/StaticMap/StaticMap.types.ts",name:"StaticMapProps"}],description:"Optional Google Maps API key. Falls back to config if not provided.",name:"apiKey",parent:{fileName:"nnc-design-system/src/library/components/StaticMap/StaticMap.types.ts",name:"StaticMapProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{i as S};
