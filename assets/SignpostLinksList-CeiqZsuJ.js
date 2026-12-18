import{b as n,R as s}from"./iframe-CFqLI1FY.js";import{L as a}from"./LinkIcon-qy1k0PoE.js";const r=n.ul`

    ${t=>t.theme.fontStyles}
    margin: 0 !important;
    padding-left: 10px;
    margin-bottom: 20px !important;
    list-style-type: none;

    li:last-of-type {
        margin-bottom: 0;
    }
`,l=n.li`
    margin-bottom: 10px;
    padding-left: 0 !important;

    &:before {
        content: none !important;
    }
`,p=n.a`
    ${t=>t.theme.linkStyles}

    svg {
        fill: ${t=>t.theme.theme_vars.colours.action};
    }

    &:hover{
        ${t=>t.theme.linkStylesHover}
        svg {
            fill: ${t=>t.theme.theme_vars.colours.action_darl};
        }
    }
    &:focus{
        ${t=>t.theme.linkStylesFocus}
        svg {
            fill: ${t=>t.theme.theme_vars.colours.black};
        }
    }
    &:active{
        ${t=>t.theme.linkStylesActive}
    }
`,m=n.div`
    display: inline-block;
    margin-right: 10px;
    svg {
        vertical-align: middle;
    }
`,i=({signpostLinksArray:t})=>s.createElement(r,null,t.map((e,o)=>s.createElement(l,{key:o},s.createElement(p,{href:e.url,title:e.areaName+" (this link will take you to an external website)"},s.createElement(m,null,s.createElement(a,null)),e.cta_text?e.cta_text:e.areaName))));try{i.displayName="SignpostLinksList",i.__docgenInfo={description:"",displayName:"SignpostLinksList",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/SignpostLinksList/SignpostLinksList.tsx",methods:[],props:{signpostLinksArray:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/SignpostLinksList/SignpostLinksList.types.ts",name:"SignpostLinksListProps"}],description:"An array of the SignpostLinks",name:"signpostLinksArray",parent:{fileName:"nnc-design-system/src/library/components/SignpostLinksList/SignpostLinksList.types.ts",name:"SignpostLinksListProps"},required:!0,tags:{},type:{name:"SignpostLinkProp[]"}}},tags:{}}}catch{}export{i as S,p as a};
