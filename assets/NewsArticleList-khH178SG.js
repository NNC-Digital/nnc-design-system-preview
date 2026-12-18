import{b as r,R as s}from"./iframe-CFqLI1FY.js";import{L as m}from"./LazyImage-DILuNXlC.js";import{N as l}from"./NewsArticleDate-DheEajaD.js";import{R as c}from"./Row-Cz-kTwmN.js";import{C as d}from"./Column-CHlXdgxr.js";const i=150,p=200,a=r.div`
  ${e=>e.theme.fontStyles};
`,h=r.div`
  ${e=>e.theme.linkStyles};
  display: block;
  margin-bottom: 15px;
  height: fit-content;
  font-size: 1.2rem;
  line-height: 1.2;
  min-width: 100%;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    font-size: 1.35rem;
    line-height: 1.3;
    max-width: 960px;
  }
`,u=r.a`
  background: ${e=>e.theme.cardinal_name==="north"?e.theme.theme_vars.colours.white:e.theme.theme_vars.colours.grey_light} !important;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.08) !important;
  -webkit-box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.08) !important;
  -moz-box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.08) !important;
  transition: box-shadow 0.3s ease;
  border-bottom: 5px solid ${e=>e.theme.theme_vars.colours.action};
  border-radius: ${e=>e.theme.theme_vars.border_radius};
  overflow: hidden;
  /* display: block; */
  text-decoration: none !important;
  font-weight: normal !important;

  &:hover {
    border-bottom: 5px solid ${e=>e.theme.theme_vars.colours.action_dark};
    box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;
    -webkit-box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;
    -moz-box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;

    .news-article-list__title {
      ${e=>e.theme.linkStylesHover};
    }
  }

  &:focus {
    outline: none;
    border-bottom: 5px solid ${e=>e.theme.theme_vars.colours.focus};
    box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;
    -webkit-box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;
    -moz-box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;

    .news-article-list__title {
      ${e=>e.theme.linkStylesFocus};
    }
  }

  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.medium};

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    display: flex;
  }
`,g=r.div`
  padding: 15px;

  ${e=>e.theme.fontStyles};

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    width: ${e=>e.$withImage?"50%":"100%"};
  }
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    width: ${e=>e.$withImage?"66%":"100%"};
  }
`,w=r.div`
  width: 100%;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    width: 180px;
    flex: 0 0 180px;
  }

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    width: 50%;
    flex: none;
  }

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    width: 33%;
  }
`,b=r.span`
  display: block;
  width: 100%;
  height: ${i}px;
  overflow: hidden;
  background-image: url('${e=>e.$background}');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  justify-self: center;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    height: ${i}px;
  }
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    height: ${p}px;
  }
`,x=r.div`
  padding-top: 1em;
  margin-top: auto;
  p {
    margin-bottom: 0 !important;
    margin-top: 0 !important;
  }
`,y=r.div`
  font-weight: bold;
  margin: ${e=>e.theme.theme_vars.spacingSizes.large} 0;
`,n=({results:e})=>e&&e.length>0?s.createElement(a,{"data-testid":"NewsArticleList"},s.createElement(c,{isList:!0},e.map(t=>s.createElement(d,{isList:!0,small:"full",medium:"full",large:"full",key:t.id},s.createElement(u,{href:t.url,title:t.title},t.image720x405&&s.createElement(w,null,s.createElement(m,{src:t.image720x405,placeholder:t.image72x41,visibilitySensorProps:{partialVisibility:!0}},o=>s.createElement(b,{className:"news-article-list__image",$background:o,role:"img","aria-label":t.imageAltText?t.imageAltText:"News article"}))),s.createElement(g,{$withImage:!!t.image720x405},s.createElement(h,{className:"news-article-list__title"},t.title),t.excerpt.length>140?t.excerpt.substr(0,139).trim()+"…":t.excerpt,s.createElement(x,null,s.createElement(l,{text:t.date.toString(),format:"X"})))))))):s.createElement(a,{"data-testid":"NewsArticleList"},s.createElement(y,null,"No results found"));try{n.displayName="NewsArticleList",n.__docgenInfo={description:"",displayName:"NewsArticleList",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/NewsArticleList/NewsArticleList.tsx",methods:[],props:{results:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/NewsArticleList/NewsArticleList.types.ts",name:"NewsArticleListProps"}],description:"Array of results",name:"results",parent:{fileName:"nnc-design-system/src/library/structure/NewsArticleList/NewsArticleList.types.ts",name:"NewsArticleListProps"},required:!0,tags:{},type:{name:"NewsArticleProps[]"}},totalResults:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/NewsArticleList/NewsArticleList.types.ts",name:"NewsArticleListProps"}],description:"The total number of results",name:"totalResults",parent:{fileName:"nnc-design-system/src/library/structure/NewsArticleList/NewsArticleList.types.ts",name:"NewsArticleListProps"},required:!1,tags:{},type:{name:"number"}},pageNumber:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/NewsArticleList/NewsArticleList.types.ts",name:"NewsArticleListProps"}],description:"The current page number",name:"pageNumber",parent:{fileName:"nnc-design-system/src/library/structure/NewsArticleList/NewsArticleList.types.ts",name:"NewsArticleListProps"},required:!1,tags:{},type:{name:"number"}},sortBy:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/NewsArticleList/NewsArticleList.types.ts",name:"NewsArticleListProps"}],description:"What we're currently sorting by",name:"sortBy",parent:{fileName:"nnc-design-system/src/library/structure/NewsArticleList/NewsArticleList.types.ts",name:"NewsArticleListProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{n as N};
