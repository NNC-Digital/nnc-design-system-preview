import{b as a,R as t}from"./iframe-CFqLI1FY.js";import{L as p}from"./LazyImage-DILuNXlC.js";import{N as d}from"./NewsArticleDate-DheEajaD.js";import{H as u}from"./Heading-C1UXcmlm.js";import{B as x}from"./Button-ClbXDnhY.js";import{R as l}from"./Row-Cz-kTwmN.js";import{C as i}from"./Column-CHlXdgxr.js";const s=150,h=200,g=a.div`
  ${e=>e.theme.fontStyles};
  padding: 15px 0;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    display: -ms-flex;
    display: -webkit-flex;
    display: flex;
    flex-wrap: wrap;
  }
`;a.div`
  h2 {
    margin-top: 30px;
  }
`;const b=a.p`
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
`,w=a.a`
  background: ${e=>e.theme.cardinal_name==="north"?e.theme.theme_vars.colours.white:e.theme.theme_vars.colours.grey_light} !important;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.08) !important;
  -webkit-box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.08) !important;
  -moz-box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.08) !important;
  transition: box-shadow 0.3s ease;
  border-bottom: 5px solid ${e=>e.theme.theme_vars.colours.action};
  border-radius: ${e=>e.theme.theme_vars.border_radius};
  overflow: hidden;
  display: block;
  text-decoration: none !important;
  font-weight: normal !important;
  margin-bottom: 15px;
  width: 100%;
  height: 100%;

  &:hover {
    border-bottom: 5px solid ${e=>e.theme.theme_vars.colours.action_dark};
    box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;
    -webkit-box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;
    -moz-box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;

    .article_title {
      ${e=>e.theme.linkStylesHover};
    }
  }

  &:focus {
    outline: none;
    border-bottom: 5px solid ${e=>e.theme.theme_vars.colours.focus};
    box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;
    -webkit-box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;
    -moz-box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.15) !important;

    .article_title {
      ${e=>e.theme.linkStylesFocus};
    }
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

    .article_title {
      ${e=>e.theme.linkStylesActive};
    }
  }
`,f=a.div`
  padding: 15px;
`,k=a.span`
  display: block;
  width: 100%;
  height: ${s}px;
  overflow: hidden;
  background-image: url('${e=>e.$background}');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  justify-self: center;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    flex: 0 0 40%;
    height: 100%;
    min-height: ${s}px;
  }
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    flex: none;
    height: ${h}px;
  }
`,y=a.div`
  margin-top: auto;
  p {
    margin-bottom: 0 !important;
    margin-top: 0 !important;
  }
`,N=a.div`
  text-align: center;
  margin-top: 25px;
`,n=({articles:e,withoutTitle:m=!1,viewAllLink:o="/"})=>e&&e.length>0?t.createElement(t.Fragment,null,!m&&t.createElement(u,{text:"News articles and press releases"}),t.createElement(g,null,t.createElement(l,{isList:!0},e.map(r=>t.createElement(i,{isList:!0,small:"full",medium:"one-half",large:"one-third",key:r.id},t.createElement(w,{href:r.url},t.createElement(l,null,r.image720x405&&t.createElement(i,{small:"full",medium:"full",large:"full",hasPadding:!1},t.createElement(p,{src:r.image720x405,placeholder:r.image72x41,visibilitySensorProps:{partialVisibility:!0}},c=>t.createElement(k,{$background:c,role:"img","aria-label":r.imageAltText?r.imageAltText:""}))),t.createElement(i,{small:"full",medium:"full",large:"full"},t.createElement(f,null,t.createElement(b,{className:"article_title"},r.title),t.createElement(y,null,t.createElement(d,{text:r.date.toString(),format:"X"})))))))))),o&&t.createElement(N,null,t.createElement(x,{text:"View all news",primary:!1,url:o,size:"large"}))):t.createElement(t.Fragment,null);try{n.displayName="NewsArticleFeaturedBlock",n.__docgenInfo={description:"Block displaying up to 9 news article tiles, with image, title and date for each",displayName:"NewsArticleFeaturedBlock",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/NewsArticleFeaturedBlock/NewsArticleFeaturedBlock.tsx",methods:[],props:{articles:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/NewsArticleFeaturedBlock/NewsArticleFeaturedBlock.types.ts",name:"NewsArticleFeaturedBlockProps"}],description:"Array of news article data",name:"articles",parent:{fileName:"nnc-design-system/src/library/structure/NewsArticleFeaturedBlock/NewsArticleFeaturedBlock.types.ts",name:"NewsArticleFeaturedBlockProps"},required:!0,tags:{},type:{name:"NewsArticleProps[]"}},withoutTitle:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/NewsArticleFeaturedBlock/NewsArticleFeaturedBlock.types.ts",name:"NewsArticleFeaturedBlockProps"}],description:"Optionally do not display the title",name:"withoutTitle",parent:{fileName:"nnc-design-system/src/library/structure/NewsArticleFeaturedBlock/NewsArticleFeaturedBlock.types.ts",name:"NewsArticleFeaturedBlockProps"},required:!1,tags:{},type:{name:"boolean"}},viewAllLink:{defaultValue:{value:"/"},declarations:[{fileName:"nnc-design-system/src/library/structure/NewsArticleFeaturedBlock/NewsArticleFeaturedBlock.types.ts",name:"NewsArticleFeaturedBlockProps"}],description:"Optionally add a button to view all news",name:"viewAllLink",parent:{fileName:"nnc-design-system/src/library/structure/NewsArticleFeaturedBlock/NewsArticleFeaturedBlock.types.ts",name:"NewsArticleFeaturedBlockProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{n as N};
