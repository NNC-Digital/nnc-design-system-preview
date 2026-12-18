import{b as r,R as t}from"./iframe-CFqLI1FY.js";import{L as l}from"./LazyImage-DILuNXlC.js";const c=r.div`
    position: relative;
    margin-bottom: 25px;

    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}){
        max-width: 800px;
    }
`,o=r.img`
    width: 100%;
    height: auto;

    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}){
        max-width: 800px;
    }
`,g=r.small`
    text-align: center;
    color: ${e=>e.theme.theme_vars.colours.gray_dark};
    font-size: 14px;
    font-size: 0.8rem;
    line-height: 1.3;
    margin: 0 auto;
    display: block;
    &:hover {
        cursor: default;
    }

    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}){
        font-size: 16px;
        font-size: 1rem;
        max-width: 800px;
        line-height: 1.4;
    }
`,i=({image1440x810:e,image144x81:n,imageAltText:a,imageCaption:s})=>t.createElement(c,null,t.createElement(l,{src:e,placeholder:n,visibilitySensorProps:{partialVisibility:!0}},m=>t.createElement(t.Fragment,null,t.createElement(o,{src:m,alt:a||""}),s&&t.createElement(g,{itemProp:"copyrightHolder"},s))));try{i.displayName="NewsArticleImage",i.__docgenInfo={description:"An image for a news article",displayName:"NewsArticleImage",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/NewsArticleImage/NewsArticleImage.tsx",methods:[],props:{image1440x810:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/NewsArticleImage/NewsArticleImage.types.ts",name:"NewsArticleImageProps"}],description:"The url of the image",name:"image1440x810",parent:{fileName:"nnc-design-system/src/library/structure/NewsArticleImage/NewsArticleImage.types.ts",name:"NewsArticleImageProps"},required:!0,tags:{},type:{name:"string"}},image144x81:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/NewsArticleImage/NewsArticleImage.types.ts",name:"NewsArticleImageProps"}],description:"The url of the image in 10x smaller for lazy loading",name:"image144x81",parent:{fileName:"nnc-design-system/src/library/structure/NewsArticleImage/NewsArticleImage.types.ts",name:"NewsArticleImageProps"},required:!0,tags:{},type:{name:"string"}},imageAltText:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/NewsArticleImage/NewsArticleImage.types.ts",name:"NewsArticleImageProps"}],description:"Optional alt text for the image - this should only be included if the image contains content that is important to users and not purely decorative",name:"imageAltText",parent:{fileName:"nnc-design-system/src/library/structure/NewsArticleImage/NewsArticleImage.types.ts",name:"NewsArticleImageProps"},required:!1,tags:{},type:{name:"string"}},imageCaption:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/NewsArticleImage/NewsArticleImage.types.ts",name:"NewsArticleImageProps"}],description:"An optional caption to be presented underneath the image",name:"imageCaption",parent:{fileName:"nnc-design-system/src/library/structure/NewsArticleImage/NewsArticleImage.types.ts",name:"NewsArticleImageProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{i as N};
