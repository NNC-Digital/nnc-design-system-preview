import{b as m,g as a,R as n}from"./iframe-CFqLI1FY.js";const u=r=>{if(r.theme.is_memorial===!0)return a`
      background-color: ${r.theme.theme_vars.colours.grey_darkest};
      color: ${r.theme.theme_vars.colours.white};
    `;switch(r.theme.cardinal_name){case"north":return a`
        background-color: ${e=>e.$hasBackground?e.theme.theme_vars.colours.white:"transparent"};
        color: ${e=>e.theme.theme_vars.colours.action};
      `;case"west":return a`
        background-color: ${e=>e.$hasBackground?e.theme.theme_vars.colours.grey_light:"transparent"};
        color: ${e=>e.theme.theme_vars.colours.action_dark};
      `}},o=m.div`
  padding: ${r=>r.$hasPadding?"30px 20px":"0"};
  font-size: 1.2em;
  margin-bottom: 15px;
  ${u}

  p {
    max-width: 100%;
  }

  p:last-of-type {
    margin-bottom: 0;
  }
`,t=({children:r,hasBackground:e=!0,hasPadding:s=!0})=>n.createElement(o,{"data-testid":"Summary",$hasBackground:e,$hasPadding:s},r);try{t.displayName="Summary",t.__docgenInfo={description:"",displayName:"Summary",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/Summary/Summary.tsx",methods:[],props:{hasPadding:{defaultValue:{value:"true"},declarations:[{fileName:"nnc-design-system/src/library/structure/Summary/Summary.types.ts",name:"SummaryProps"}],description:"Should the summary have padding",name:"hasPadding",parent:{fileName:"nnc-design-system/src/library/structure/Summary/Summary.types.ts",name:"SummaryProps"},required:!1,tags:{},type:{name:"boolean"}},hasBackground:{defaultValue:{value:"true"},declarations:[{fileName:"nnc-design-system/src/library/structure/Summary/Summary.types.ts",name:"SummaryProps"}],description:"Should the summary have a background colour",name:"hasBackground",parent:{fileName:"nnc-design-system/src/library/structure/Summary/Summary.types.ts",name:"SummaryProps"},required:!1,tags:{},type:{name:"boolean"}},children:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/Summary/Summary.types.ts",name:"SummaryProps"}],description:"The contents of the summary",name:"children",parent:{fileName:"nnc-design-system/src/library/structure/Summary/Summary.types.ts",name:"SummaryProps"},required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{t as S};
