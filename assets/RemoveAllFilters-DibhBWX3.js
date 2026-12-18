import{b as n,r as t,R as i}from"./iframe-CFqLI1FY.js";import{g as c,r as p}from"./url-helpers-CbDA5LzD.js";import{N as r}from"./NewsArticleFilterAccordionText-CnKYmjT5.js";const v=n.a`
    ${e=>e.theme.linkStyles}
    color: ${e=>e.theme.theme_vars.colours.negative} !important;
    font-weight: normal;

    &:hover {
      ${e=>e.theme.linkStylesHover}
      color: ${e=>e.theme.theme_vars.colours.negative} !important;
    }
    &:focus {
      ${e=>e.theme.linkStylesFocus}
      color: ${e=>e.theme.theme_vars.colours.black} !important;
    }
    &:active {
      ${e=>e.theme.linkStylesActive}
      color: ${e=>e.theme.theme_vars.colours.black} !important;
    }
`,s=({count:e})=>{const[l,o]=t.useState([]);t.useEffect(()=>{o(c(r.search.queryParamKey))},[]);const a=m=>{m.preventDefault(),p([...r.removeFiltersList,"page"])};return i.createElement(v,{"data-testid":"RemoveAllFilters",href:"#",onClick:a},"Clear ",l.length>0&&"search term and ","filters",e>0&&` (${e})`)};try{s.displayName="RemoveAllFilters",s.__docgenInfo={description:"",displayName:"RemoveAllFilters",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/RemoveAllFilters/RemoveAllFilters.tsx",methods:[],props:{count:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/RemoveAllFilters/RemoveAllFilters.types.ts",name:"RemoveAllFiltersProps"}],description:"",name:"count",parent:{fileName:"nnc-design-system/src/library/components/RemoveAllFilters/RemoveAllFilters.types.ts",name:"RemoveAllFiltersProps"},required:!0,tags:{},type:{name:"number"}}},tags:{}}}catch{}export{s as R};
