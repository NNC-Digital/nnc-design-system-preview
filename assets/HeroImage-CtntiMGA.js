import{b as r,r as p,R as t}from"./iframe-CFqLI1FY.js";import{H as v}from"./Heading-C1UXcmlm.js";import{L as $}from"./LazyImage-DILuNXlC.js";import{s as k}from"./index-BdbJnje4.js";import{C as _}from"./CallToAction-DAf12LcQ.js";import{C as w}from"./CustomSearch-Df18Ttde.js";const P=r.div`
  position: relative;
  overflow: hidden;
  background-image: ${e=>{const n=e.$backgroundBox?"":"linear-gradient(to bottom left, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.75))",a=e.$image&&e.$image.trim()?`url('${e.$image}')`:"";return n&&a?`${n}, ${a}`:n||a||"none"}};

  padding-bottom: 10px;
  background-position: ${e=>e.$backgroundPosition};
  background-repeat: no-repeat;
  background-size: cover;
  display: flex;
  justify-content: center;
  flex-direction: row;
  align-items: flex-end;

  /* Max heights for large screens */
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    max-height: 410px;
  }
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    max-height: 560px;
  }
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.xl}) {
    max-height: 636px;
  }

  &::before {
    content: '';
    /* phones */
    padding-top: 90%;
    /* tablet */
    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
      padding-top: 40%;
    }
    /* everything else */
    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
      padding-top: 31.25%;
    }
  }
`,N=r.div`
  max-width: 100%;
  margin-right: auto;
  margin-left: auto;
  flex-grow: 1;
  z-index: 2;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    max-width: ${e=>e.theme.theme_vars.breakpoints.l};
  }
`,S=r.div`
  ${e=>e.theme.fontStyles}
  text-align: left;
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.small};
  margin-left: 15px;
  margin-right: 15px;
  padding: 25px 25px 0 25px;
  color: ${e=>e.$backgroundBox?e.theme.theme_vars.colours.black:e.theme.theme_vars.colours.white};
  background-color: ${e=>e.$backgroundBox?e.theme.theme_vars.colours.grey_light+"F2":"transparent"};
  box-shadow: ${e=>e.$backgroundBox?"0px -4px 0px 0px "+e.theme.theme_vars.colours.action+" inset, 0px 4px 15px rgba(0, 0, 0, 0.11)":"none"};

  border-radius: 5px;
  overflow: hidden;

  /* default - phones */
  max-width: calc(100% - 30px);

  /* tablets */
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    max-width: 65%;
    margin-left: ${e=>e.theme.theme_vars.spacingSizes.large};
    margin-right: 0;
    margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.medium};
  }

  /* desktop */
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    max-width: 50%;
    margin-left: 0;
    margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.x_large};
  }
`,E=r(v)`
  margin: 0;
  color: ${e=>e.$backgroundBox?e.theme.theme_vars.colours.black:e.theme.theme_vars.colours.white};

  /* default - phones */
  font-size: 22px;

  /* tablets */
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    font-size: 32px;
  }

  /* desktop */
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    font-size: 44px;
  }
`,z=r.div`
  margin-top: 10px;
  p,
  div {
    margin-bottom: 10px;
  }
`,V=r.a`
  ${e=>e.theme.fontStyles}
  text-decoration: underline;
  color: ${e=>e.theme.theme_vars.colours.white} !important;
  width: 100%;
  padding: 0;
  margin-top: 10px;
  display: inline-block;
  outline: none;

  &:hover {
    text-decoration-style: dotted;
    text-shadow: 2px 2px 4px rgba(150, 150, 150, 0.5), -2px 2px 4px rgba(150, 150, 150, 0.5),
      2px -2px 4px rgba(150, 150, 150, 0.5), -2px -2px 4px rgba(150, 150, 150, 0.5);
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus};
  }
  &:active {
    transform: translate(3px);
  }
`,q=r.a`
  ${e=>e.theme.fontStyles}
  ${e=>e.theme.linkStyles}
  color: ${e=>e.$backgroundBox?e.theme.theme_vars.colours.action:e.theme.theme_vars.colours.white};
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.small};
  display: block;

  &:hover,
  &:focus {
    text-decoration-style: dashed;
    text-shadow: ${e=>e.$backgroundBox?"none":`2px 2px 4px rgba(150, 150, 150, 0.5), -2px 2px 4px rgba(150, 150, 150, 0.5),
      2px -2px 4px rgba(150, 150, 150, 0.5), -2px -2px 4px rgba(150, 150, 150, 0.5)`};
  }
`,C=r.div`
  margin: ${e=>e.theme.theme_vars.spacingSizes.medium} 0;
`,B=r.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 0;
`,L=r.video`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
`,A=r.button`
  position: absolute;
  display: none;
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    bottom: 20px;
    right: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 3;
    background: rgba(0, 0, 0, 0.5);
    border: 1px solid white;
    color: white;
    font-size: 32px;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    cursor: pointer;
    &:hover {
      background: rgba(0, 0, 0, 0.7);
    }
    &:focus {
      outline: none;
      background: ${e=>e.theme.theme_vars.colours.focus};
      color: ${e=>e.theme.theme_vars.colours.black};
      box-shadow: 0 0 0 2px ${e=>e.theme.theme_vars.colours.focus}, 0 0 0 4px ${e=>e.theme.theme_vars.colours.black};
      -webkit-box-shadow: 0 0 0 2px ${e=>e.theme.theme_vars.colours.focus}, 0 0 0 4px ${e=>e.theme.theme_vars.colours.black};
      -moz-box-shadow: 0 0 0 2px ${e=>e.theme.theme_vars.colours.focus}, 0 0 0 4px ${e=>e.theme.theme_vars.colours.black};
    }
  }
