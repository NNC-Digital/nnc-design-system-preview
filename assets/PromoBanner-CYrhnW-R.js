import{b as n,R as r}from"./iframe-CFqLI1FY.js";import{L as p}from"./LazyImage-DILuNXlC.js";import{H as u}from"./Heading-C1UXcmlm.js";import{C as g}from"./CallToAction-DAf12LcQ.js";const h=n.div`
  ${e=>e.theme.fontStyles};
  overflow: hidden;
  margin: 40px auto 5px auto;
  background: ${e=>e.theme.cardinal_name==="north"?e.theme.theme_vars.colours.white:e.theme.theme_vars.colours.grey_light};
  border-bottom: 3px solid ${e=>e.theme.theme_vars.colours.action};

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    display: flex;
    -webkit-flex-direction: row;
    -moz-flex-direction: row;
    -ms-flex-direction: row;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    border-bottom: none;
  }
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    margin-left: 0;
    width: 100%;
    border-radius: 5px;
  }
`,y=n.div`
  width: 100%;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    width: 50%;
    min-height: 300px;
  }
`,i=n.div`
  background-image: url('${e=>e.$img}');
  background-size: cover;
  background-position: center;
  min-height: 200px;
  width: 100%;
  display: block;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    min-height: 300px;
  }
`,P=n.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: ${e=>e.theme.theme_vars.spacingSizes.extra_small};

  > div { flex: 1 1 120px; margin: 0 !important; }

  > div a {
    display: flex;
    width: 100%;
    height: 50px;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
  }
`,f=n.div`
  width: calc(100% - 30px);
  padding: 15px;

  h2 {
    margin-top: 0;
  }
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    width: calc(50% - 60px);
    padding: 30px;
  }
`,B=n.div``,b=n.a`
  margin-top: ${e=>e.theme.theme_vars.spacingSizes.extra_small};
  display: inline-block;
  padding: ${e=>e.theme.theme_vars.spacingSizes.small} 7px;
  margin-left: -7px;
  ${e=>e.theme.linkStyles};
  :hover {
    ${e=>e.theme.linkStylesHover};
  }
  :focus {
    ${e=>e.theme.linkStylesFocus};
  }
  :active {
    ${e=>e.theme.linkStylesActive};
  }
`,m=({title:e,image1440x810:l,image144x81:c,ctaText:o,ctaUrl:a,actions:s,children:d})=>r.createElement(h,null,r.createElement(y,null,r.createElement(p,{src:l,placeholder:c,visibilitySensorProps:{partialVisibility:!0}},t=>a?r.createElement(i,{$img:t,as:"a",href:a,title:o,"data-testid":"PromoBannerImage"}):r.createElement(i,{$img:t,"aria-hidden":"true","data-testid":"PromoBannerImage"}))),r.createElement(f,null,r.createElement(u,{text:e}),r.createElement(B,null,d),s&&s.length>0?r.createElement(P,{role:"group","aria-label":`${e} download options`},s.map(t=>r.createElement(g,{key:t.text,...t}))):o&&a?r.createElement(b,{href:a},o):null));try{m.displayName="PromoBanner",m.__docgenInfo={description:`Promotional banner used as the first wide line in a promotional block,
incorporated within PromoBlock use.`,displayName:"PromoBanner",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/PromoBanner/PromoBanner.tsx",methods:[],props:{title:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/PromoBanner/PromoBanner.types.ts",name:"PromoBannerProps"}],description:"Title of the promo banner",name:"title",parent:{fileName:"nnc-design-system/src/library/structure/PromoBanner/PromoBanner.types.ts",name:"PromoBannerProps"},required:!0,tags:{},type:{name:"string"}},ctaText:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/PromoBanner/PromoBanner.types.ts",name:"PromoBannerProps"}],description:"Call to action text",name:"ctaText",parent:{fileName:"nnc-design-system/src/library/structure/PromoBanner/PromoBanner.types.ts",name:"PromoBannerProps"},required:!1,tags:{},type:{name:"string"}},ctaUrl:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/PromoBanner/PromoBanner.types.ts",name:"PromoBannerProps"}],description:"Call to action url",name:"ctaUrl",parent:{fileName:"nnc-design-system/src/library/structure/PromoBanner/PromoBanner.types.ts",name:"PromoBannerProps"},required:!1,tags:{},type:{name:"string"}},actions:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/PromoBanner/PromoBanner.types.ts",name:"PromoBannerProps"}],description:"Optional button actions that replace the single call to action",name:"actions",parent:{fileName:"nnc-design-system/src/library/structure/PromoBanner/PromoBanner.types.ts",name:"PromoBannerProps"},required:!1,tags:{},type:{name:"{ text: string; url: string; primary?: boolean; isExternal?: boolean; }[]"}},image1440x810:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/PromoBanner/PromoBanner.types.ts",name:"PromoBannerProps"}],description:"The url of the image",name:"image1440x810",parent:{fileName:"nnc-design-system/src/library/structure/PromoBanner/PromoBanner.types.ts",name:"PromoBannerProps"},required:!0,tags:{},type:{name:"string"}},image144x81:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/PromoBanner/PromoBanner.types.ts",name:"PromoBannerProps"}],description:"The url of the image in 10x smaller for lazy loading",name:"image144x81",parent:{fileName:"nnc-design-system/src/library/structure/PromoBanner/PromoBanner.types.ts",name:"PromoBannerProps"},required:!0,tags:{},type:{name:"string"}},children:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/PromoBanner/PromoBanner.types.ts",name:"PromoBannerProps"}],description:"The children used for the text section of the promo banner",name:"children",parent:{fileName:"nnc-design-system/src/library/structure/PromoBanner/PromoBanner.types.ts",name:"PromoBannerProps"},required:!0,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{m as P};
