import{b as i,R as a}from"./iframe-CFqLI1FY.js";import{h as N}from"./url-helpers-CbDA5LzD.js";const w=i.div`
  ${e=>e.theme.fontStyles};
  display: block;
  border-top: 1px solid ${e=>e.theme.theme_vars.colours.grey};
  padding-top: ${e=>e.theme.theme_vars.spacingSizes.small};
`,c=`
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 8px 15px;
`,x=i.button`
  ${c}
  ${e=>e.theme.fontStyles}
  ${e=>e.theme.linkStyles}

  &:hover {
    ${e=>e.theme.linkStylesHover}
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus}
  }
  &:active {
    ${e=>e.theme.linkStylesActive}
  }
`,C=i.button`
  ${c}
  ${e=>e.theme.fontStyles}
  ${e=>e.theme.linkStyles}

  &:hover {
    ${e=>e.theme.linkStylesHover}
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus}
  }
  &:active {
    ${e=>e.theme.linkStylesActive}
  }
`,_=i.ul`
  margin: 0 !important;
  padding: 0;
  display: inline-block;
  list-style: none;
`,E=i.li`
  display: inline-block;
  padding-left: 0 !important;

  &:before {
    display: none;
  }
`,V=i.button`
  ${c}
  padding: 8px 12px;
  ${e=>e.theme.fontStyles}
  ${e=>e.theme.linkStyles}

  &:hover {
    ${e=>e.theme.linkStylesHover}
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus}
  }
  &:active {
    ${e=>e.theme.linkStylesActive}
  }

  text-decoration: ${e=>e.$isCurrent?"none":"underline"};
  font-weight: ${e=>e.$isCurrent?"normal":"700"};
`,q=i.span``,A=i.span`
  position: absolute !important;
  width: 1px !important;
  height: 1px !important;
  margin: 0 !important;
  padding: 0 !important;
  overflow: hidden !important;
  clip: rect(0 0 0 0) !important;
  clip-path: inset(50%) !important;
  border: 0 !important;
  white-space: nowrap !important;
`,P=({currentPage:e,totalResults:b,resultsPerPage:l,postTo:v="search",buttonClickOverride:g})=>{const $=(t,p)=>{var u=t,y=p,h=2,k=u-h,S=u+h+1,f=[],r=[],s;for(let n=1;n<=y;n++)(n==1||n==y||n>=k&&n<S)&&f.push(n);for(let n of f)s&&(n-s===2?r.push(s+1):n-s!==1&&r.push("...")),r.push(n),s=n;return r};l===void 0&&(l=10);const o=Math.ceil(b/l);e<1?e=1:e>o&&(e=o);const d=$(e,o),m=t=>{g?g(t):N(v,[{key:"page",value:t}])};return d.length>1?a.createElement(w,{"data-testid":"Pagination",role:"navigation","aria-label":"Pagination"},e>1&&a.createElement(x,{onClick:()=>m(e-1),title:"Go back a page"},"Previous"),a.createElement(_,null,d.map((t,p)=>a.createElement(E,{key:p},t==="..."&&a.createElement(q,null,"..."),t!=="..."&&a.createElement(V,{onClick:()=>m(t),$isCurrent:e===t,title:e===t?"This is the current page":"Go to page "+t},a.createElement(A,null,"Page "),t)))),e<o&&a.createElement(C,{onClick:()=>m(e+1),title:"Go forward a page"},"Next")):null};try{P.displayName="Pagination",P.__docgenInfo={description:"",displayName:"Pagination",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/Pagination/Pagination.tsx",methods:[],props:{currentPage:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Pagination/Pagination.types.ts",name:"PaginationProps"}],description:"What page are we on?",name:"currentPage",parent:{fileName:"nnc-design-system/src/library/components/Pagination/Pagination.types.ts",name:"PaginationProps"},required:!0,tags:{},type:{name:"number"}},resultsPerPage:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Pagination/Pagination.types.ts",name:"PaginationProps"}],description:"How many results are we showing per page, defaults to 10",name:"resultsPerPage",parent:{fileName:"nnc-design-system/src/library/components/Pagination/Pagination.types.ts",name:"PaginationProps"},required:!1,tags:{},type:{name:"number"}},totalResults:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Pagination/Pagination.types.ts",name:"PaginationProps"}],description:"What is the total number of results",name:"totalResults",parent:{fileName:"nnc-design-system/src/library/components/Pagination/Pagination.types.ts",name:"PaginationProps"},required:!0,tags:{},type:{name:"number"}},postTo:{defaultValue:{value:"search"},declarations:[{fileName:"nnc-design-system/src/library/components/Pagination/Pagination.types.ts",name:"PaginationProps"}],description:"Which end point are we going to - defaults to search",name:"postTo",parent:{fileName:"nnc-design-system/src/library/components/Pagination/Pagination.types.ts",name:"PaginationProps"},required:!1,tags:{},type:{name:"string"}},buttonClickOverride:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Pagination/Pagination.types.ts",name:"PaginationProps"}],description:"An optional pagination override function",name:"buttonClickOverride",parent:{fileName:"nnc-design-system/src/library/components/Pagination/Pagination.types.ts",name:"PaginationProps"},required:!1,tags:{},type:{name:"Dispatch<SetStateAction<number>>"}}},tags:{}}}catch{}export{P};
