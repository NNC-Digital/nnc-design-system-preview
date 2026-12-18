import{b as l,r as i,R as e}from"./iframe-CFqLI1FY.js";import{S as h}from"./SortBy-I3lplARP.js";import{c as P,g as v,a as V,b as x,d as m,e as E}from"./url-helpers-CbDA5LzD.js";import{R as u}from"./RemovableTag-D0GijW67.js";import{N as s}from"./NewsArticleFilterAccordionText-CnKYmjT5.js";const q=l.div`
${t=>t.theme.fontStyles};
padding-bottom: 20px;
border-bottom: 1px solid ${t=>t.theme.theme_vars.colours.grey};
display: grid;
grid-template-columns: 1fr 1fr;
margin-bottom: 20px;
`,S=l.div`
  display: block;
  align-self: end;
  font-weight: bold;
`,_=l.div`
  display: block;
  text-align: right;
`,k=l.div`
  margin-top: 20px;
  grid-column-start: span 2;
`,y=l.div`
  padding: 5px;
  border-bottom: 1px solid ${t=>t.theme.theme_vars.colours.grey}80;

  &:last-of-type {
    border-bottom: none;
  }
`,p=l.div`
  font-weight: bold;
  vertical-align: middle;
  display: inline-block;
  margin-right: 5px;
  font-size: 80%;
`,g=({totalResults:t,sortBy:N,sortByOptions:w})=>{const[f,b]=i.useState(0),[n,A]=i.useState([]),[c,H]=i.useState([]),[o,L]=i.useState([]);i.useEffect(()=>{b(P([s.search.queryParamKey,s.services.queryParamKey,s.articleType.queryParamKey,s.sortBy.queryParamKey])),L(v(s.search.queryParamKey)),A(V(s.services.queryParamKey)),H(x(s.articleType.queryParamKey))},[]);const d=(r,a)=>{E(r,a)};return e.createElement(q,{"data-testid":"NewsArticleListHeader"},e.createElement(S,null,t," article",(t>1||t===0)&&"s"," ",(n.length>0||c.length>0)&&" found"," ",o.length>0&&' for "'+o+'"'),e.createElement(_,null,e.createElement(h,{selected:N,options:w})),f>0&&e.createElement(k,null,n.length>0&&e.createElement(y,null,e.createElement(p,null,"Related to"),n.map((r,a)=>e.createElement(u,{key:a,clickHandler:()=>d(s.services.queryParamKey,r),index:a,label:m(r),value:r}))),c.length>0&&e.createElement(y,null,e.createElement(p,null,"Article type"),c.map((r,a)=>e.createElement(u,{key:a,clickHandler:()=>d(s.articleType.queryParamKey,r),index:a,preposition:"and",label:m(r),value:r})))))};try{g.displayName="NewsArticleListHeader",g.__docgenInfo={description:"",displayName:"NewsArticleListHeader",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/NewsArticleListHeader/NewsArticleListHeader.tsx",methods:[],props:{totalResults:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/NewsArticleListHeader/NewsArticleListHeader.types.ts",name:"NewsArticleListHeaderProps"}],description:"",name:"totalResults",parent:{fileName:"nnc-design-system/src/library/structure/NewsArticleListHeader/NewsArticleListHeader.types.ts",name:"NewsArticleListHeaderProps"},required:!0,tags:{},type:{name:"number"}},sortBy:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/NewsArticleListHeader/NewsArticleListHeader.types.ts",name:"NewsArticleListHeaderProps"}],description:"",name:"sortBy",parent:{fileName:"nnc-design-system/src/library/structure/NewsArticleListHeader/NewsArticleListHeader.types.ts",name:"NewsArticleListHeaderProps"},required:!0,tags:{},type:{name:"string"}},sortByOptions:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/NewsArticleListHeader/NewsArticleListHeader.types.ts",name:"NewsArticleListHeaderProps"}],description:"",name:"sortByOptions",parent:{fileName:"nnc-design-system/src/library/structure/NewsArticleListHeader/NewsArticleListHeader.types.ts",name:"NewsArticleListHeaderProps"},required:!0,tags:{},type:{name:"SortByValsProps[]"}}},tags:{}}}catch{}export{g as N};
