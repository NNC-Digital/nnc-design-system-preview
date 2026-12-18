import{b as r,r as u,R as t}from"./iframe-CFqLI1FY.js";import{V as h}from"./style-helpers-BQae9wJ6.js";import{I as d}from"./Input-Bp2OeEP5.js";const p=r.div`
  display: block;

  input[type='text'] {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
    flex-grow: 1;
    margin-bottom: 0;
  }
`,y=r.label`
  font-weight: bold;
  font-family: ${e=>e.theme.theme_vars.fontstack};
  ${e=>e.hasHiddenLabel?h:`display: inline-block; padding-bottom: ${e.theme.theme_vars.spacingSizes.small}`}
`,b=r.div`
  position: relative;
  display: flex;
  flex-wrap: nowrap;
  width: 100%;
`,g=r.input`
  flex-grow: 0;
  cursor: pointer;
  margin: 0;
  padding: ${e=>e.theme.theme_vars.spacingSizes.small};
  background: ${e=>e.isLight?e.theme.theme_vars.colours.action:e.theme.theme_vars.colours.grey_darkest};
  color: ${e=>e.theme.theme_vars.colours.white};
  border: 1px solid transparent;
  border-top-right-radius: calc(${e=>e.theme.theme_vars.border_radius} * 2);
  border-bottom-right-radius: calc(${e=>e.theme.theme_vars.border_radius} * 2);
  text-align: center;
  height: 2.28rem;
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    height: 2.6rem;
  }

  &:hover {
    background: ${e=>e.isLight?e.theme.theme_vars.colours.action_dark:e.theme.theme_vars.colours.black};
  }

  &:focus {
    outline: none;
    background: ${e=>e.theme.theme_vars.colours.focus};
    svg {
      path {
        fill: ${e=>e.theme.theme_vars.colours.black};
      }
    }
  }

  &:active {
    transform: translateY(1px);
    background-color: ${e=>e.theme.theme_vars.colours.focus};
    box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black};
    border-top-color: ${e=>e.theme.theme_vars.colours.black};
    border-bottom-color: transparent;
  }
`,o=({method:e,path:n,label:a,hasHiddenLabel:m=!0,fieldName:c,placeholder:i,searchText:l,id:s})=>(s||(s=u.useId()),t.createElement(p,{"data-testid":"CustomSearch"},t.createElement("form",{method:e,action:n,"aria-label":a},t.createElement("div",{role:"search"},t.createElement(y,{htmlFor:s,$hasHiddenLabel:m},a),t.createElement(b,null,t.createElement(d,{name:c,placeholder:i,id:s}),t.createElement(g,{type:"submit",value:l}))))));try{o.displayName="CustomSearch",o.__docgenInfo={description:"",displayName:"CustomSearch",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/CustomSearch/CustomSearch.tsx",methods:[],props:{fieldName:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/CustomSearch/CustomSearch.types.ts",name:"CustomSearchProps"}],description:"Field name for search box",name:"fieldName",parent:{fileName:"nnc-design-system/src/library/components/CustomSearch/CustomSearch.types.ts",name:"CustomSearchProps"},required:!0,tags:{},type:{name:"string"}},id:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/CustomSearch/CustomSearch.types.ts",name:"CustomSearchProps"}],description:"The search box id",name:"id",parent:{fileName:"nnc-design-system/src/library/components/CustomSearch/CustomSearch.types.ts",name:"CustomSearchProps"},required:!1,tags:{},type:{name:"string"}},label:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/CustomSearch/CustomSearch.types.ts",name:"CustomSearchProps"}],description:"The search box label",name:"label",parent:{fileName:"nnc-design-system/src/library/components/CustomSearch/CustomSearch.types.ts",name:"CustomSearchProps"},required:!0,tags:{},type:{name:"string"}},hasHiddenLabel:{defaultValue:{value:"true"},declarations:[{fileName:"nnc-design-system/src/library/components/CustomSearch/CustomSearch.types.ts",name:"CustomSearchProps"}],description:"Should the label be visible",name:"hasHiddenLabel",parent:{fileName:"nnc-design-system/src/library/components/CustomSearch/CustomSearch.types.ts",name:"CustomSearchProps"},required:!1,tags:{},type:{name:"boolean"}},method:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/CustomSearch/CustomSearch.types.ts",name:"CustomSearchProps"}],description:"Form submission method",name:"method",parent:{fileName:"nnc-design-system/src/library/components/CustomSearch/CustomSearch.types.ts",name:"CustomSearchProps"},required:!0,tags:{},type:{name:"string"}},path:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/CustomSearch/CustomSearch.types.ts",name:"CustomSearchProps"}],description:"Where to submit the form",name:"path",parent:{fileName:"nnc-design-system/src/library/components/CustomSearch/CustomSearch.types.ts",name:"CustomSearchProps"},required:!0,tags:{},type:{name:"string"}},placeholder:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/CustomSearch/CustomSearch.types.ts",name:"CustomSearchProps"}],description:"Optional placeholder text",name:"placeholder",parent:{fileName:"nnc-design-system/src/library/components/CustomSearch/CustomSearch.types.ts",name:"CustomSearchProps"},required:!1,tags:{},type:{name:"string"}},searchText:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/CustomSearch/CustomSearch.types.ts",name:"CustomSearchProps"}],description:"The search button text",name:"searchText",parent:{fileName:"nnc-design-system/src/library/components/CustomSearch/CustomSearch.types.ts",name:"CustomSearchProps"},required:!0,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{o as C};
