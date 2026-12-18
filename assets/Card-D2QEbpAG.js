import{b as a,R as t}from"./iframe-CFqLI1FY.js";import{H as o}from"./Heading-C1UXcmlm.js";import{s as h}from"./index-BdbJnje4.js";const u=a.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  height: 100%;
  box-shadow: 1px 1px 5px 1px rgba(0, 0, 0, 0.2);
  border-radius: ${e=>e.theme.theme_vars.border_radius};
  background-color: ${e=>e.theme.cardinal_name==="west"?e.theme.theme_vars.colours.grey_light+"7a":e.theme.theme_vars.colours.white};
`,C=a.div`
  padding: ${e=>e.theme.theme_vars.spacingSizes.medium};
  flex-grow: 1;

  p:last-of-type {
    margin-bottom: 0;
  }
`,d=a.img`
  width: 100%;
  vertical-align: bottom;
  height: auto;
`,f=a.a`
  &:hover {
    box-shadow: 1px 1px 5px 1px rgba(0, 0, 0, 0.2);
  }
`,c=a.div`
  h3 {
    margin-top: 0;
  }
`,x=a.div`
  display: flex;
  align-items: center;
  gap: ${e=>e.theme.theme_vars.spacingSizes.small};
`,p=a.span`
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  color: ${e=>e.theme.theme_vars.colours.action};

  svg {
    display: block;
    width: 32px;
    height: 32px;
  }
`,b=a.div`
  margin-top: 0;
  padding: ${e=>e.theme.theme_vars.spacingSizes.small}
    ${e=>e.theme.theme_vars.spacingSizes.medium} ${e=>e.theme.theme_vars.spacingSizes.medium};

  border-top: 1px solid
    ${e=>e.theme.cardinal_name==="north"?e.theme.theme_vars.colours.grey_light:e.theme.theme_vars.colours.white};
`,v=a.a`
  ${e=>e.theme.fontStyles};
  ${e=>e.theme.linkStyles};
  display: flex;

  &:hover {
    ${e=>e.theme.linkStylesHover};
  }

  &:focus {
    ${e=>e.theme.linkStylesFocus};
  }

  &:active {
    ${e=>e.theme.linkStylesActive};
  }
`,y=({header:e,icon:r,content:i,footerLink:n,imageLarge:s,imageSmall:l,imageAltText:m})=>{const g=i||e||r;return t.createElement(u,{"data-testid":"Card"},s&&l&&t.createElement(t.Fragment,null,n?t.createElement(f,{href:n.url},t.createElement(d,{src:s,alt:m,srcSet:`${l} 400w, ${s} 800w`,sizes:"(max-width: 550px) 400px, 800px",loading:"lazy"})):t.createElement(d,{src:s,alt:m,srcSet:`${l} 400w, ${s} 800w`,sizes:"(max-width: 550px) 400px, 800px",loading:"lazy"})),g&&t.createElement(C,null,e&&(r?t.createElement(x,null,t.createElement(p,{"aria-hidden":"true"},r),t.createElement(c,null,t.createElement(o,{text:e,level:3}))):t.createElement(c,null,t.createElement(o,{text:e,level:3}))),!e&&r&&t.createElement(p,{"aria-hidden":"true"},r),i&&t.createElement("div",{dangerouslySetInnerHTML:{__html:h(i)}})),n&&t.createElement(b,null,t.createElement(v,{href:n.url},n.title)))};try{y.displayName="Card",y.__docgenInfo={description:"A card component with header, footer and content",displayName:"Card",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/Card/Card.tsx",methods:[],props:{header:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Card/Card.types.ts",name:"CardProps"}],description:"Optional card header",name:"header",parent:{fileName:"nnc-design-system/src/library/components/Card/Card.types.ts",name:"CardProps"},required:!1,tags:{},type:{name:"string"}},icon:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Card/Card.types.ts",name:"CardProps"}],description:"Optional icon displayed beside the card header",name:"icon",parent:{fileName:"nnc-design-system/src/library/components/Card/Card.types.ts",name:"CardProps"},required:!1,tags:{},type:{name:"ReactNode"}},content:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Card/Card.types.ts",name:"CardProps"}],description:"The card content as a string of html",name:"content",parent:{fileName:"nnc-design-system/src/library/components/Card/Card.types.ts",name:"CardProps"},required:!1,tags:{},type:{name:"string"}},imageLarge:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Card/Card.types.ts",name:"CardProps"}],description:"Optional large image",name:"imageLarge",parent:{fileName:"nnc-design-system/src/library/components/Card/Card.types.ts",name:"CardProps"},required:!1,tags:{},type:{name:"string"}},imageSmall:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Card/Card.types.ts",name:"CardProps"}],description:"Optional small image",name:"imageSmall",parent:{fileName:"nnc-design-system/src/library/components/Card/Card.types.ts",name:"CardProps"},required:!1,tags:{},type:{name:"string"}},imageAltText:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Card/Card.types.ts",name:"CardProps"}],description:"Optional image alt text",name:"imageAltText",parent:{fileName:"nnc-design-system/src/library/components/Card/Card.types.ts",name:"CardProps"},required:!1,tags:{},type:{name:"string"}},footerLink:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Card/Card.types.ts",name:"CardProps"}],description:"The optional footer link",name:"footerLink",parent:{fileName:"nnc-design-system/src/library/components/Card/Card.types.ts",name:"CardProps"},required:!1,tags:{},type:{name:"CardFooterLinkProps"}}},tags:{}}}catch{}export{y as C};
