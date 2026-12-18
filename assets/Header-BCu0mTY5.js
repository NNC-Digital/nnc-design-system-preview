import{b as r,g as a,r as k,i as $,R as t}from"./iframe-CFqLI1FY.js";import{M as w}from"./MaxWidthContainer-KuaOS0m-.js";import{G as c}from"./logo-Dysb6v6D.js";import{N as x}from"./logo-Btv5BfQC.js";import{N}from"./logo-gTiryFj_.js";import{W as m}from"./logo-CkSDJoax.js";import{S as E}from"./Searchbar-CbhyKf91.js";const L=e=>{if(e.theme.is_memorial===!0)return a`
      background-color: ${e.theme.theme_vars.colours.grey_darkest};
      border-bottom: none;
      color: ${e.theme.theme_vars.colours.white};
    `;switch(e.theme.cardinal_name){case"north":return a`
        background-color: ${e.theme.theme_vars.colours.white};
        border-bottom: 5px solid ${e.theme.theme_vars.colours.action};
        color: ${e.theme.theme_vars.colours.black};
      `;case"west":return a`
        background-color: ${e.theme.theme_vars.colours.action};
        border-bottom: none;
        color: ${e.theme.theme_vars.colours.white};
      `}},S=r.header`
  font-family: ${e=>e.theme.theme_vars.fontstack};
  padding: 3px 0;
  position: sticky;
  z-index: 1;
  ${L}
`,P=r(w)`
  overflow: visible; // Fix for search suggestions
  display: grid;
  align-items: center;
  grid-template-areas: 'headerlogo headerlinks headersearch';
  @media screen and (max-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    grid-template-areas:
      'headerlogo   headerlinks'
      'headersearch headersearch';
  }
  @media screen and (max-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    grid-template-areas:
      'headerlogo'
      'headerlinks'
      'headersearch';
  }
`,g=()=>a`
    svg {
      width: 240px;
      height: auto;
      vertical-align: middle;
    }
    &.black_logo {
      svg {
        fill: black !important;
        path {
          fill: black !important;
        }
      }
    }
  `,d=r.div`
  ${g}
`,s=r.div`
  ${g}
`,W=r.div`
  grid-area: headerlogo;
`,q=r.a`
  display: inline-block;

  &:hover {
    opacity: 0.8;

    svg {
      opacity: 0.8;
    }
  }
  &:focus {
    outline: none;
    background: ${e=>e.theme.theme_vars.colours.focus};
    box-shadow: 0 0 0 2px ${e=>e.theme.theme_vars.colours.focus}, 0 0 0 4px ${e=>e.theme.theme_vars.colours.black};
    -webkit-box-shadow: 0 0 0 2px ${e=>e.theme.theme_vars.colours.focus}, 0 0 0 4px ${e=>e.theme.theme_vars.colours.black};
    -moz-box-shadow: 0 0 0 2px ${e=>e.theme.theme_vars.colours.focus}, 0 0 0 4px ${e=>e.theme.theme_vars.colours.black};
    transition: box-shadow 0.3s ease 0s;
  }
`,C=e=>{if(e.theme.is_memorial===!0)return a`
      color: ${e.theme.theme_vars.colours.white};
      &:hover {
        color: ${e.theme.theme_vars.colours.white};
        opacity: 0.8;
      }
    `;switch(e.theme.cardinal_name){case"north":return a`
        color: ${e.theme.theme_vars.colours.action};
        &:hover {
          color: ${e.theme.theme_vars.colours.action_dark};
          opacity: 1;
        }
      `;case"west":return a`
        color: ${e.theme.theme_vars.colours.white};
        &:hover {
          color: ${e.theme.theme_vars.colours.white};
          opacity: 0.8;
        }
      `}},V=r.div`
  grid-area: headerlinks;
  text-align: right;
  padding-right: 1em;
  @media screen and (max-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    padding-right: 0;
  }
  @media screen and (max-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    padding-right: 0;
    text-align: center;
  }
`,h=r.a`
  ${e=>e.theme.linkStyles};
  padding: 0 ${e=>e.theme.theme_vars.spacingSizes.small};
  vertical-align: middle;
  margin-top: -10px;

  &:hover {
    ${e=>e.theme.linkStylesHover};
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus};
  }
  &:active {
    ${e=>e.theme.linkStylesActive}
  }

  display: inline-block;
  padding-bottom: 15px;
  padding-top: 15px;

  ${C}
`,T=r.div`
  grid-area: headersearch;
  padding-bottom: ${e=>e.theme.theme_vars.spacingSizes.small};
`,u=({children:e,hideSearchBar:p=!1,homeLink:y="/",hasNewsLink:i=!1,allServicesLink:n="/",isHomepage:f=!1,searchSuggestions:v=[],...b})=>{const o=k.useContext($),H=(l,_)=>{if(_===!0)switch(l){case"north":return t.createElement(s,null,t.createElement(N,null));case"west":return t.createElement(s,null,t.createElement(m,null));default:return t.createElement(s,null,t.createElement(c,null))}else switch(l){case"north":return t.createElement(d,null,t.createElement(x,null));case"west":return t.createElement(s,null,t.createElement(m,null));default:return t.createElement(d,{className:"black_logo"},t.createElement(c,null))}};return t.createElement(t.Fragment,null,t.createElement(S,{...b,"data-testid":"Header"},t.createElement(P,{noBackground:!0},t.createElement(W,null,t.createElement(q,{href:y,title:"Home",id:"logo"},H(o.cardinal_name,o.is_memorial))),(i||n)&&t.createElement(V,null,i&&t.createElement(h,{href:"/news"},"News"),n&&t.createElement(h,{href:f?"#all-services":n+"#all-services"},"All services")),!p&&t.createElement(T,null,t.createElement(E,{isLight:o.cardinal_name==="north",isLarge:!0,submitInfo:{postTo:"/search",params:{type:"search"}},suggestions:v})))))};try{u.displayName="Header",u.__docgenInfo={description:"The header that should appear at the top of every page.",displayName:"Header",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/Header/Header.tsx",methods:[],props:{hideSearchBar:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/Header/Header.types.ts",name:"HeaderProps"}],description:"Hide the searchbar, set to true on the search page so there aren't two search inputs.",name:"hideSearchBar",parent:{fileName:"nnc-design-system/src/library/structure/Header/Header.types.ts",name:"HeaderProps"},required:!1,tags:{},type:{name:"boolean"}},homeLink:{defaultValue:{value:"/"},declarations:[{fileName:"nnc-design-system/src/library/structure/Header/Header.types.ts",name:"HeaderProps"}],description:"Link to the root of the website that will be used on the logo",name:"homeLink",parent:{fileName:"nnc-design-system/src/library/structure/Header/Header.types.ts",name:"HeaderProps"},required:!1,tags:{},type:{name:"string"}},hasNewsLink:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/Header/Header.types.ts",name:"HeaderProps"}],description:"Set to true to include a link to /news in the header",name:"hasNewsLink",parent:{fileName:"nnc-design-system/src/library/structure/Header/Header.types.ts",name:"HeaderProps"},required:!1,tags:{},type:{name:"boolean"}},allServicesLink:{defaultValue:{value:"/"},declarations:[{fileName:"nnc-design-system/src/library/structure/Header/Header.types.ts",name:"HeaderProps"}],description:"Link to the list of all services displayed at top right (#all-services anchor added to this)",name:"allServicesLink",parent:{fileName:"nnc-design-system/src/library/structure/Header/Header.types.ts",name:"HeaderProps"},required:!1,tags:{},type:{name:"string"}},isHomepage:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/Header/Header.types.ts",name:"HeaderProps"}],description:"This flag is used to alter the all-services link to an in-page anchor if true",name:"isHomepage",parent:{fileName:"nnc-design-system/src/library/structure/Header/Header.types.ts",name:"HeaderProps"},required:!1,tags:{},type:{name:"boolean"}},searchSuggestions:{defaultValue:{value:"[]"},declarations:[{fileName:"nnc-design-system/src/library/structure/Header/Header.types.ts",name:"HeaderProps"}],description:"Array of suggestions for the autocomplete input in the search bar",name:"searchSuggestions",parent:{fileName:"nnc-design-system/src/library/structure/Header/Header.types.ts",name:"HeaderProps"},required:!1,tags:{},type:{name:"string[]"}},children:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/Header/Header.types.ts",name:"HeaderProps"}],description:"The Header contents",name:"children",parent:{fileName:"nnc-design-system/src/library/structure/Header/Header.types.ts",name:"HeaderProps"},required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{u as H};
