import{b as n,g as f,r as a,R as i}from"./iframe-CFqLI1FY.js";import{A}from"./Accordion-EAdwexS9.js";import{R as v}from"./RemoveAllFilters-DibhBWX3.js";import{N as s}from"./NewsArticleFilterAccordionText-CnKYmjT5.js";import{c as x,g as k,a as S,b as _}from"./url-helpers-CbDA5LzD.js";const N=n.div`
  /* margin-top: 50px; */
  /* border: 1px solid red; */

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    /* border: 1px solid green; */
  }

  @media screen and (min-width: calc(${e=>e.theme.theme_vars.breakpoints.l} + 60px)) {
    /* border: 1px solid blue; */
  }
`,c=n.button`
  border: 0;
  background: transparent;
  padding: 0;
  margin: 0;
  ${e=>e.theme.linkStyles}
  font-size: 1.2em;
  margin-bottom: 5px;
  display: block;

  &:hover {
    ${e=>e.theme.linkStylesHover}
    cursor: pointer;
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus}
  }
  &:active {
    ${e=>e.theme.linkStylesActive}
  }

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    display: none;
  }
`,$=e=>{if(e.$isFullScreen)return f`
      background: ${t=>t.noBackground?"transparent":t.theme.cardinal_name==="north"?t.theme.theme_vars.colours.grey_light:t.theme.theme_vars.colours.white};
      width: 100%;
      height: 100%;
      position: fixed;
      top: 0;
      left: 0;
      z-index: 1;
      padding: 20px;
      box-sizing: border-box;
      overflow: auto;
    `},E=n.div`
  display: ${e=>e.$isFullScreen?"block":"none"};

  ${$}

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    display: block;
    position: relative;
    background: transparent;
  }
`,P=n.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 40px;
  padding-bottom: 10px;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    display: block;
    margin-bottom: 0px;
    margin-top: 20px;
    padding: 0;
  }
`,V=n.h2`
  ${e=>e.theme.theme_vars.h2}

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    ${e=>e.theme.theme_vars.h3}
  }
`,d=({sections:e})=>{const[t,m]=a.useState(0),[h,p]=a.useState([]),[u,b]=a.useState([]),[g,y]=a.useState([]);a.useEffect(()=>{m(x(s.removeFiltersList)),p(k(s.search.queryParamKey)),b(S(s.services.queryParamKey)),y(_(s.articleType.queryParamKey))},[]);const[l,o]=a.useState(!1),F=r=>{o(!0),document.body.style.overflow="hidden"},w=r=>{o(!1),document.body.style.overflow="visible"};return e.map(r=>{r.title===s.search.title&&h.length>0||r.title===s.services.title&&u.length>0||r.title===s.articleType.title&&g.length>0?r.isExpanded=!0:r.isExpanded=!1}),i.createElement(N,{"data-testid":"NewsArticleFilterAccordion"},i.createElement(c,{onClick:F,"aria-expanded":!!l,"aria-controls":"PageFilters"},"Show Search and filters",t>0&&` (${t})`),i.createElement(E,{$isFullScreen:l,id:"PageFilters","aria-labelledby":"PageFiltersLabel"},i.createElement(P,null,i.createElement(V,{id:"PageFiltersLabel"},"Search and filters"),i.createElement(c,{onClick:w},"Close window")),i.createElement(A,{isFilter:!0,sections:e,withReadMore:!1}),t>0&&i.createElement(v,{count:t})))};try{d.displayName="NewsArticleFilterAccordion",d.__docgenInfo={description:"",displayName:"NewsArticleFilterAccordion",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/NewsArticleFilterAccordion/NewsArticleFilterAccordion.tsx",methods:[],props:{sections:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/NewsArticleFilterAccordion/NewsArticleFilterAccordion.types.ts",name:"NewsArticleFilterAccordionProps"}],description:"What is this?",name:"sections",parent:{fileName:"nnc-design-system/src/library/structure/NewsArticleFilterAccordion/NewsArticleFilterAccordion.types.ts",name:"NewsArticleFilterAccordionProps"},required:!0,tags:{},type:{name:"AccordionSectionProps[]"}}},tags:{}}}catch{}export{d as N};
