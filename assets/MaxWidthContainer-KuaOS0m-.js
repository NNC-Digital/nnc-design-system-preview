import{b as i,R as t}from"./iframe-CFqLI1FY.js";const l=(e,a)=>a||e?0:"50px",m=i.div`
  background: ${e=>e.$noBackground?"transparent":e.theme.cardinal_name==="north"?e.theme.theme_vars.colours.grey_light+"7a":e.theme.theme_vars.colours.white};
  overflow: ${e=>e.$noPadding?"hidden":"visible"};
  padding-bottom: ${({$noBackground:e,$noPadding:a})=>l(e,a)};
`,c=i.div`
  ${e=>e.theme.fontStyles}
  padding-right: ${e=>e.theme.theme_vars.spacingSizes.medium};
  padding-left: ${e=>e.theme.theme_vars.spacingSizes.medium};
  overflow: ${e=>e.$overflowVisible?"visible":"hidden"};

  pre {
    font-family: monospace;
    white-space: pre;
  }
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    margin-right: ${e=>e.theme.theme_vars.spacingSizes.large};
    margin-left: ${e=>e.theme.theme_vars.spacingSizes.large};
    padding-left: ${e=>e.theme.theme_vars.spacingSizes.small};
    padding-right: ${e=>e.theme.theme_vars.spacingSizes.small};
  }

  @media screen and (min-width: calc(${e=>e.theme.theme_vars.breakpoints.l} + 60px)) {
    margin-right: auto;
    margin-left: auto;
    padding-left: ${e=>e.theme.theme_vars.spacingSizes.small};
    padding-right: ${e=>e.theme.theme_vars.spacingSizes.small};
    max-width: ${e=>e.theme.theme_vars.breakpoints.l};
  }
`,n=({children:e,classes:a,noBackground:r=!1,noPadding:s=!1,overflowVisible:o=!1,...d})=>t.createElement(m,{$noBackground:r,$noPadding:s},t.createElement(c,{className:a,$overflowVisible:o,...d},e));try{n.displayName="MaxWidthContainer",n.__docgenInfo={description:"A container for holding the main content of a page",displayName:"MaxWidthContainer",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/MaxWidthContainer/MaxWidthContainer.tsx",methods:[],props:{classes:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/MaxWidthContainer/MaxWidthContainer.types.ts",name:"MaxWidthContainerProps"}],description:"Any unique class names to apply to the page container outer div",name:"classes",parent:{fileName:"nnc-design-system/src/library/structure/MaxWidthContainer/MaxWidthContainer.types.ts",name:"MaxWidthContainerProps"},required:!1,tags:{},type:{name:"string"}},noBackground:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/MaxWidthContainer/MaxWidthContainer.types.ts",name:"MaxWidthContainerProps"}],description:"Remove background colour",name:"noBackground",parent:{fileName:"nnc-design-system/src/library/structure/MaxWidthContainer/MaxWidthContainer.types.ts",name:"MaxWidthContainerProps"},required:!1,tags:{},type:{name:"boolean"}},noPadding:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/MaxWidthContainer/MaxWidthContainer.types.ts",name:"MaxWidthContainerProps"}],description:"Remove bottom padding",name:"noPadding",parent:{fileName:"nnc-design-system/src/library/structure/MaxWidthContainer/MaxWidthContainer.types.ts",name:"MaxWidthContainerProps"},required:!1,tags:{},type:{name:"boolean"}},overflowVisible:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/MaxWidthContainer/MaxWidthContainer.types.ts",name:"MaxWidthContainerProps"}],description:"Allow overflow to be visible in inner div (only makes sense with padding allowed)",name:"overflowVisible",parent:{fileName:"nnc-design-system/src/library/structure/MaxWidthContainer/MaxWidthContainer.types.ts",name:"MaxWidthContainerProps"},required:!1,tags:{},type:{name:"boolean"}},children:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/MaxWidthContainer/MaxWidthContainer.types.ts",name:"MaxWidthContainerProps"}],description:"The MaxWidthContainer contents",name:"children",parent:{fileName:"nnc-design-system/src/library/structure/MaxWidthContainer/MaxWidthContainer.types.ts",name:"MaxWidthContainerProps"},required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{n as M};
