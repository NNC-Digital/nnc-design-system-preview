import{b as o,g as i,r as l,R as t}from"./iframe-CFqLI1FY.js";const u=o.div`
  display: block;
`,b=o.div`
  font-size: ${e=>e.theme.theme_vars.fontSizes.small};
  display: block;
  position: relative;
  min-height: 40px;
  margin-bottom: 10px;
  padding-left: 40px;
  clear: left;
`,m=o.input`
  cursor: pointer;
  position: absolute;
  z-index: 1;
  top: -2px;
  left: -2px;
  width: 44px;
  height: 44px;
  margin: 0;
  opacity: 0;

  &:focus + label:before {
    box-shadow: 0 0 0 3px ${e=>e.theme.theme_vars.colours.focus};
  }
`,h=e=>e.$singleSelection?i`
      top: 10px;
      left: 10px;
      width: 0;
      height: 0;
      border: 10px solid currentcolor;
      border-radius: 50%;
      background: currentcolor;
    `:i`
      top: 11px;
      left: 9px;
      width: 23px;
      height: 12px;
      -webkit-transform: rotate(-45deg);
      -ms-transform: rotate(-45deg);
      transform: rotate(-45deg);
      border: solid;
      border-width: 0 0 5px 5px;
      border-top-color: transparent;
      background: transparent;
    `,x=o.label`
  display: inline-block;
  margin-bottom: 0;
  padding: 8px 15px 5px;
  cursor: pointer;
  -ms-touch-action: manipulation;
  touch-action: manipulation;
  color: #0b0c0c;
  display: block;
  margin-bottom: 5px;

  &:before {
    content: '';
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    position: absolute;
    top: 0;
    left: 0;
    width: 40px;
    height: 40px;
    border: 2px solid currentColor;
    background: transparent;
    border-radius: ${e=>e.$singleSelection?"100%":0};
  }

  &:after {
    content: '';
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    position: absolute;
    opacity: ${e=>e.$isChecked?1:0};
    ${h}
  }
`,s=({singleSelection:e,value:r,name:c,onChange:p,checked:n,label:d})=>{const a=l.useId();return t.createElement(u,{"data-testid":"RadioCheckboxInput"},t.createElement(b,null,t.createElement(m,{type:e?"radio":"checkbox",value:r,id:a,name:c,onClick:p,defaultChecked:n}),t.createElement(x,{$isChecked:n,htmlFor:a,$singleSelection:e},d)))};try{s.displayName="RadioCheckboxInput",s.__docgenInfo={description:"",displayName:"RadioCheckboxInput",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/RadioCheckboxInput/RadioCheckboxInput.tsx",methods:[],props:{checked:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/RadioCheckboxInput/RadioCheckboxInput.types.ts",name:"RadioCheckboxInputProps"}],description:"Is the input checked?",name:"checked",parent:{fileName:"nnc-design-system/src/library/components/RadioCheckboxInput/RadioCheckboxInput.types.ts",name:"RadioCheckboxInputProps"},required:!0,tags:{},type:{name:"boolean"}},label:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/RadioCheckboxInput/RadioCheckboxInput.types.ts",name:"RadioCheckboxInputProps"}],description:"The label for the input",name:"label",parent:{fileName:"nnc-design-system/src/library/components/RadioCheckboxInput/RadioCheckboxInput.types.ts",name:"RadioCheckboxInputProps"},required:!0,tags:{},type:{name:"string"}},name:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/RadioCheckboxInput/RadioCheckboxInput.types.ts",name:"RadioCheckboxInputProps"}],description:"The name of the input",name:"name",parent:{fileName:"nnc-design-system/src/library/components/RadioCheckboxInput/RadioCheckboxInput.types.ts",name:"RadioCheckboxInputProps"},required:!0,tags:{},type:{name:"string"}},onChange:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/RadioCheckboxInput/RadioCheckboxInput.types.ts",name:"RadioCheckboxInputProps"}],description:"The on change function",name:"onChange",parent:{fileName:"nnc-design-system/src/library/components/RadioCheckboxInput/RadioCheckboxInput.types.ts",name:"RadioCheckboxInputProps"},required:!1,tags:{},type:{name:"ReactNode | ((e: any) => void)"}},singleSelection:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/RadioCheckboxInput/RadioCheckboxInput.types.ts",name:"RadioCheckboxInputProps"}],description:"Is this a single selection, if true radio, if false checkbox",name:"singleSelection",parent:{fileName:"nnc-design-system/src/library/components/RadioCheckboxInput/RadioCheckboxInput.types.ts",name:"RadioCheckboxInputProps"},required:!0,tags:{},type:{name:"boolean"}},value:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/RadioCheckboxInput/RadioCheckboxInput.types.ts",name:"RadioCheckboxInputProps"}],description:"The value of the input",name:"value",parent:{fileName:"nnc-design-system/src/library/components/RadioCheckboxInput/RadioCheckboxInput.types.ts",name:"RadioCheckboxInputProps"},required:!0,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{s as R};
