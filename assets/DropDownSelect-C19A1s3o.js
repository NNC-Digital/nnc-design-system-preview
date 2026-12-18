import{b as o,R as t}from"./iframe-CFqLI1FY.js";import{V as m}from"./style-helpers-BQae9wJ6.js";const D=o.div`
  ${e=>e.theme.fontStyles};
`,d=e=>{if(e.$hideLabel===!0)return m},y=o.label`
  display: block;
  margin-bottom: 5px;
  ${d}
`,u=o.select`
  ${e=>e.theme.fontStyles};
  border-radius: ${e=>e.theme.theme_vars.border_radius};
  box-sizing: border-box;
  max-width: 100%;
  height: 44px;
  height: 2.75rem;
  padding: 5px;
  border: 2px solid ${e=>e.theme.theme_vars.colours.black};

  &:focus {
    outline: 2px transparent solid;
    box-shadow: ${e=>e.theme.theme_vars.colours.focus} 0 0 0 2px,
      ${e=>e.theme.theme_vars.colours.black} 0 0 0 4px;
    transition: box-shadow 0.3s ease 0s;
  }
`,w=o.option`
  :active,
  :checked,
  :focus::-ms-value {
    color: #fff;
    background-color: #1d70b8;
  }
`,a=({id:e,label:l,options:c,onChange:n,selected:s,hideLabel:p=!1})=>t.createElement(D,null,t.createElement(y,{htmlFor:e,$hideLabel:p},l),t.createElement(u,{id:e,name:e,onChange:n&&n,defaultValue:s&&s},c.map((r,i)=>t.createElement(w,{key:i,value:r.value},r.title))));try{a.displayName="DropDownSelect",a.__docgenInfo={description:"",displayName:"DropDownSelect",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/DropDownSelect/DropDownSelect.tsx",methods:[],props:{id:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/DropDownSelect/DropDownSelect.types.ts",name:"DropDownSelectProps"}],description:"ID for the dropdown",name:"id",parent:{fileName:"nnc-design-system/src/library/components/DropDownSelect/DropDownSelect.types.ts",name:"DropDownSelectProps"},required:!1,tags:{},type:{name:"string"}},label:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/DropDownSelect/DropDownSelect.types.ts",name:"DropDownSelectProps"}],description:"What question are we asking?",name:"label",parent:{fileName:"nnc-design-system/src/library/components/DropDownSelect/DropDownSelect.types.ts",name:"DropDownSelectProps"},required:!0,tags:{},type:{name:"string"}},selected:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/DropDownSelect/DropDownSelect.types.ts",name:"DropDownSelectProps"}],description:"Which value is auto selected",name:"selected",parent:{fileName:"nnc-design-system/src/library/components/DropDownSelect/DropDownSelect.types.ts",name:"DropDownSelectProps"},required:!1,tags:{},type:{name:"string"}},options:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/DropDownSelect/DropDownSelect.types.ts",name:"DropDownSelectProps"}],description:"What to show in the dropdown",name:"options",parent:{fileName:"nnc-design-system/src/library/components/DropDownSelect/DropDownSelect.types.ts",name:"DropDownSelectProps"},required:!0,tags:{},type:{name:"DropDownSelectOptionsProps[]"}},onChange:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/DropDownSelect/DropDownSelect.types.ts",name:"DropDownSelectProps"}],description:"A function tfor what happnens if the select is changed (totally optional)",name:"onChange",parent:{fileName:"nnc-design-system/src/library/components/DropDownSelect/DropDownSelect.types.ts",name:"DropDownSelectProps"},required:!1,tags:{},type:{name:"(e: any) => void"}},hideLabel:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/DropDownSelect/DropDownSelect.types.ts",name:"DropDownSelectProps"}],description:"Hide label, but visible for screen readers (totally optional)",name:"hideLabel",parent:{fileName:"nnc-design-system/src/library/components/DropDownSelect/DropDownSelect.types.ts",name:"DropDownSelectProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{a as D};
