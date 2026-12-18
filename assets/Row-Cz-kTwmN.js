import{b as o,R as r}from"./iframe-CFqLI1FY.js";const i=o.div`
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  justify-content: start;
  align-items: stretch;
  margin: 0 -${e=>e.theme.theme_vars.spacingSizes.small};
  border: ${e=>e.$hasBorder?`1px solid ${e.theme.theme_vars.colours.grey}`:"none"};
  list-style: none;
  max-width: none !important;
  min-width: calc(
    100% + ${e=>e.theme.theme_vars.spacingSizes.small} +
      ${e=>e.theme.theme_vars.spacingSizes.small}
  );

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    flex-wrap: ${e=>e.$hasWrap?"wrap":"nowrap"};
  }
`,s=({hasBorder:e=!1,isList:a=!1,hasWrap:n=!0,children:t})=>r.createElement(i,{"data-testid":"Row",$hasBorder:e,$hasWrap:n,as:a?"ul":"div"},t);try{s.displayName="Row",s.__docgenInfo={description:"",displayName:"Row",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/Row/Row.tsx",methods:[],props:{hasBorder:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/Row/Row.types.ts",name:"RowProps"}],description:`Option to display the border
Should only used for demonstrating grid`,name:"hasBorder",parent:{fileName:"nnc-design-system/src/library/components/Row/Row.types.ts",name:"RowProps"},required:!1,tags:{},type:{name:"boolean"}},isList:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/Row/Row.types.ts",name:"RowProps"}],description:"Is the container an unordered list?",name:"isList",parent:{fileName:"nnc-design-system/src/library/components/Row/Row.types.ts",name:"RowProps"},required:!1,tags:{},type:{name:"boolean"}},hasWrap:{defaultValue:{value:"true"},declarations:[{fileName:"nnc-design-system/src/library/components/Row/Row.types.ts",name:"RowProps"}],description:"Option to prevent wrapping",name:"hasWrap",parent:{fileName:"nnc-design-system/src/library/components/Row/Row.types.ts",name:"RowProps"},required:!1,tags:{},type:{name:"boolean"}},children:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Row/Row.types.ts",name:"RowProps"}],description:"The contents of the Row (should be Column)",name:"children",parent:{fileName:"nnc-design-system/src/library/components/Row/Row.types.ts",name:"RowProps"},required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{s as R};
