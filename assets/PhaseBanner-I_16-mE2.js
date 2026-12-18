import{b as a,r as n,i as s,R as t}from"./iframe-CFqLI1FY.js";import{M as i}from"./MaxWidthContainer-KuaOS0m-.js";const o=a.div`
    background: ${e=>e.$isHome?e.theme.theme_vars.theme_name==="Memorial theme North"||e.theme.theme_vars.theme_name==="Memorial theme West"?e.theme.theme_vars.colours.grey_dark:e.theme.theme_vars.colours.action:"transparent"};
`,m=a(i)`
    padding-top:  ${e=>e.$isHome?"5px":"10px"};
    padding-bottom: ${e=>e.$isHome?"5px":"10px"};
    border-bottom: ${e=>e.$isHome?"none":"1px solid "+e.theme.theme_vars.colours.grey+"80"};
    display: flex;
    -webkit-flex-direction: row;
    -moz-flex-direction: row;
    -ms-flex-direction: row;
    flex-direction: row;
    align-items: flex-start;
    margin: ${e=>e.$isHome?"":"0 auto !important"};
    color: ${e=>e.$isHome?e.theme.theme_vars.colours.white:e.theme.theme_vars.colours.black};
`,d=a.span`
    vertical-align: middle;
    padding: 5px;

    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}){

    }
`,l=a.div`
    padding: 5px 0;

    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}){
        padding: 0;
    }
`,c=a.div`
    font-weight: bold;
    padding: 2px 7px;
    margin-right: 5px;
    background: ${e=>e.$isHome?e.theme.theme_vars.colours.white:e.theme.theme_vars.colours.action+"1A"};
    float: left;
    vertical-align: middle;
    color: ${e=>e.theme.theme_vars.colours.black};
    border-radius: 4px;

    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}){
        display: inline-block;
        float: none;
        margin-right: 10px;
        vertical-align: sub;
    }
`,r=({isHome:e=!1})=>(n.useContext(s),t.createElement(o,{$isHome:e},t.createElement(m,{noPadding:!0,noBackground:!0,$isHome:e},t.createElement(l,null,t.createElement(c,{$isHome:e},"New website")),t.createElement(d,null,"This site is new and we are improving it every day."))));try{r.displayName="PhaseBanner",r.__docgenInfo={description:"",displayName:"PhaseBanner",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/PhaseBanner/PhaseBanner.tsx",methods:[],props:{isHome:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/PhaseBanner/PhaseBanner.types.ts",name:"PhaseBannerProps"}],description:"",name:"isHome",parent:{fileName:"nnc-design-system/src/library/structure/PhaseBanner/PhaseBanner.types.ts",name:"PhaseBannerProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{r as P};
