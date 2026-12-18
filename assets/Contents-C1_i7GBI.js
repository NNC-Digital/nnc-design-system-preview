import{b as s,R as t}from"./iframe-CFqLI1FY.js";import{H as l}from"./Heading-C1UXcmlm.js";const m=s.div`
  display: block;
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.large};
  padding-bottom: ${e=>e.theme.theme_vars.spacingSizes.large};
  border-bottom: 1px solid ${e=>e.theme.theme_vars.colours.grey}80;
`,c=s.ul`
  list-style-type: '-';
`,p=s.li`
  margin-bottom: 5px !important;

  &::marker {
    font-size: ${e=>e.theme.theme_vars.spacingSizes.medium};
  }

  &::before {
    display: none;
  }
`,d=s.a`
  display: inline-block;
  padding: ${e=>e.theme.theme_vars.spacingSizes.extra_small} 0;
  ${e=>e.theme.fontStyles};
  ${e=>e.theme.linkStyles};
  margin-left: ${e=>e.theme.theme_vars.spacingSizes.small};

  &:hover {
    ${e=>e.theme.linkStylesHover};
  }

  &:focus {
    ${e=>e.theme.linkStylesFocus};
  }

  &:active {
    ${e=>e.theme.linkStylesActive};
  }
`,u=s.span`
  ${e=>e.theme.fontStyles};
  margin-left: ${e=>e.theme.theme_vars.spacingSizes.small};
`,a=({contents:e,currentPath:r=void 0,title:i="Contents"})=>t.createElement(m,{"data-testid":"Contents"},t.createElement(l,{text:i,level:2}),t.createElement(c,null,e.map((n,o)=>t.createElement(p,{key:o},n.url===r?t.createElement(u,null,n.title):t.createElement(d,{href:n.url,$active:n.url===r},n.title)))));try{a.displayName="Contents",a.__docgenInfo={description:"",displayName:"Contents",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/Contents/Contents.tsx",methods:[],props:{contents:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/Contents/Contents.types.ts",name:"ContentsProps"}],description:"An array of content links",name:"contents",parent:{fileName:"nnc-design-system/src/library/structure/Contents/Contents.types.ts",name:"ContentsProps"},required:!0,tags:{},type:{name:"ContentLink[]"}},currentPath:{defaultValue:{value:"undefined"},declarations:[{fileName:"nnc-design-system/src/library/structure/Contents/Contents.types.ts",name:"ContentsProps"}],description:"The optional current path",name:"currentPath",parent:{fileName:"nnc-design-system/src/library/structure/Contents/Contents.types.ts",name:"ContentsProps"},required:!1,tags:{},type:{name:"string"}},title:{defaultValue:{value:"Contents"},declarations:[{fileName:"nnc-design-system/src/library/structure/Contents/Contents.types.ts",name:"ContentsProps"}],description:"The optional contents title, defaults to 'Contents'",name:"title",parent:{fileName:"nnc-design-system/src/library/structure/Contents/Contents.types.ts",name:"ContentsProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{a as C};