`,u=({headline:e,content:n,callToActionText:a,callToActionURL:o,callToActionIsPrimary:h=!0,backgroundBox:s=!0,imageLarge:y,imageSmall:b,backgroundPosition:f="center",imageAltText:c,heroVideoUrl:g,breadcrumb:m,customSearch:d})=>{const[l,x]=p.useState(!0),i=p.useRef(null),I=()=>{i.current&&(l?i.current.pause():i.current.play(),x(!l))};return t.createElement(t.Fragment,null,t.createElement($,{src:y,placeholder:b,visibilitySensorProps:{partialVisibility:!0}},H=>t.createElement(P,{$image:H,$backgroundBox:s,$backgroundPosition:f,"data-testid":"HeroImage"},g&&t.createElement(t.Fragment,null,t.createElement(B,null,t.createElement(L,{ref:i,autoPlay:!0,loop:!0,muted:!0},t.createElement("source",{src:g,type:"video/mp4"}),"Your browser doesn't support this video."),t.createElement(A,{onClick:I},l?"⏸":"▶"))),t.createElement(N,null,t.createElement(S,{$backgroundBox:s,"data-testid":"HeroImageOverlay"},m&&t.createElement(q,{href:m.url,$backgroundBox:s},m.title),e&&t.createElement(E,{level:1,text:e,$backgroundBox:s}),n&&t.createElement(z,{dangerouslySetInnerHTML:{__html:k(n)}}),d&&t.createElement(C,null,t.createElement(w,{...d})),o&&s&&t.createElement(_,{url:o,text:a,primary:h}),!o&&s&&t.createElement("br",null),o&&!s&&t.createElement(V,{href:o},a||"Find out more"))))),c&&t.createElement("span",{role:"img","aria-label":c}))};try{u.displayName="HeroImage",u.__docgenInfo={description:`Hero image banner with optional text and call to action with varying presentation of text area.
For optional use at the top of a service landing page, if set in the CMS.`,displayName:"HeroImage",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/HeroImage/HeroImage.tsx",methods:[],props:{headline:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"}],description:"Headline text, optional. Intention to use page title if missing.",name:"headline",parent:{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"},required:!1,tags:{},type:{name:"string"}},content:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"}],description:"Any text after the headline and before the call to action, optional",name:"content",parent:{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"},required:!1,tags:{},type:{name:"string"}},imageLarge:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"}],description:"URL of the hero image (min 400pix high)",name:"imageLarge",parent:{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"},required:!1,tags:{},type:{name:"string"}},imageSmall:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"}],description:"URL of the a smaller version of the image for lazy loading",name:"imageSmall",parent:{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"},required:!1,tags:{},type:{name:"string"}},backgroundPosition:{defaultValue:{value:"center"},declarations:[{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"}],description:"CSS background position for the hero image. Defaults to center.",name:"backgroundPosition",parent:{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"},required:!1,tags:{},type:{name:"string"}},heroVideoUrl:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"}],description:"URL of the hero video",name:"heroVideoUrl",parent:{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"},required:!1,tags:{},type:{name:"string"}},imageAltText:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"}],description:"Optional alt text for the image - ideally the image should be decorative only and not require a long description",name:"imageAltText",parent:{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"},required:!1,tags:{},type:{name:"string"}},callToActionText:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"}],description:"Optional call to action text",name:"callToActionText",parent:{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"},required:!1,tags:{},type:{name:"string"}},callToActionURL:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"}],description:"Optional call to action link URL",name:"callToActionURL",parent:{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"},required:!1,tags:{},type:{name:"string"}},callToActionIsPrimary:{defaultValue:{value:"true"},declarations:[{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"}],description:"Is the call to action a primary button",name:"callToActionIsPrimary",parent:{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"},required:!1,tags:{},type:{name:"boolean"}},backgroundBox:{defaultValue:{value:"true"},declarations:[{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"}],description:"Set to true to put the text and call to action on a white box, false to overlay on a darkened image",name:"backgroundBox",parent:{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"},required:!1,tags:{},type:{name:"boolean"}},breadcrumb:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"}],description:"An optional breadcrumb. If not set then the breadcrumb is not shown",name:"breadcrumb",parent:{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"},required:!1,tags:{},type:{name:"BreadcrumbProp"}},customSearch:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"}],description:"An optional custom search",name:"customSearch",parent:{fileName:"nnc-design-system/src/library/structure/HeroImage/HeroImage.types.ts",name:"HeroImageProps"},required:!1,tags:{},type:{name:"CustomSearchProps"}}},tags:{}}}catch{}export{u as H};
