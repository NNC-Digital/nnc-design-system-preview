import{b as i,R as s}from"./iframe-CFqLI1FY.js";import{S as m}from"./SkipToMainContent-CHS0XtsT.js";const p=i.ul`
    list-style-type: none;
    padding-left: 0;
    margin: 0;
    margin-top: -1rem;
`,u=i.li`
    margin-bottom: 10px;
    left: unset;
`,b=i.a`
  ${e=>e.theme.fontStyles}

  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
  display: block;
  padding: 10px 15px;
 
  &:active,
  &:focus {
    position: static;
    width: auto;
    height: auto;
    margin: inherit;
    overflow: visible;
    clip: auto;
    -webkit-clip-path: none;
    clip-path: none;
    white-space: inherit
  }

  &:link,
  &:visited,
  &:hover,
  &:active,
  &:focus {
    color: ${e=>e.theme.theme_vars.colours.black};
  }



  @media (min-width: 40.0625em) {
    font-size: 16px;
    font-size: 1rem;
    line-height: 1.25
  }



  &:focus {
    outline: 3px solid ${e=>e.theme.theme_vars.colours.focus};
    outline-offset: 0;
    background-color: ${e=>e.theme.theme_vars.colours.focus};
  }




`,r=({AccessibleLinksArray:e=null,includeSkipToMainContent:a=!1,listItem:n=!0})=>{const c=({children:t})=>n?s.createElement(u,null,t):s.createElement(s.Fragment,null,t),o=({children:t})=>n?s.createElement(p,null,t):s.createElement(s.Fragment,null,t);return s.createElement(o,null,a&&s.createElement(c,null,s.createElement(m,null)),e&&e.map((t,l)=>s.createElement(c,{key:"accessible-link-li-"+l},s.createElement(b,{key:"accessible-link-"+l,href:t.url},t.title))))};try{r.displayName="AccessibleLinks",r.__docgenInfo={description:"",displayName:"AccessibleLinks",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/AccessibleLinks/AccessibleLinks.tsx",methods:[],props:{AccessibleLinksArray:{defaultValue:{value:"null"},declarations:[{fileName:"nnc-design-system/src/library/structure/AccessibleLinks/AccessibleLinks.types.ts",name:"AccessibleLinkProps"}],description:"An array of links for the accessible links section at the top of the page, for things like accessibility message and feedback form",name:"AccessibleLinksArray",parent:{fileName:"nnc-design-system/src/library/structure/AccessibleLinks/AccessibleLinks.types.ts",name:"AccessibleLinkProps"},required:!1,tags:{},type:{name:"AccessibleLinkProp[]"}},includeSkipToMainContent:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/AccessibleLinks/AccessibleLinks.types.ts",name:"AccessibleLinkProps"}],description:"",name:"includeSkipToMainContent",parent:{fileName:"nnc-design-system/src/library/structure/AccessibleLinks/AccessibleLinks.types.ts",name:"AccessibleLinkProps"},required:!1,tags:{},type:{name:"boolean"}},listItem:{defaultValue:{value:"true"},declarations:[{fileName:"nnc-design-system/src/library/structure/AccessibleLinks/AccessibleLinks.types.ts",name:"AccessibleLinkProps"}],description:"",name:"listItem",parent:{fileName:"nnc-design-system/src/library/structure/AccessibleLinks/AccessibleLinks.types.ts",name:"AccessibleLinkProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{r as A};
