import{b as o,g as b,r as p,R as t}from"./iframe-CFqLI1FY.js";const _=o.div`
  ${e=>e.theme.fontStyles}
  margin-bottom: 20px;
  border-bottom: 1px solid ${e=>e.theme.theme_vars.colours.grey};

  @media (min-width: 40.0625em) {
    margin-bottom: 30px;
  }
`,v=o.div`
  text-align: right;
`,$=o.button`
  font-size: ${e=>e.theme.theme_vars.fontSizes.extra_small};
  position: relative;
  z-index: 1;
  margin: 0;
  margin-bottom: 5px;
  padding-top: ${e=>e.theme.theme_vars.spacingSizes.medium};
  padding-bottom: ${e=>e.theme.theme_vars.spacingSizes.small};
  border-width: 0;
  color: ${e=>e.theme.theme_vars.colours.action};
  background: none;
  cursor: pointer;
  &:hover {
    ${e=>e.theme.linkStylesHover};
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus};
  }
  &:active {
    ${e=>e.theme.linkStylesActive};
  }
`,k=o.span`
  ${e=>e.theme.visuallyHidden}
`,N=o.div`
  padding-top: 0;
`,P=o.div`
  ${e=>e.theme.headingStyles}
  position: relative;
  padding-right: 40px;
  border-top: 1px solid ${e=>e.theme.theme_vars.colours.grey};
  color: ${e=>e.theme.theme_vars.colours.action};
  cursor: pointer;
  padding-bottom: 10px;

  &:hover {
    border-top-color: ${e=>e.theme.theme_vars.colours.action};
    -webkit-box-shadow: inset 0 2px 0 0 ${e=>e.theme.theme_vars.colours.action};
    box-shadow: inset 0 2px 0 0 ${e=>e.theme.theme_vars.colours.action};
  }
`,w=o.div``,E=e=>e.$isFilter?b`
      ${n=>n.theme.theme_vars.h4}
      padding-top: 15px;
      padding-bottom: 15px;
    `:b`
      ${n=>n.theme.theme_vars.h3}
      padding-top: ${n=>n.theme.theme_vars.spacingSizes.small};
      padding-bottom: ${n=>n.theme.theme_vars.spacingSizes.small};
    `,q=o.button`
  display: inline-block;
  margin-top: 0;
  margin-bottom: 0;
  margin-left: 0;
  padding: 0;
  border-width: 0;
  color: inherit;
  background: none;
  text-align: left;
  cursor: pointer;
  -webkit-appearance: none;
  text-decoration: underline;

  ${E}

  &:focus {
    outline: 3px solid transparent;
    color: ${e=>e.theme.theme_vars.colours.black};
    background-color: ${e=>e.theme.theme_vars.colours.focus};
    -webkit-box-shadow: 0 -2px ${e=>e.theme.theme_vars.colours.focus},
      0 4px ${e=>e.theme.theme_vars.colours.black};
    box-shadow: 0 -2px ${e=>e.theme.theme_vars.colours.focus},
      0 4px ${e=>e.theme.theme_vars.colours.black};
    text-decoration: none;
  }

  &::-moz-focus-inner {
    padding: 0;
    border: 0;
  }

  &:after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }

  &:hover:not(:focus) {
    text-decoration: underline;
    text-decoration-style: dotted;
  }

  &:hover {
    text-decoration: none;
  }
`,V=o.button`
  ${e=>e.theme.linkStyles}
  background: none;
  border: none;
  margin-top: 15px;
  margin-bottom: 10px;
  padding: 0;
  font-size: ${e=>e.theme.theme_vars.fontSizes.extra_small};
`,z=o.button`
  ${e=>e.theme.linkStyles}
  background: none;
  border: none;
  margin-top: 15px;
  padding: 0;
  font-size: ${e=>e.theme.theme_vars.fontSizes.extra_small};
  cursor: pointer;

  &:hover {
    ${e=>e.theme.linkStylesHover}
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus}
  }
  &:active {
    ${e=>e.theme.linkStylesActive}
  }
`,I=o.span`
  position: absolute;
  top: 22px;
  right: 4px;
  width: 34px;
  height: 32px;

  &:before {
    border-style: solid;
    border-width: 4px 4px 0 0;
    content: '';
    display: inline-block;
    height: 12px;
    position: relative;
    vertical-align: top;
    width: 12px;
    border-color: ${e=>e.theme.theme_vars.colours.black};
    top: 0;
    left: 6px;
    transform: rotate(135deg);
  }

  &:before {
    .accordion__section--expanded & {
      transform: rotate(-45deg);
      top: 10px;
    }
  }
`,C=o.div`
  margin-top: 10px;
  margin-bottom: 0;
  color: ${e=>e.theme.theme_vars.colours.black};
`,R=o.div`
  display: none;
  padding-top: 5px;
  padding-bottom: 15px;

  h2,
  h3,
  h4,
  h5 {
    &:first-child {
      margin-top: 0;
    }
  }

  @media (min-width: 40.0625em) {
    padding-bottom: 25px;
  }

  > :last-child {
    margin-bottom: 0;
  }

  .accordion__section--expanded & {
    display: block;
  }
`,f=({title:e,content:n,summary:h,isExpanded:c,accordionSectionId:i,onToggle:d,isFilter:a=!1,withReadMore:m,sectionId:u=!1})=>{const y=()=>c===!0?d(i,!1):d(i,!0),l=u===!1?`accordion_section${p.useId()}`:u;return t.createElement(N,{id:l,className:c&&"accordion__section--expanded"},t.createElement(P,{onClick:y},t.createElement(w,{as:a?"h3":"h2"},t.createElement(q,{title:c?"Minimise "+e:e,$isFilter:a,type:"button",id:`${l}_${i}-heading`,"aria-controls":`${l}_${i}-content`,"aria-expanded":c?"true":"false"},e,t.createElement(I,{"aria-hidden":"true"}))),h&&t.createElement(C,{id:`${l}_${i}-summary`},h),!c&&m&&t.createElement(V,{title:"Read more about "+e},"Read more")),t.createElement(R,{id:`${l}_${i}-content`,"aria-labelledby":`${l}_${i}-heading`},n,c&&m&&t.createElement(z,{onClick:y},"Show less")))};try{f.displayName="AccordionSection",f.__docgenInfo={description:"",displayName:"AccordionSection",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/slices/Accordion/AccordionSection.tsx",methods:[],props:{title:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"}],description:"Section title",name:"title",parent:{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"},required:!0,tags:{},type:{name:"string"}},content:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"}],description:"Section content",name:"content",parent:{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"},required:!0,tags:{},type:{name:"ReactNode"}},summary:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"}],description:"Section summary",name:"summary",parent:{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"},required:!1,tags:{},type:{name:"string"}},isExpanded:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"}],description:"Is the section expanded",name:"isExpanded",parent:{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"},required:!1,tags:{},type:{name:"boolean"}},accordionSectionId:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"}],description:"Identify the section so sections can have the same title",name:"accordionSectionId",parent:{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"},required:!1,tags:{},type:{name:"number"}},onToggle:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"}],description:"Method used internally for opening closing element",name:"onToggle",parent:{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"},required:!1,tags:{},type:{name:"(title: any, value: any) => void"}},isFilter:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"}],description:"We reuse this on filter pages where the section buttons have h4 styles, instead of h3 styles",name:"isFilter",parent:{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"},required:!1,tags:{},type:{name:"boolean"}},withReadMore:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"}],description:"Should there be a read more link at the bottom of each section?",name:"withReadMore",parent:{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"},required:!1,tags:{},type:{name:"boolean"}},sectionId:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"}],description:"unique ID for the section",name:"sectionId",parent:{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionSectionProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}const A=({sections:e,isFilter:n=!1,withReadMore:h=!1})=>{e.map((r,s)=>{r.accordionSectionId=s});const[c,i]=p.useState(!1),[d,a]=p.useState(!0),[m,u]=p.useState(e);p.useEffect(()=>{const r=m.find(s=>s.isExpanded===!0);a(!r),i(!0)});const y=(r,s)=>{const x=m.map(g=>(g.accordionSectionId===r&&(g.isExpanded=s),g));u(x),a(!s)},l=()=>{a(!d);const r=m.map(s=>(s.isExpanded=d,s));u(r)},S=`accordion${p.useId()}`;return t.createElement(_,{"data-testid":"Accordion",id:S},c&&e.length>1&&t.createElement(v,null,t.createElement($,{onClick:l,type:"button","aria-expanded":!d},d?"Open all":"Close all",t.createElement(k,null," sections"))),m.map((r,s)=>t.createElement(f,{...r,key:s,onToggle:y,isFilter:n,withReadMore:h})))};try{A.displayName="Accordion",A.__docgenInfo={description:"",displayName:"Accordion",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/slices/Accordion/Accordion.tsx",methods:[],props:{sections:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionProps"}],description:"accepts multiple sections",name:"sections",parent:{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionProps"},required:!0,tags:{},type:{name:"AccordionSectionProps[]"}},isFilter:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionProps"}],description:"We reuse this on filter pages - but it looks slightly different",name:"isFilter",parent:{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionProps"},required:!1,tags:{},type:{name:"boolean"}},withReadMore:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionProps"}],description:"Should there be a read more link at the bottom of each section?",name:"withReadMore",parent:{fileName:"nnc-design-system/src/library/slices/Accordion/Accordion.types.ts",name:"AccordionProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{A};
