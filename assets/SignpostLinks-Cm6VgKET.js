import{b as s,r as l,i as m,R as t}from"./iframe-CFqLI1FY.js";import{S as c,a as p}from"./SignpostLinksList-CeiqZsuJ.js";import{P as g}from"./PostCodeSearch-DizlXWYd.js";import{B as u}from"./Button-ClbXDnhY.js";import{L as d}from"./LinkIcon-qy1k0PoE.js";const h=s.div`
    ${e=>e.theme.fontStyles}
    max-width: 500px;
    border-radius: ${e=>e.theme.theme_vars.border_radius};
    padding: 20px;
    background-color: ${e=>e.theme.theme_vars.colours.grey_light};


    p:first-of-type {
        margin-top: 0;
        margin-bottom: 15px;
    }
    p:last-of-type {
        margin-bottom: 0 !important;
    }

    width: 100%;
    margin-left: -15px;
    padding: 15px;

    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}){
        margin-left: 0;
        padding: 20px;
        max-width: calc(100% - 40px);
    }
`,f=s.p`

`,k=s.p`
    margin-top: 25px;
    margin-bottom: 0;
`,y=s.div`
    svg {
        fill: ${e=>e.theme.theme_vars.colours.white};
        margin-right: 5px;
        vertical-align: bottom;
    }
    &:focus-within {
        svg {
            fill: ${e=>e.theme.theme_vars.colours.black};
        }
    }
`,a=({signpostLinksArray:e,TopLineText:o="Select your local area for more information:",otherCouncilLink:i})=>{const n=l.useContext(m),r=i||n.theme_vars.other_council_link;return t.createElement(t.Fragment,null,e.length>1?t.createElement(h,null,t.createElement(f,null,o),t.createElement(c,{signpostLinksArray:e}),t.createElement(g,{otherCouncilLink:r,signPostLinks:e}),(i||n.theme_vars.other_council_link)&&t.createElement(k,null,"If your area isn't listed, you may be a resident of ",t.createElement(p,{href:r,title:n.theme_vars.other_council_name+" (this link will take you to an external website)"},n.theme_vars.other_council_name),".")):t.createElement(y,null,t.createElement(u,{url:e[0].url,title:e[0].areaName+" (this link will take you to an external website)"},t.createElement(d,null),e[0].cta_text?e[0].cta_text:e[0].areaName)))};try{a.displayName="SignpostLinks",a.__docgenInfo={description:"",displayName:"SignpostLinks",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/SignpostLinks/SignpostLinks.tsx",methods:[],props:{TopLineText:{defaultValue:{value:"Select your local area for more information:"},declarations:[{fileName:"nnc-design-system/src/library/structure/SignpostLinks/SignpostLinks.types.ts",name:"SignpostLinksProps"}],description:"Optional override for the top line of text",name:"TopLineText",parent:{fileName:"nnc-design-system/src/library/structure/SignpostLinks/SignpostLinks.types.ts",name:"SignpostLinksProps"},required:!1,tags:{},type:{name:"string"}},signpostLinksArray:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/SignpostLinks/SignpostLinks.types.ts",name:"SignpostLinksProps"}],description:"An array of the SignpostLinks",name:"signpostLinksArray",parent:{fileName:"nnc-design-system/src/library/structure/SignpostLinks/SignpostLinks.types.ts",name:"SignpostLinksProps"},required:!0,tags:{},type:{name:"SignpostLinkProp[]"}},otherCouncilLink:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/SignpostLinks/SignpostLinks.types.ts",name:"SignpostLinksProps"}],description:"Optional, but recommended - a link to send the user to the other council's (West or North) specific service page, defaults to the homepage",name:"otherCouncilLink",parent:{fileName:"nnc-design-system/src/library/structure/SignpostLinks/SignpostLinks.types.ts",name:"SignpostLinksProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{a as S};
