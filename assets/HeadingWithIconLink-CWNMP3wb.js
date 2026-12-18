import{b as o,R as i}from"./iframe-CFqLI1FY.js";import{H as a}from"./Heading-C1UXcmlm.js";import{D as c}from"./DynamicIcon-BiQ-AOsi.js";const r=o.a`
  display: flex;
  justify-content: start;
  align-items: center;

  .service-icon-hover {
    display: none;
  }

  &:hover .service-icon-hover,
  &:focus .service-icon-hover {
    display: block;
  }

  &:hover .service-icon,
  &:focus .service-icon {
    display: none;
  }

  &:hover {
    text-decoration: none;

    h2 {
      ${e=>e.theme.linkStylesHover}
    }
  }

  &:focus {
    outline: none;
    text-decoration: none;
    ${e=>e.theme.linkStylesFocus}

    h2 {
      text-decoration: none;
    }
  }

  &:active {
    ${e=>e.theme.linkStylesActive}
  }
`,d=o(a)`
  ${e=>e.theme.linkStyles}

  padding: 15px 0;
  margin: 0;
  font-size: 24px;
  font-size: 1.3rem;
  line-height: 1.4;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    font-size: 36px;
    font-size: 1.5rem;
    line-height: 1.3;
  }
`,t=({iconKey:e,link:s,title:n})=>i.createElement(r,{"data-testid":"HeadingWithIconLink",href:s,title:n},i.createElement(c,{icon:e,level:2}),i.createElement(d,{text:n},n));try{t.displayName="HeadingWithIconLink",t.__docgenInfo={description:"",displayName:"HeadingWithIconLink",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/HeadingWithIconLink/HeadingWithIconLink.tsx",methods:[],props:{iconKey:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/HeadingWithIconLink/HeadingWithIconLink.types.ts",name:"HeadingWithIconLinkProps"}],description:"The key for the icon",name:"iconKey",parent:{fileName:"nnc-design-system/src/library/components/HeadingWithIconLink/HeadingWithIconLink.types.ts",name:"HeadingWithIconLinkProps"},required:!1,tags:{},type:{name:"string"}},link:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/HeadingWithIconLink/HeadingWithIconLink.types.ts",name:"HeadingWithIconLinkProps"}],description:"The link for the icons",name:"link",parent:{fileName:"nnc-design-system/src/library/components/HeadingWithIconLink/HeadingWithIconLink.types.ts",name:"HeadingWithIconLinkProps"},required:!0,tags:{},type:{name:"string"}},title:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/HeadingWithIconLink/HeadingWithIconLink.types.ts",name:"HeadingWithIconLinkProps"}],description:"The title text for the heading",name:"title",parent:{fileName:"nnc-design-system/src/library/components/HeadingWithIconLink/HeadingWithIconLink.types.ts",name:"HeadingWithIconLinkProps"},required:!0,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{t as H};
