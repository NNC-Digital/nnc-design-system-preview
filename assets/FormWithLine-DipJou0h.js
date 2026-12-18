import{b as i,R as n}from"./iframe-CFqLI1FY.js";const h=i.div`
  display: flex;
  -webkit-flex-direction: row;
  -moz-flex-direction: row;
  -ms-flex-direction: row;
  flex-direction: row;
  align-items: flex-start;
  width: 100%;
`,p=i.form`
  padding-top: 10px;
  padding-bottom: 12px;
  padding-left: ${e=>e.$hideLine?"0":"15px"};
  max-width: 100%;
  width: 100%;
`,y=i.div`
  background: ${e=>e.$isError?e.theme.theme_vars.colours.negative:e.$lineColour};
  display: ${e=>e.$hideLine?"none":"block"};
  width: 5px;
  border-radius: 2px;
`,f=i.div`
  color: ${e=>e.theme.theme_vars.colours.negative};
  font-weight: bold;
  border-radius: ${e=>e.theme.theme_vars.border_radius};
  border: 3px solid ${e=>e.theme.theme_vars.colours.negative};
  margin-bottom: 15px;
  padding: 15px;
`,o=({lineColour:e="#C6C6C6",hideLine:t=!1,formRole:s,formMethod:a,formURL:m,isError:l=!1,errorSummary:r,onSubmit:d,children:c})=>n.createElement(h,null,n.createElement(y,{$lineColour:e,$hideLine:t,$isError:l}),n.createElement(p,{onSubmit:d,$hideLine:t,role:s,method:a,url:m,"data-testid":"FormWithLine"},r&&n.createElement(f,null,r),c));try{o.displayName="FormWithLine",o.__docgenInfo={description:"Form element - a container with a line on the left",displayName:"FormWithLine",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/FormWithLine/FormWithLine.tsx",methods:[],props:{lineColour:{defaultValue:{value:"#C6C6C6"},declarations:[{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"}],description:"The colour of the line",name:"lineColour",parent:{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"},required:!1,tags:{},type:{name:"string"}},hideLine:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"}],description:"An optional boolean to hide the line",name:"hideLine",parent:{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"},required:!1,tags:{},type:{name:"boolean"}},formRole:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"}],description:"The role of the form",name:"formRole",parent:{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"},required:!1,tags:{},type:{name:"string"}},formMethod:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"}],description:"The method of the form",name:"formMethod",parent:{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"},required:!1,tags:{},type:{name:"string"}},formURL:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"}],description:"The url of the form",name:"formURL",parent:{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"},required:!1,tags:{},type:{name:"string"}},isError:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"}],description:"An optional boolean to set the form as an error - if true, the lineColour will be replaced with red",name:"isError",parent:{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"},required:!1,tags:{},type:{name:"boolean"}},errorSummary:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"}],description:"An optional string to explain the error",name:"errorSummary",parent:{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"},required:!1,tags:{},type:{name:"string"}},onSubmit:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"}],description:"An optional function to be called on the submit of the form",name:"onSubmit",parent:{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"},required:!1,tags:{},type:{name:"ReactNode | ((e: any) => void)"}},children:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"}],description:"The FormWithLine contents",name:"children",parent:{fileName:"nnc-design-system/src/library/components/FormWithLine/FormWithLine.types.ts",name:"FormWithLineProps"},required:!0,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{o as F};
