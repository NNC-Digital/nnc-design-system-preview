import{b as a,R as i}from"./iframe-CFqLI1FY.js";const r=a.h1`
    color: ${e=>e.theme.theme_vars.colours.black};
    margin-left: 0;
    font-weight: 700;
    font-family: ${e=>e.theme.theme_vars.fontstack};
    margin-bottom: 20px;

    font-size: 32px;
    font-size: 2rem;
    line-height: 1.1;

    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}){
        font-size: 44px;
        font-size: 2.6rem;
        max-width: 960px;
        margin-bottom: 30px;
    }
`,m=a.h2`
    color: ${e=>e.theme.theme_vars.colours.black};
    font-weight: 700;
    line-height: 1;
    font-family: ${e=>e.theme.theme_vars.fontstack};
    margin-top: 25px;
    margin-bottom: 15px;

    font-size: 24px;
    font-size: 1.5rem;
    line-height: 1.25;

    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}){
        font-size: 36px;
        font-size: 1.75rem;
        max-width: 960px;
    }
`,o=a.h3`
    color: ${e=>e.theme.theme_vars.colours.black};
    font-weight: 600;
    line-height: 1;
    font-family: ${e=>e.theme.theme_vars.fontstack};
    margin-top: 25px;
    margin-bottom: 15px;

    font-size: 24px;
    font-size: 1.3rem;
    line-height: 1.25;

    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}){
        font-size: 36px;
        font-size: 1.5rem;
        max-width: 960px;
    }
`,h=a.h4`
    color: ${e=>e.theme.theme_vars.colours.black};
    line-height: 1;
    font-family: ${e=>e.theme.theme_vars.fontstack};
    margin-top: 25px;
    margin-bottom: 15px;

    font-weight: 600;
    line-height: 1;
    font-family: ${e=>e.theme.theme_vars.fontstack};
`,s=({level:e=2,text:t,...n})=>e===1?i.createElement(r,{...n},t):e===2?i.createElement(m,{...n},t):e===3?i.createElement(o,{...n},t):e===4?i.createElement(h,{...n},t):null;try{s.displayName="Heading",s.__docgenInfo={description:"A heading of different levels",displayName:"Heading",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/Heading/Heading.tsx",methods:[],props:{level:{defaultValue:{value:"2"},declarations:[{fileName:"nnc-design-system/src/library/components/Heading/Heading.types.ts",name:"HeadingProps"}],description:"What level of heading is this?",name:"level",parent:{fileName:"nnc-design-system/src/library/components/Heading/Heading.types.ts",name:"HeadingProps"},required:!1,tags:{},type:{name:"number"}},text:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Heading/Heading.types.ts",name:"HeadingProps"}],description:"WThe text of the title",name:"text",parent:{fileName:"nnc-design-system/src/library/components/Heading/Heading.types.ts",name:"HeadingProps"},required:!0,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{s as H};
