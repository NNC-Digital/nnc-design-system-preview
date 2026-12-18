import{b as s,r as F,R as i}from"./iframe-CFqLI1FY.js";import{V as m}from"./style-helpers-BQae9wJ6.js";import{N as v}from"./NewsArticleFilterAccordionText-CnKYmjT5.js";import{h as w}from"./url-helpers-CbDA5LzD.js";const N=s.div`
  ${e=>e.theme.fontStyles};
  margin-bottom: 30px;
`,P=s.fieldset`
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;

  &:after {
    content: '';
    display: block;
    clear: both;
  }
`,$=e=>{if(e.$labelHidden)return m},z=s.legend`
  color: #0b0c0c;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  display: table;
  max-width: 100%;
  margin-bottom: 10px;
  padding: 0;
  white-space: normal;
  ${$}
`,_=e=>{if(e.$hintHidden)return m},H=s.div`
  font-size: ${e=>e.theme.theme_vars.fontSizes.small};
  display: block;
  margin-bottom: 15px;
  color: #505a5f;
  margin-top: -5px;
  ${_}
`,V=s.div`
  display: block;
`,E=s.div`
  font-size: ${e=>e.theme.theme_vars.fontSizes.small};
  display: block;
  position: relative;
  min-height: 40px;
  margin-bottom: 10px;
  padding-left: 40px;
  clear: left;
`,S=s.input`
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
`,q=s.label`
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
  }

  &:after {
    content: '';
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    position: absolute;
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
    opacity: ${e=>e.$isChecked?1:0};
    background: transparent;
  }
`,h=({options:e,checked:x,label:n=null,hint:c=null,displayLegend:k,hintId:d="hint"})=>{let b=n===null||!k,u=c===null;const y=()=>e.map(t=>({...t,checked:!!x.includes(t.value)})),[o,g]=F.useState(y()),C=t=>{const a=t.target.value;let l=[...o];l.find(r=>{r.value===a&&(r.checked=!r.checked)}),g(l);let p=[...o];p=l.filter(r=>r.checked===!0);let L=p.map(r=>r.value).join(",");w("news",[{key:v.articleType.queryParamKey,value:L}],["page"])},f=Math.random().toString(36).substring(7);return i.createElement(N,{"data-testid":"CheckboxListFilter"},i.createElement(P,{"aria-describedby":d},i.createElement(z,{$labelHidden:b,"data-testid":"CheckboxListFilterLegend"},n),i.createElement(H,{id:d,$hintHidden:u,"data-testid":"CheckboxListFilterHint"},c),i.createElement(V,null,o.map((t,a)=>i.createElement(E,{key:a},i.createElement(S,{id:t.value,name:b?f:n,type:"checkbox",onChange:C,value:t.value,checked:t.checked}),i.createElement(q,{$isChecked:t.checked,htmlFor:t.value},t.title))))))};try{h.displayName="CheckboxListFilter",h.__docgenInfo={description:"",displayName:"CheckboxListFilter",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/CheckboxListFilter/CheckboxListFilter.tsx",methods:[],props:{options:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/CheckboxListFilter/CheckboxListFilter.types.ts",name:"CheckboxListFilterProps"}],description:"What to show in the checkboxes",name:"options",parent:{fileName:"nnc-design-system/src/library/components/CheckboxListFilter/CheckboxListFilter.types.ts",name:"CheckboxListFilterProps"},required:!0,tags:{},type:{name:"CheckboxValsProps[]"}},checked:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/CheckboxListFilter/CheckboxListFilter.types.ts",name:"CheckboxListFilterProps"}],description:"Which fields are checked",name:"checked",parent:{fileName:"nnc-design-system/src/library/components/CheckboxListFilter/CheckboxListFilter.types.ts",name:"CheckboxListFilterProps"},required:!0,tags:{},type:{name:"string[]"}},label:{defaultValue:{value:"null"},declarations:[{fileName:"nnc-design-system/src/library/components/CheckboxListFilter/CheckboxListFilter.types.ts",name:"CheckboxListFilterProps"}],description:"The label text",name:"label",parent:{fileName:"nnc-design-system/src/library/components/CheckboxListFilter/CheckboxListFilter.types.ts",name:"CheckboxListFilterProps"},required:!1,tags:{},type:{name:"string"}},hint:{defaultValue:{value:"null"},declarations:[{fileName:"nnc-design-system/src/library/components/CheckboxListFilter/CheckboxListFilter.types.ts",name:"CheckboxListFilterProps"}],description:"The hint text",name:"hint",parent:{fileName:"nnc-design-system/src/library/components/CheckboxListFilter/CheckboxListFilter.types.ts",name:"CheckboxListFilterProps"},required:!1,tags:{},type:{name:"string"}},hintId:{defaultValue:{value:"hint"},declarations:[{fileName:"nnc-design-system/src/library/components/CheckboxListFilter/CheckboxListFilter.types.ts",name:"CheckboxListFilterProps"}],description:"The id for the hint aria-describedby",name:"hintId",parent:{fileName:"nnc-design-system/src/library/components/CheckboxListFilter/CheckboxListFilter.types.ts",name:"CheckboxListFilterProps"},required:!1,tags:{},type:{name:"string"}},displayLegend:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/CheckboxListFilter/CheckboxListFilter.types.ts",name:"CheckboxListFilterProps"}],description:"Should the legend be displayed",name:"displayLegend",parent:{fileName:"nnc-design-system/src/library/components/CheckboxListFilter/CheckboxListFilter.types.ts",name:"CheckboxListFilterProps"},required:!0,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{h as C};
