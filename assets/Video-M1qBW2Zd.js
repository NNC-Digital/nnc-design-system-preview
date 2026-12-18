import{b as d,r as n,R as i}from"./iframe-CFqLI1FY.js";import{w as y}from"./cookies-eTrdNKtl.js";var r=(e=>(e.YouTube="YouTube",e.Vimeo="Vimeo",e))(r||{});const V=d.figure`
  display: block;
  padding-top: 56.25%;
  position: relative;
  margin-bottom: 15px;

  iframe {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-style: none;
  }
`,f=d.a`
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
`,l=({video_id:e,provider:a,description:t,allowCookies:c,...b})=>{const m=y(c),[p,u]=n.useState(!1);let s,o;return a==r.YouTube&&(s=`https://www.youtube.com/watch?v=${e}`,o=`https://www.youtube.com/embed/${e}?rel=0&cc_load_policy=1`),a==r.Vimeo&&(s=`https://vimeo.com/${e}`,o=`https://player.vimeo.com/video/${e}`),n.useEffect(()=>{u(!0)},[]),i.createElement(i.Fragment,null,m&&p?i.createElement(V,{"data-testid":"Video"},i.createElement("iframe",{src:o,title:t,allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen;","data-testid":"VideoIframe"})):i.createElement(f,{href:s,title:t,"data-testid":"VideoLink"},t))};try{l.displayName="Video",l.__docgenInfo={description:"A responsive video embed for YouTube or Vimeo",displayName:"Video",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/slices/Video/Video.tsx",methods:[],props:{video_id:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Video/Video.types.ts",name:"VideoProps"}],description:"The unique video id",name:"video_id",parent:{fileName:"nnc-design-system/src/library/slices/Video/Video.types.ts",name:"VideoProps"},required:!0,tags:{},type:{name:"string"}},provider:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Video/Video.types.ts",name:"VideoProps"}],description:"The video streaming provider",name:"provider",parent:{fileName:"nnc-design-system/src/library/slices/Video/Video.types.ts",name:"VideoProps"},required:!0,tags:{},type:{name:"enum",raw:"VideoProvider",value:[{value:'"YouTube"',description:"",fullComment:"",tags:{}},{value:'"Vimeo"',description:"",fullComment:"",tags:{}}]}},description:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Video/Video.types.ts",name:"VideoProps"}],description:"The description link text displayed when cookies are disabled",name:"description",parent:{fileName:"nnc-design-system/src/library/slices/Video/Video.types.ts",name:"VideoProps"},required:!0,tags:{},type:{name:"string"}},allowCookies:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Video/Video.types.ts",name:"VideoProps"}],description:"Allow overriding if cookies are allowed",name:"allowCookies",parent:{fileName:"nnc-design-system/src/library/slices/Video/Video.types.ts",name:"VideoProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{l as V,r as a};
