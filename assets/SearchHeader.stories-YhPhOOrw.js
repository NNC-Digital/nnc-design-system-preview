import{b as o,R as r}from"./iframe-CFqLI1FY.js";import{S as s}from"./SBPadding-Bm-Aq4VN.js";import"./preload-helper-PPVm8Dsz.js";const n=o.div`
  ${e=>e.theme.fontStyles}
  display: block;
`,c=o.label`
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    margin: 0 !important;
    padding: 0 !important;
    overflow: hidden !important;
    clip: rect(0 0 0 0) !important;
    clip-path: inset(50%) !important;
    border: 0 !important;
    white-space: nowrap !important;
`,d=o.input`

    margin-top: 0;
    margin-bottom: 25px;
    padding: 5px;
    border: 0;
    border-radius: ${e=>e.theme.theme_vars.border_radius};
    display: block;

    &:focus {
        outline: none;
        box-shadow: ${e=>e.theme.theme_vars.colours.focus} 0 0 0 3px;
        transition: box-shadow 0.3s ease 0s;
    }

`,i=o.button`
  background-color: ${e=>e.theme.theme_vars.border_radius};
  background-image
`,a=()=>r.createElement(n,{"data-testid":"SearchHeader"},r.createElement(c,{htmlFor:"searchHeader"},"Search"),r.createElement(d,{type:"text",id:"searchHeader",name:"input-autocomplete",placeholder:"Search"}),r.createElement(i,{type:"submit"},"Search"));try{a.displayName="SearchHeader",a.__docgenInfo={description:"",displayName:"SearchHeader",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/SearchHeader/SearchHeader.tsx",methods:[],props:{},tags:{}}}catch{}const u={title:"Library/structure/Search header",component:a,parameters:{status:{type:"stable"}}},p=e=>r.createElement(s,null,r.createElement(a,{...e})),t=p.bind({}),b=["ExampleSearchHeader"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <SBPadding>
    <SearchHeader {...args} />
  </SBPadding>`,...t.parameters?.docs?.source}}};export{t as ExampleSearchHeader,b as __namedExportsOrder,u as default};
