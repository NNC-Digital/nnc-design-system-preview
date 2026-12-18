import{b as a,R as t}from"./iframe-CFqLI1FY.js";import{L as p}from"./LazyImage-DILuNXlC.js";import{H as c}from"./Heading-C1UXcmlm.js";import{s as h}from"./index-BdbJnje4.js";import{R as d}from"./Row-Cz-kTwmN.js";import{C as n}from"./Column-CHlXdgxr.js";const s=150,i=200,x=a.div`
  ${e=>e.theme.fontStyles};
  padding: 15px 0;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    display: -ms-flex;
    display: -webkit-flex;
    display: flex;
    flex-wrap: wrap;
  }
`,r=a.a`
  display: block;
  width: 100%;
  height: 100%;
  padding: 5px 10px;
  background: ${e=>e.theme.cardinal_name==="north"?e.theme.theme_vars.colours.white:e.theme.theme_vars.colours.grey_light} !important;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.08) !important;
  -webkit-box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.08) !important;
  -moz-box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.08) !important;
  transition: box-shadow 0.3s ease;
  border-bottom: 5px solid ${e=>e.theme.theme_vars.colours.action};
  border-radius: ${e=>e.theme.theme_vars.border_radius};
  margin-bottom: 15px;
  overflow: hidden;
  display: block;

  /* we don't want all the text within the tile to look like a link */
  text-decoration: none !important;
  font-weight: normal !important;
  ${e=>e.theme.fontStyles};

  &:hover {
    border-bottom: 5px solid ${e=>e.theme.theme_vars.colours.action_dark};
    box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;
    -webkit-box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;
    -moz-box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;
  }

  &:focus {
    outline: none;
    border-bottom: 5px solid ${e=>e.theme.theme_vars.colours.focus};
    box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;
    -webkit-box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;
    -moz-box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;
  }

  &:active {
    outline: none;
    transform: translateY(3px);
    border-bottom: 5px solid transparent;
    box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.15), 0px 2px 0px 0px ${e=>e.theme.theme_vars.colours.black} !important;
    -webkit-box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.15),
      0px 2px 0px 0px ${e=>e.theme.theme_vars.colours.black} !important;
    -moz-box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.15),
      0px 2px 0px 0px ${e=>e.theme.theme_vars.colours.black} !important;
  }
`,b=a.span`
  display: block;
  width: 100%;
  height: ${s}px;
  overflow: hidden;
  background-image: url('${e=>e.$background}');
  background-size: cover;
  background-position: center;
  justify-self: center;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    min-height: ${i}px;
  }
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    flex: none;
    height: ${i}px;
  }
`,g=a.div`
  padding: 15px;
  height: calc(100% - ${s+30}px);
  ${e=>e.theme.fontStyles};

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    height: calc(100% - ${i+30}px);
  }
`,u=a(c)`
  margin-top: 5px;
`,k=a.div`
  ${e=>e.theme.fontStyles};

  /* re-style bold and italic elements within the content */
  strong,
  b {
    font-weight: bold;
  }
  em,
  i {
    font-style: italic;
  }

  /* style links within the content correctly though ideally there won't be any */
  a {
    ${e=>e.theme.linkStyles};
  }
  a:hover {
    ${e=>e.theme.linkStylesHover};
  }
  a:focus {
    ${e=>e.theme.linkStylesFocus};
  }
  a:active {
    ${e=>e.theme.linkStylesActive};
  }
`,y=a.p`
  margin-top: 10px;
  padding: 3px 7px;
  margin-left: -7px;
  ${e=>e.theme.linkStyles};
  ${r}:hover & {
    ${e=>e.theme.linkStylesHover};
  }
  ${r}:focus & {
    ${e=>e.theme.linkStylesFocus};
  }
  ${r}:active & {
    ${e=>e.theme.linkStylesActive};
  }
`,l=({promos:e})=>t.createElement(t.Fragment,null,e&&e.length>0&&t.createElement(x,{"data-testid":"PromoBlock"},t.createElement(d,{isList:!0,hasWrap:!1},e.map((o,f)=>t.createElement(n,{isList:!0,small:"full",medium:"one-half",large:"auto",key:o.callToActionURL},t.createElement(r,{href:o.callToActionURL},t.createElement(p,{src:o.imageMedium,placeholder:o.imageSmall,visibilitySensorProps:{partialVisibility:!0}},m=>t.createElement(b,{$background:m,role:"img","aria-label":o.imageAltText?o.imageAltText:""})),t.createElement(g,null,t.createElement(u,{level:3,text:o.title}),t.createElement(k,{dangerouslySetInnerHTML:{__html:h(o.content)}}),t.createElement(y,null,o.callToActionText))))),e.length===1&&t.createElement(n,{small:"full",medium:"one-half",large:"one-half"}))));try{l.displayName="PromoBlock",l.__docgenInfo={description:`Promotional campaign block, showing a tile for each campaign, similar to news article featured block.
Note that the main promotional campaign is to be displayed above these in a PromoBanner.`,displayName:"PromoBlock",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/PromoBlock/PromoBlock.tsx",methods:[],props:{promos:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/PromoBlock/PromoBlock.types.ts",name:"PromoBlockProps"}],description:"The promo tiles to show",name:"promos",parent:{fileName:"nnc-design-system/src/library/structure/PromoBlock/PromoBlock.types.ts",name:"PromoBlockProps"},required:!0,tags:{},type:{name:"PromoProps[]"}}},tags:{}}}catch{}export{k as P,l as a};
