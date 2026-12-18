import{b as t,R as a}from"./iframe-CFqLI1FY.js";import{s as l}from"./index-BdbJnje4.js";import{H as d}from"./Heading-C1UXcmlm.js";const y=t.div`
  border: ${e=>e.$hasHeading?`1px solid ${e.theme.theme_vars.colours.grey}`:"none"};
  margin: ${e=>e.$hasMargin?e.theme.theme_vars.spacingSizes.medium:0} 0;
`,c=t.div`
  background-color: ${e=>e.theme.theme_vars.colours.grey_light};
  width: 100%;
  padding: ${e=>e.theme.theme_vars.spacingSizes.small};
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.medium};

  h3 {
    margin: 0;
  }
`,p=t.dl`
  display: table;
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
`,u=t.div`
  border-bottom: ${e=>e.$hasBorders?`1px solid ${e.theme.theme_vars.colours.grey}`:"none"};
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.small};

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    display: table-row;
  }

  @media print {
    display: table-row;
    border-bottom: none;
  }
`,h=t.dt`
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.small};
  font-weight: bold;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    display: table-cell;
    padding: ${e=>e.theme.theme_vars.spacingSizes.small};
    width: 30%;
    vertical-align: middle;
  }

  @media print {
    display: table-cell;
    width: 30%;
  }
`,g=t.dd`
  overflow-wrap: break-word;
  width: 100%;
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.small};

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    display: table-cell;
    width: 70%;
    padding: ${e=>e.theme.theme_vars.spacingSizes.small};
  }

  @media print {
    display: table-cell;
    width: 70%;
  }
`,r=({terms:e,hasMargin:i=!0,hasBorders:n=!0,heading:s})=>a.createElement(y,{$hasHeading:s,$hasMargin:i},s&&a.createElement(c,null,a.createElement(d,{level:3,text:s})),a.createElement(p,{"data-testid":"SummaryList"},e.map((m,o)=>a.createElement(u,{key:o,$hasBorders:n},a.createElement(h,null,m.term),a.createElement(g,{dangerouslySetInnerHTML:{__html:l(m.detail)}})))));try{r.displayName="SummaryList",r.__docgenInfo={description:"",displayName:"SummaryList",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/SummaryList/SummaryList.tsx",methods:[],props:{terms:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/SummaryList/SummaryList.types.ts",name:"SummaryListProps"}],description:"An array of SummaryRowProps",name:"terms",parent:{fileName:"nnc-design-system/src/library/components/SummaryList/SummaryList.types.ts",name:"SummaryListProps"},required:!0,tags:{},type:{name:"SummaryRowProps[]"}},hasMargin:{defaultValue:{value:"true"},declarations:[{fileName:"nnc-design-system/src/library/components/SummaryList/SummaryList.types.ts",name:"SummaryListProps"}],description:"Option to remove margin (default is true)",name:"hasMargin",parent:{fileName:"nnc-design-system/src/library/components/SummaryList/SummaryList.types.ts",name:"SummaryListProps"},required:!1,tags:{},type:{name:"boolean"}},hasBorders:{defaultValue:{value:"true"},declarations:[{fileName:"nnc-design-system/src/library/components/SummaryList/SummaryList.types.ts",name:"SummaryListProps"}],description:"Option to show borders (default is true)",name:"hasBorders",parent:{fileName:"nnc-design-system/src/library/components/SummaryList/SummaryList.types.ts",name:"SummaryListProps"},required:!1,tags:{},type:{name:"boolean"}},heading:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/SummaryList/SummaryList.types.ts",name:"SummaryListProps"}],description:"Optional heading for the summary list",name:"heading",parent:{fileName:"nnc-design-system/src/library/components/SummaryList/SummaryList.types.ts",name:"SummaryListProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{r as S};
