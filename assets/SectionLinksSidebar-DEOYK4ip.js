import{b as s,g as h,r as p,R as t}from"./iframe-CFqLI1FY.js";import{C as u}from"./ChevronIcon-Db9VLGHT.js";const b=s.div`
  ${e=>e.theme.fontStyles}
  background-color: ${e=>e.theme.theme_vars.colours.action_light};
  border-radius: ${e=>e.theme.theme_vars.border_radius};
  margin-bottom: 25px;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    background-color: transparent;
  }
`,S=s.button`
  width: 100%;
  background: none;
  border: none;
  text-align: left;
  border-bottom: 2px solid ${e=>e.theme.theme_vars.colours.action};
  padding: ${e=>`${e.theme.theme_vars.spacingSizes.medium} ${e.theme.theme_vars.spacingSizes.small}`};
  font-size: 1em;

  svg {
    fill: ${e=>e.theme.theme_vars.colours.action};
    vertical-align: middle;
  }

  &:focus {
    outline: none;
    ${e=>e.theme.linkStylesFocus}
    border-bottom: 2px solid;
    svg {
      fill: ${e=>e.theme.theme_vars.colours.black};
    }
  }
  &:active {
    ${e=>e.theme.linkStylesActive}
  }

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    display: none;
  }
`,k=s.span`
  display: inline-block;
  margin-left: 10px;
  margin-right: 5px;
  float: right;
`,g=s.span`
  display: none;
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    display: block;
    border-bottom: 1px solid ${e=>e.theme.theme_vars.colours.action};
    padding: ${e=>e.theme.theme_vars.spacingSizes.small};
    font-size: ${e=>e.theme.theme_vars.fontSizes.extra_small};

    &:focus {
      outline: none;
    }
  }
`,_=s.div`
  &.closed {
    display: none;
  }
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    &.closed {
      display: block;
    }
  }
`,v=s.p`
  margin: ${e=>e.theme.theme_vars.spacingSizes.extra_small} 0;
  padding: ${e=>e.theme.theme_vars.spacingSizes.small};
  font-weight: bold;
`,$=s.ul`
  list-style: none;
  margin: 0 !important;
  padding: 0 !important;
`,n=h`
  color: ${e=>e.theme.theme_vars.colours.black};
  background-color: ${e=>e.theme.theme_vars.colours.focus};
  outline: none;
  box-shadow: 0 0 0 2px ${e=>e.theme.theme_vars.colours.focus}, 0 0 0 4px ${e=>e.theme.theme_vars.colours.black};
  -webkit-box-shadow: 0 0 0 2px ${e=>e.theme.theme_vars.colours.focus}, 0 0 0 4px ${e=>e.theme.theme_vars.colours.black};
  -moz-box-shadow: 0 0 0 2px ${e=>e.theme.theme_vars.colours.focus}, 0 0 0 4px ${e=>e.theme.theme_vars.colours.black};
`,y=s.li`
  list-style: none !important;
  margin: 0 !important;
  padding: 0 !important;
  left: 0;

  &::before {
    display: none;
    position: relative;
  }

  &[aria-current] a {
    display: none;

    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
      display: block;
      background-color: ${e=>e.theme.theme_vars.colours.action_light};
      color: ${e=>e.theme.theme_vars.colours.black};
      border-bottom-color: transparent;
      &:focus {
        ${n}
      }
      &:focus-visible {
        ${n}
      }
    }
  }
`,x=s.a`
  display: block;
  color: ${e=>e.theme.theme_vars.colours.action};
  padding: ${e=>e.theme.theme_vars.spacingSizes.small};
  text-decoration: none;

  &:hover {
    cursor: pointer;
    transition: background-color 0.3s ease 0s;
    background-color: ${e=>e.theme.theme_vars.colours.action_light}80;
  }
  &:focus {
    ${n}
  }
  &:focus-visible {
    ${n}
  }
  &:active {
    transform: translateY(1px);
    box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
    -webkit-box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
    -moz-box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
  }

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    margin: ${e=>e.theme.theme_vars.spacingSizes.extra_small} 0;
  }
`,c=({Title:e,Sections:l})=>{const[o,i]=p.useState(!1);return t.createElement(b,{"data-testid":"SectionLinksSidebar"},t.createElement(S,{onClick:()=>i(!o)},e,t.createElement(k,null,t.createElement(u,{direction:o?"up":"down"}))),t.createElement(g,null,e),t.createElement(_,{className:!o&&"closed"},l.map((r,m)=>t.createElement("div",{key:m},r.SectionTitle&&t.createElement(v,null,r.SectionTitle),t.createElement($,null,r.SectionLinks.map((a,d)=>t.createElement(y,{key:d,"aria-current":a.isCurrent?"true":null},t.createElement(x,{href:a.url},a.title))))))))};try{c.displayName="SectionLinksSidebar",c.__docgenInfo={description:"",displayName:"SectionLinksSidebar",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/SectionLinksSidebar/SectionLinksSidebar.tsx",methods:[],props:{Title:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/SectionLinksSidebar/SectionLinksSidebar.types.ts",name:"SectionLinksSidebarProps"}],description:"Title",name:"Title",parent:{fileName:"nnc-design-system/src/library/structure/SectionLinksSidebar/SectionLinksSidebar.types.ts",name:"SectionLinksSidebarProps"},required:!0,tags:{},type:{name:"string"}},Sections:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/SectionLinksSidebar/SectionLinksSidebar.types.ts",name:"SectionLinksSidebarProps"}],description:"An array of sections",name:"Sections",parent:{fileName:"nnc-design-system/src/library/structure/SectionLinksSidebar/SectionLinksSidebar.types.ts",name:"SectionLinksSidebarProps"},required:!0,tags:{},type:{name:"SectionsProps[]"}}},tags:{}}}catch{}export{c as S};
