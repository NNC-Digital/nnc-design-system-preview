import{b as o,R as n}from"./iframe-CFqLI1FY.js";import{H as r}from"./Heading-C1UXcmlm.js";import{D as c}from"./DynamicIcon-BiQ-AOsi.js";const d=o.div`
  display: flex;
  -webkit-flex-direction: row;
  -moz-flex-direction: row;
  -ms-flex-direction: row;
  flex-direction: row;
  align-items: center;
  justify-content: left;
  flex-wrap: wrap;

  h1,
  h2,
  h3,
  h4 {
    margin: 0;
    vertical-align: middle;
    display: inline-block;
    width: calc(100% - 65px);
    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
      width: calc(100% - 85px);
    }
  }

  .service-icon-hover {
    display: none;
  }

  &:hover {
    .service-icon {
      display: ${e=>e.$hasHover?"none":"block"};
    }
    .service-icon-hover {
      display: ${e=>e.$hasHover?"block":"none"};
    }
  }
`,i=({level:e=2,text:t,icon:a,hasHover:s=!1})=>n.createElement(d,{"data-testid":"HeadingWithIcon",$hasHover:s},n.createElement(c,{icon:a,level:e}),n.createElement(r,{text:t,level:e}));try{i.displayName="HeadingWithIcon",i.__docgenInfo={description:"A Heading With an Icon - used for service landing pages",displayName:"HeadingWithIcon",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/HeadingWithIcon/HeadingWithIcon.tsx",methods:[],props:{level:{defaultValue:{value:"2"},declarations:[{fileName:"nnc-design-system/src/library/components/HeadingWithIcon/HeadingWithIcon.types.ts",name:"HeadingWithIconProps"}],description:"What level of heading is this?",name:"level",parent:{fileName:"nnc-design-system/src/library/components/HeadingWithIcon/HeadingWithIcon.types.ts",name:"HeadingWithIconProps"},required:!1,tags:{},type:{name:"number"}},text:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/HeadingWithIcon/HeadingWithIcon.types.ts",name:"HeadingWithIconProps"}],description:"The text of the title",name:"text",parent:{fileName:"nnc-design-system/src/library/components/HeadingWithIcon/HeadingWithIcon.types.ts",name:"HeadingWithIconProps"},required:!0,tags:{},type:{name:"string"}},icon:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/HeadingWithIcon/HeadingWithIcon.types.ts",name:"HeadingWithIconProps"}],description:"The icon",name:"icon",parent:{fileName:"nnc-design-system/src/library/components/HeadingWithIcon/HeadingWithIcon.types.ts",name:"HeadingWithIconProps"},required:!0,tags:{},type:{name:"string"}},hasHover:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/HeadingWithIcon/HeadingWithIcon.types.ts",name:"HeadingWithIconProps"}],description:"Should there be a hover effect on the icon",name:"hasHover",parent:{fileName:"nnc-design-system/src/library/components/HeadingWithIcon/HeadingWithIcon.types.ts",name:"HeadingWithIconProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{i as H};
