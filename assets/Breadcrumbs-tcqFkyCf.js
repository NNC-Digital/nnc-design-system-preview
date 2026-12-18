import{b as t,R as r}from"./iframe-CFqLI1FY.js";import{C as i}from"./ChevronIcon-Db9VLGHT.js";const l=t.div`
  padding-top: 15px;
  border-bottom: 1px solid ${e=>e.theme.theme_vars.colours.grey}80;
  margin-bottom: ${e=>e.$hasMargin?e.theme.theme_vars.spacingSizes.large:0};
`,m=t.ol`
  list-style: none;
  padding-left: 0px;
  margin-left: 0;
  margin-top: 0;
  display: block;
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.small};
`,c=t.li`
  margin-right: ${e=>e.theme.theme_vars.spacingSizes.small};
  margin-bottom: 0;
  display: none;
  left: 0;
  padding-right: 0;

  &:first-of-type,
  &:last-of-type {
    display: inline-block;
  }

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    display: inline-block;
  }

  &:last-of-type svg {
    display: none;
  }
`,o=t.div`
  display: inline-block;
  margin-left: ${e=>e.theme.theme_vars.spacingSizes.small};
  vertical-align: middle;
`,d=t.a`
  ${e=>e.theme.linkStyles}
  font-weight: 400;
  display: inline-block;
  padding: ${e=>e.theme.theme_vars.spacingSizes.small} 0;

  svg {
    fill: ${e=>e.theme.theme_vars.colours.action};
  }

  &:hover {
    ${e=>e.theme.linkStylesHover}
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus}
    svg {
      fill: ${e=>e.theme.theme_vars.colours.black};
    }
  }
  &:active {
    ${e=>e.theme.linkStylesActive}
  }
`,s=({breadcrumbsArray:e,hasMargin:n=!1})=>r.createElement(l,{$hasMargin:n,"data-testid":"Breadcrumbs"},r.createElement(m,{as:e.length===1?"div":"ol"},e.map(a=>r.createElement(c,{key:a.title,as:e.length===1?"span":"li"},r.createElement(r.Fragment,null,r.createElement(d,{href:a.url,title:a.title},a.title),r.createElement(o,null,r.createElement(i,{direction:"right",colourFill:"#C6C6C6"})))))));try{s.displayName="Breadcrumbs",s.__docgenInfo={description:"",displayName:"Breadcrumbs",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/Breadcrumbs/Breadcrumbs.tsx",methods:[],props:{breadcrumbsArray:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/Breadcrumbs/Breadcrumbs.types.ts",name:"BreadcrumbsProps"}],description:"An array of the breadcrumbs, each with a title and a URL not including the current page users are on",name:"breadcrumbsArray",parent:{fileName:"nnc-design-system/src/library/structure/Breadcrumbs/Breadcrumbs.types.ts",name:"BreadcrumbsProps"},required:!0,tags:{},type:{name:"BreadcrumbProp[]"}},hasMargin:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/Breadcrumbs/Breadcrumbs.types.ts",name:"BreadcrumbsProps"}],description:"Should the breadcrumbs have bottom margin",name:"hasMargin",parent:{fileName:"nnc-design-system/src/library/structure/Breadcrumbs/Breadcrumbs.types.ts",name:"BreadcrumbsProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{s as B};
