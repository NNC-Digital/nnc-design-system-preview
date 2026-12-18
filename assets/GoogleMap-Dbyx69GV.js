import{b as s,r as c,R as a}from"./iframe-CFqLI1FY.js";import{w as G}from"./cookies-eTrdNKtl.js";import{H as b}from"./Heading-C1UXcmlm.js";import{A as u}from"./AlertBannerService-DDsfEvVx.js";import{s as v}from"./index-BdbJnje4.js";const m=s.div``,w=s.div`
  ${e=>e.theme.fontStyles};
  margin-bottom: 15px;

  /* re-style bold and italic elements within the content */
  strong,
  b {
    font-weight: bold;
  }
  em,
  i {
    font-style: italic;
  }

  /* style links within the content correctly though ideally there won't be any */
  a {
    ${e=>e.theme.linkStyles};
  }
  a:hover {
    ${e=>e.theme.linkStylesHover};
  }
  a:focus {
    ${e=>e.theme.linkStylesFocus};
  }
  a:active {
    ${e=>e.theme.linkStylesActive};
  }
`,k=s.figure`
  display: block;
  position: relative;
  overflow: hidden;
  width: 100%;
  padding-top: 75%; /* 4:3 aspect ratio */
  @media screen and (orientation: portrait) {
    padding-top: 133%; /* 3:4 aspect ratio for phones */
  }
  margin-bottom: 15px;
`,E=s.iframe`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  width: 100%;
  height: 100%;
`,g=s.a`
  ${e=>e.theme.fontStyles};
  ${e=>e.theme.linkStyles};
  margin-bottom: 15px;
  display: block;

  &:hover {
    ${e=>e.theme.linkStylesHover};
  }

  &:focus {
    ${e=>e.theme.linkStylesFocus};
  }

  &:active {
    ${e=>e.theme.linkStylesActive};
  }
`,S=s(g)`
  ${e=>e.theme.visuallyHidden};
`,d=({title:e,description:r,iframe_html:y,link_title:n,link_url:t,allowCookies:h})=>{const l=G(h),[i,f]=c.useState(!1),p=y.match(/src="([^"]+)"/gi);let o=p?.length==1?p[0].replace('src="',""):"";return o&&(o=o.match(/^https:\/\/www.google.com\/maps/gi)?.length==1?o:""),t&&(t=t.match(/^https:\/\/goo.gl\/maps|https:\/\/www.google.com\/maps/gi)?.length==1?t:""),c.useEffect(()=>{f(!0)},[]),a.createElement(a.Fragment,null,a.createElement(m,null,e&&a.createElement(b,{level:3,text:e}),r&&a.createElement(w,{dangerouslySetInnerHTML:{__html:v(r)}}),(!t||!o)&&a.createElement(u,{alertType:"warning",title:"Invalid map"},"Embedded map contains invalid ",!t&&"link",!t&&!o&&" and ",!o&&"iframe data","; please report this to the content editor"),l&&o&&i&&a.createElement(k,{"data-testid":"GoogleMapContainer"},a.createElement(E,{src:o,"data-testid":"GoogleMapIframe",title:e||"Embedded map","aria-hidden":"true"})),l&&t&&i&&a.createElement(m,null,a.createElement(S,{href:t},n||"Google Maps link")),!l&&t&&i&&a.createElement(g,{href:t},n||"Google Maps link")))};try{d.displayName="GoogleMap",d.__docgenInfo={description:"A responsive Google Maps embed",displayName:"GoogleMap",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/slices/GoogleMap/GoogleMap.tsx",methods:[],props:{title:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/GoogleMap/GoogleMap.types.ts",name:"GoogleMapProps"}],description:"Title text. Optional.",name:"title",parent:{fileName:"nnc-design-system/src/library/slices/GoogleMap/GoogleMap.types.ts",name:"GoogleMapProps"},required:!1,tags:{},type:{name:"string"}},description:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/GoogleMap/GoogleMap.types.ts",name:"GoogleMapProps"}],description:"The description text displayed under the title and above the map. Optional.",name:"description",parent:{fileName:"nnc-design-system/src/library/slices/GoogleMap/GoogleMap.types.ts",name:"GoogleMapProps"},required:!1,tags:{},type:{name:"string"}},iframe_html:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/GoogleMap/GoogleMap.types.ts",name:"GoogleMapProps"}],description:`The map's iframe code as provide by the 'Embed a map' sharing option on Google Maps.
Used if cookies have been accepted.`,name:"iframe_html",parent:{fileName:"nnc-design-system/src/library/slices/GoogleMap/GoogleMap.types.ts",name:"GoogleMapProps"},required:!0,tags:{},type:{name:"string"}},link_url:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/GoogleMap/GoogleMap.types.ts",name:"GoogleMapProps"}],description:`The map's URL as provided by the 'Send a link' sharing option on Google Maps.
Used if cookies have not been accepted; a link will be displayed instead of an embed.`,name:"link_url",parent:{fileName:"nnc-design-system/src/library/slices/GoogleMap/GoogleMap.types.ts",name:"GoogleMapProps"},required:!0,tags:{},type:{name:"string"}},link_title:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/GoogleMap/GoogleMap.types.ts",name:"GoogleMapProps"}],description:"Title for the link used if cookies were not accepted. Optional.",name:"link_title",parent:{fileName:"nnc-design-system/src/library/slices/GoogleMap/GoogleMap.types.ts",name:"GoogleMapProps"},required:!1,tags:{},type:{name:"string"}},allowCookies:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/GoogleMap/GoogleMap.types.ts",name:"GoogleMapProps"}],description:"Allow overriding if cookies are allowed (for stories).",name:"allowCookies",parent:{fileName:"nnc-design-system/src/library/slices/GoogleMap/GoogleMap.types.ts",name:"GoogleMapProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{d as G};
