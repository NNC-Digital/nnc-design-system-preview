import{b as n,R as t}from"./iframe-CFqLI1FY.js";const p=n.div`
  display: block;
  border-top: 1px solid ${e=>e.theme.theme_vars.colours.grey}80;
  margin: ${e=>e.theme.theme_vars.spacingSizes.medium} 0;
`,o=n.a`
  display: flex;
  padding: ${e=>e.theme.theme_vars.spacingSizes.medium} 0;
  border-bottom: 1px solid ${e=>e.theme.theme_vars.colours.grey}80;
  ${e=>e.theme.fontStyles};
  ${e=>e.theme.linkStyles};
  text-decoration: none !important;

  &:hover {
    ${e=>e.theme.linkStylesHover};
    text-decoration: underline !important;
    text-decoration-style: dashed !important;
  }

  &:focus {
    ${e=>e.theme.linkStylesFocus};
  }

  &:active {
    ${e=>e.theme.linkStylesActive};
  }
`,i=n.span`
  font-size: 0.9rem;
  text-decoration: underline;
`,l=n.div`
  margin-right: ${e=>e.theme.theme_vars.spacingSizes.small};
  text-decoration: none;
`,c=n.div`
  flex-grow: 1;
`,m=({contents:e,currentPath:d})=>{const s=()=>e.findIndex(u=>u.url===d),r=s()<e.length-1?e[s()+1]:void 0,a=s()!==0?e[s()-1]:void 0;return t.createElement(p,{"data-testid":"ContentsNavigation"},a&&t.createElement(o,{href:a.url},t.createElement(l,null,"←"),t.createElement(c,null,"Previous",t.createElement("br",null),t.createElement(i,null,a.title))),r&&t.createElement(o,{href:r.url},t.createElement(l,null,"→"),t.createElement(c,null,"Next",t.createElement("br",null),t.createElement(i,null,r.title))))};try{m.displayName="ContentsNavigation",m.__docgenInfo={description:"",displayName:"ContentsNavigation",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/ContentsNavigation/ContentsNavigation.tsx",methods:[],props:{contents:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/Contents/Contents.types.ts",name:"ContentsProps"}],description:"An array of content links",name:"contents",parent:{fileName:"nnc-design-system/src/library/structure/Contents/Contents.types.ts",name:"ContentsProps"},required:!0,tags:{},type:{name:"ContentLink[]"}},currentPath:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/Contents/Contents.types.ts",name:"ContentsProps"}],description:"The optional current path",name:"currentPath",parent:{fileName:"nnc-design-system/src/library/structure/Contents/Contents.types.ts",name:"ContentsProps"},required:!1,tags:{},type:{name:"string"}},title:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/Contents/Contents.types.ts",name:"ContentsProps"}],description:"The optional contents title, defaults to 'Contents'",name:"title",parent:{fileName:"nnc-design-system/src/library/structure/Contents/Contents.types.ts",name:"ContentsProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{m as C};
