import{b as o,R as a}from"./iframe-CFqLI1FY.js";import{S as p}from"./SBPadding-Bm-Aq4VN.js";import"./preload-helper-PPVm8Dsz.js";const d=o.div`
  display: block;
  ${e=>e.theme.fontStyles}
`,m=o.div`
  margin-bottom:15px;
  border-bottom: 1px solid ${e=>e.theme.theme_vars.colours.grey};
  display: grid; 
  grid-template-columns: minmax(80px,min-content) 1fr; 
  grid-template-rows: 1fr; 
  gap: 0px 1em; 
  grid-template-areas: 
    "letter data"; 
`,u=o.div`
  text-transform: uppercase;
  ${e=>e.theme.theme_vars.h1}
  grid-area: letter;
`,y=o.div`
  padding:15px;
  column-count: 2;
  column-gap: 15px;
`,h=o.a`
  /* display: block; */
  padding: .5em 0px;
  width: 100%;  
  display: inline-block;

  ${e=>e.theme.linkStyles}
  &:hover{
      ${e=>e.theme.linkStylesHover}
  }
  &:focus{
      ${e=>e.theme.linkStylesFocus}
  }
  &:active{
      ${e=>e.theme.linkStylesActive}
  }
`,n=({data:e})=>{const s=e.sort(function(t,r){return t.group.toLowerCase()<r.group.toLowerCase()?-1:t.group.toLowerCase()>r.group.toLowerCase()?1:0}).map(t=>(t.children.sort(function(r,l){return r.title.toLowerCase()<l.title.toLowerCase()?-1:r.title.toLowerCase()>l.title.toLowerCase()?1:0}),t));return a.createElement(d,{"data-testid":"AlphabeticalDirectory"},s.map((t,r)=>a.createElement(m,{key:r},a.createElement(u,null,t.group),a.createElement(y,null,t.children.map((l,c)=>a.createElement(h,{key:c,href:l.url,className:c>t.children.length/2?"second-column":"first-column"},l.title))))))};try{n.displayName="AlphabeticalDirectory",n.__docgenInfo={description:"",displayName:"AlphabeticalDirectory",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/AlphabeticalDirectory/AlphabeticalDirectory.tsx",methods:[],props:{data:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/AlphabeticalDirectory/AlphabeticalDirectory.types.ts",name:"AlphabeticalDirectoryProps"}],description:"What is this?",name:"data",parent:{fileName:"nnc-design-system/src/library/components/AlphabeticalDirectory/AlphabeticalDirectory.types.ts",name:"AlphabeticalDirectoryProps"},required:!0,tags:{},type:{name:"AlphabeticalDirectoryLetterProps[]"}}},tags:{}}}catch{}const D={title:"Library/Components/Alphabetical Directory",component:n,parameters:{status:{type:"releaseCandidate"}}},g=e=>a.createElement(p,null,a.createElement(n,{...e})),i=g.bind({});i.args={data:[{group:"a",children:[{title:"Anteater",url:"#"},{title:"Abyssinian",url:"#"},{title:"Adelie Penguin",url:"#"},{title:"Aardvark",url:"#"},{title:"Anteater",url:"#"},{title:"African Bullfrog",url:"#"},{title:"Aardvark",url:"#"},{title:"Anteater",url:"#"},{title:"Aardvark",url:"#"},{title:"Anteater",url:"#"},{title:"Aardvark",url:"#"},{title:"Anteater",url:"#"}]},{group:"z",children:[{title:"Zebra",url:"#"}]},{group:"c",children:[{title:"Cat",url:"#"},{title:"Creepy crawlie",url:"#"}]},,{group:"g",children:[{title:"Guinea pig",url:"#"}]}]};const k=["ExampleAlphabeticalDirectory"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`args => <SBPadding>
    <AlphabeticalDirectory {...args} />
  </SBPadding>`,...i.parameters?.docs?.source}}};export{i as ExampleAlphabeticalDirectory,k as __namedExportsOrder,D as default};
