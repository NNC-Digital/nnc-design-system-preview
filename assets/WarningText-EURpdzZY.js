import{b as t,R as n}from"./iframe-CFqLI1FY.js";const s=t.div`
  max-width: 750px;
  margin: 20px 0px;
  margin-top: 65px;
  padding: 25px;
  padding-top: 0;
  background: ${e=>e.$isWarning?e.theme.theme_vars.colours.focus:e.theme.theme_vars.colours.secondary}80;
  border-radius: ${e=>e.theme.theme_vars.border_radius};

  a {
    color: ${e=>e.theme.theme_vars.colours.black} !important;
  }
`,o=t.div`
  background: ${e=>e.$isWarning?e.theme.theme_vars.colours.focus:e.theme.theme_vars.colours.secondary};
  position: relative;
  margin-left: -25px;
  margin-bottom: 0;
  top: -20px;
  display: inline-block;
  padding: 8px 25px;
  font-weight: 600;
  font-size: 24px;
  font-size: 1.3rem;
  line-height: 1.25;
  border-radius: ${e=>e.theme.theme_vars.border_radius};

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    font-size: 36px;
    font-size: 1.5rem;
    max-width: 960px;
  }
`,l=t.div``,r=({title:e,isWarning:a=!1,children:i})=>n.createElement(s,{$isWarning:a,"data-testid":"WarningText"},n.createElement(o,{$isWarning:a},e),n.createElement(l,null,i));try{r.displayName="WarningText",r.__docgenInfo={description:"Display text as a highlight or warning with a title",displayName:"WarningText",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/slices/WarningText/WarningText.tsx",methods:[],props:{title:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/WarningText/WarningText.types.ts",name:"WarningTextProps"}],description:"The title of the warning",name:"title",parent:{fileName:"nnc-design-system/src/library/slices/WarningText/WarningText.types.ts",name:"WarningTextProps"},required:!0,tags:{},type:{name:"string"}},isWarning:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/slices/WarningText/WarningText.types.ts",name:"WarningTextProps"}],description:"Optional to change the colour from a secondary colour to warning",name:"isWarning",parent:{fileName:"nnc-design-system/src/library/slices/WarningText/WarningText.types.ts",name:"WarningTextProps"},required:!1,tags:{},type:{name:"boolean"}},children:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/WarningText/WarningText.types.ts",name:"WarningTextProps"}],description:"The WarningText contents",name:"children",parent:{fileName:"nnc-design-system/src/library/slices/WarningText/WarningText.types.ts",name:"WarningTextProps"},required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{r as W};
