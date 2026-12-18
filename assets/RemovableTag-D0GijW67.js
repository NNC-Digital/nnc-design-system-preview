import{b as n,R as a}from"./iframe-CFqLI1FY.js";const r=n.div`
    vertical-align: middle;
    margin: 5px 0;
    display: inline-block;

    @media (max-width: 40.0525em) {
            vertical-align:baseline
    }




`,i=n.div`
    display: inline-block;
    vertical-align: middle;
    text-transform: lowercase;
    margin: 0 3px;
    font-size: 80%;
`,m=n.span`
    margin: 0 5px;
    display: inline-block;
    position: relative;
    border: 1px solid ${e=>e.theme.theme_vars.colours.grey_darkest};
    border-radius: 5px;
    background-color: ${e=>e.theme.theme_vars.colours.grey_light};
    padding: 3px 6px 3px 17px;
    font-size: 80%;

  @media (max-width: 40.0525em) {
      /* background: none; */
      border: 2px solid ${e=>e.theme.theme_vars.colours.grey_darkest};
  }
`,p=n.span`
  display: block;
  display: inline-block;
  margin-left: 0;
  margin-left: 5px;
`,c=n.button`
    display: none;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    padding: 8px;
    border-radius: 5px;
    font-weight: bold;
    font-family: "nta",arial,sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-weight: 700;
    font-size: 14px;
    text-align: left;
    cursor: pointer;
    color: #000;
    text-decoration: none;
    background: none;
    border: 0;
    display: inline-block;
    border: 1px solid transparent;
    font-size: 80%;
    line-height: 0.85;

  &:focus {
    -webkit-box-shadow: inset 0 0 0 2px;
    box-shadow: inset 0 0 0 2px;
    border: solid 1px ${e=>e.theme.theme_vars.colours.grey_darkest};
    outline: 3px solid ${e=>e.theme.theme_vars.colours.focus};
  }
`,o=({index:e,preposition:s,label:t,value:d,param:g,clickHandler:l})=>a.createElement(r,{"data-testid":"RemovableTag"},e>0&&s&&a.createElement(i,null,s),a.createElement(m,null,a.createElement(p,null,t),a.createElement(c,{"aria-label":`Remove filter ${t}`,onClick:l},"x")));try{o.displayName="RemovableTag",o.__docgenInfo={description:"",displayName:"RemovableTag",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/RemovableTag/RemovableTag.tsx",methods:[],props:{label:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/RemovableTag/RemovableTag.types.ts",name:"RemovableTagProps"}],description:"",name:"label",parent:{fileName:"nnc-design-system/src/library/components/RemovableTag/RemovableTag.types.ts",name:"RemovableTagProps"},required:!0,tags:{},type:{name:"string"}},value:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/RemovableTag/RemovableTag.types.ts",name:"RemovableTagProps"}],description:"",name:"value",parent:{fileName:"nnc-design-system/src/library/components/RemovableTag/RemovableTag.types.ts",name:"RemovableTagProps"},required:!0,tags:{},type:{name:"string"}},preposition:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/RemovableTag/RemovableTag.types.ts",name:"RemovableTagProps"}],description:"",name:"preposition",parent:{fileName:"nnc-design-system/src/library/components/RemovableTag/RemovableTag.types.ts",name:"RemovableTagProps"},required:!1,tags:{},type:{name:"string"}},index:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/RemovableTag/RemovableTag.types.ts",name:"RemovableTagProps"}],description:"",name:"index",parent:{fileName:"nnc-design-system/src/library/components/RemovableTag/RemovableTag.types.ts",name:"RemovableTagProps"},required:!1,tags:{},type:{name:"number"}},param:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/RemovableTag/RemovableTag.types.ts",name:"RemovableTagProps"}],description:"",name:"param",parent:{fileName:"nnc-design-system/src/library/components/RemovableTag/RemovableTag.types.ts",name:"RemovableTagProps"},required:!1,tags:{},type:{name:"string"}},clickHandler:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/RemovableTag/RemovableTag.types.ts",name:"RemovableTagProps"}],description:"",name:"clickHandler",parent:{fileName:"nnc-design-system/src/library/components/RemovableTag/RemovableTag.types.ts",name:"RemovableTagProps"},required:!1,tags:{},type:{name:"Function"}}},tags:{}}}catch{}export{o as R};
