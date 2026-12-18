import{b as n,R as r}from"./iframe-CFqLI1FY.js";import{H as l}from"./Heading-C1UXcmlm.js";const c=n.div`
  border: solid 4px;
  border-radius: ${e=>e.theme.theme_vars.border_radius};
  border-color: ${e=>e.$alertType==="alert"?e.theme.theme_vars.colours.negative:e.$alertType==="warning"?e.theme.theme_vars.colours.focus:e.$alertType==="positive"?e.theme.theme_vars.colours.positive:e.$alertType==="london_bridge"?e.theme.theme_vars.colours.black:e.theme.theme_vars.colours.negative};

  padding: 15px;
  margin-bottom: 25px;
  display: flex;
  justify-content: center;
  margin-top: ${e=>e.$hasTopSpacing?"25px":"0"};

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    padding: 20px;
    border-width: 6px;
  }
`,o=n.div`
  width: 100%;

  p {
    margin-bottom: 15px;

    &:last-of-type {
      margin-bottom: 0;
    }
    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
      min-width: 100%;
    }
  }

  h2 {
    margin-top: 0;
    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
      min-width: 100%;
    }
  }
`,t=({title:e,hasTopSpacing:a=!1,alertType:i="alert",children:s})=>r.createElement(c,{$alertType:i,"data-testid":"AlertBannerService",$hasTopSpacing:a},r.createElement(o,{"data-testid":"AlertBannerServiceInner"},e?.trim()&&r.createElement(l,{text:e}),s));try{t.displayName="AlertBannerService",t.__docgenInfo={description:`A banner to be displayed at the top of a page before the main content
to draw the viewer's attention to an alert notice`,displayName:"AlertBannerService",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/AlertBannerService/AlertBannerService.tsx",methods:[],props:{title:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/AlertBannerService/AlertBannerService.types.ts",name:"AlertBannerServiceProps"}],description:"The optional title of this alert banner",name:"title",parent:{fileName:"nnc-design-system/src/library/structure/AlertBannerService/AlertBannerService.types.ts",name:"AlertBannerServiceProps"},required:!1,tags:{},type:{name:"string"}},hasTopSpacing:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/AlertBannerService/AlertBannerService.types.ts",name:"AlertBannerServiceProps"}],description:"Set to true for additional margin above the alert banner",name:"hasTopSpacing",parent:{fileName:"nnc-design-system/src/library/structure/AlertBannerService/AlertBannerService.types.ts",name:"AlertBannerServiceProps"},required:!1,tags:{},type:{name:"boolean"}},alertType:{defaultValue:{value:"alert"},declarations:[{fileName:"nnc-design-system/src/library/structure/AlertBannerService/AlertBannerService.types.ts",name:"AlertBannerServiceProps"}],description:"The type of alert banner",name:"alertType",parent:{fileName:"nnc-design-system/src/library/structure/AlertBannerService/AlertBannerService.types.ts",name:"AlertBannerServiceProps"},required:!1,tags:{},type:{name:"enum",raw:'"alert" | "warning" | "positive" | "london_bridge"',value:[{value:'"alert"'},{value:'"warning"'},{value:'"positive"'},{value:'"london_bridge"'}]}},children:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/AlertBannerService/AlertBannerService.types.ts",name:"AlertBannerServiceProps"}],description:"All child content for the alert banner",name:"children",parent:{fileName:"nnc-design-system/src/library/structure/AlertBannerService/AlertBannerService.types.ts",name:"AlertBannerServiceProps"},required:!0,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{t as A};
