import{b as o,r as c,R as t}from"./iframe-CFqLI1FY.js";import{C as m}from"./Column-CHlXdgxr.js";import{R as y}from"./Row-Cz-kTwmN.js";const k=o.div`
  display: block;
  ${e=>e.theme.fontStyles}
`,v=o.div`
  margin-bottom: 15px;
  border-bottom: 1px solid ${e=>e.theme.theme_vars.colours.grey};
`,A=o.div`
  text-transform: uppercase;
  ${e=>e.theme.theme_vars.h1}
`,w=o.a`
  padding: 0.5em 0px;
  width: 100%;
  display: inline-block;
  cursor: pointer;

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
`,D=o.a`
  display: inline-block;
  position: relative;
  margin-top: 15px;
  margin-bottom: 15px;
  padding-left: 14px;
  cursor: pointer;

  ${e=>e.theme.fontStyles}

  &:hover {
    ${e=>e.theme.linkStylesHover}
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus}
  }
  &:active {
    ${e=>e.theme.linkStylesActive}
  }

  &:before {
    content: '';
    display: block;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 3px;
    width: 7px;
    height: 7px;
    margin: auto 0;
    -webkit-transform: rotate(225deg);
    -ms-transform: rotate(225deg);
    transform: rotate(225deg);
    border: solid;
    border-width: 1px 1px 0 0;
    border-color: #505a5f;
  }

  &:focus:before {
    border-color: #0b0c0c;
  }

  &:after {
    content: '';
    position: absolute;
    top: -14px;
    right: 0;
    bottom: -14px;
    left: 0;
  }
`,T=o.p`
  ${e=>e.theme.fontStyles}
  color: ${e=>e.theme.theme_vars.colours.negative};
  font-weight: bold;
  margin-bottom: 5px;
  font-size: 14px;
  font-size: 0.8rem;
  line-height: 1.1;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    font-size: 18px;
    font-size: 1rem;
    line-height: 1.25;
  }
`,b=({financialYear:e,parishes:u})=>{const[f,g]=c.useState([]),[i,p]=c.useState(null),h=c.useRef(null);c.useEffect(()=>{g(C(u))},[]);const x=r=>{p(r),h.current.scrollIntoView()},d=r=>r.endsWith("NCP")?r.slice(0,-4):r.endsWith("CP")?r.slice(0,-3):r,C=r=>{const a=r.reduce((l,n)=>{let s=n.parish[0];return l[s]?l[s].children.push({title:d(n.parish),values:n.bands}):l[s]={group:s,children:[{title:d(n.parish),values:n.bands}]},l},{});return Object.keys(a).map((l,n)=>a[l])},E=f.sort(function(r,a){return r.group.toLowerCase()<a.group.toLowerCase()?-1:r.group.toLowerCase()>a.group.toLowerCase()?1:0}).map(r=>(r.children.sort(function(a,l){return a.title.toLowerCase()<l.title.toLowerCase()?-1:a.title.toLowerCase()>l.title.toLowerCase()?1:0}),r));return t.createElement(k,{"data-testid":"AlphabeticalDirectory",ref:h},t.createElement(t.Fragment,null,u.length===0&&t.createElement(T,null,"There was an issue fetching the parish data. Please try again later."),i===null?t.createElement(t.Fragment,null,E.map((r,a)=>t.createElement(v,{key:a},t.createElement(y,null,t.createElement(m,{small:"full",medium:"one-quarter",large:"one-quarter"},t.createElement(A,null,r.group)),t.createElement(m,{small:"full",medium:"three-quarters",large:"three-quarters"},t.createElement(y,null,r.children.map((l,n)=>t.createElement(m,{small:"one-half",medium:"one-half",large:"one-half",key:n},t.createElement(w,{onClick:()=>x(l)},l.title))))))))):t.createElement(t.Fragment,null,t.createElement(D,{onClick:()=>p(null)},"Back"),t.createElement("div",{className:"table-container"},t.createElement("table",null,t.createElement("caption",null,`Council tax charges for ${i.title} in ${e}`),t.createElement("thead",null,t.createElement("tr",null,t.createElement("th",{scope:"col"},"Bands"))),t.createElement("tbody",null,Object.keys(i.values).filter(r=>r!=="__typename").map((r,a)=>t.createElement("tr",{key:a},t.createElement("th",{scope:"row"},r.toUpperCase()),t.createElement("td",null,Number(i.values[r]).toLocaleString("en-GB",{style:"currency",currency:"GBP"}))))))))))};try{b.displayName="CouncilTaxAlphabeticalDirectory",b.__docgenInfo={description:"An list of parishes, sorted alphabetically, containing parish council tax bands",displayName:"CouncilTaxAlphabeticalDirectory",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/slices/CouncilTaxAlphabeticalDirectory/CouncilTaxAlphabeticalDirectory.tsx",methods:[],props:{financialYear:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/CouncilTaxAlphabeticalDirectory/CouncilTaxAlphabeticalDirectory.types.ts",name:"CouncilTaxAlphabeticalDirectoryProps"}],description:"",name:"financialYear",parent:{fileName:"nnc-design-system/src/library/slices/CouncilTaxAlphabeticalDirectory/CouncilTaxAlphabeticalDirectory.types.ts",name:"CouncilTaxAlphabeticalDirectoryProps"},required:!0,tags:{},type:{name:"string"}},parishes:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/CouncilTaxAlphabeticalDirectory/CouncilTaxAlphabeticalDirectory.types.ts",name:"CouncilTaxAlphabeticalDirectoryProps"}],description:"",name:"parishes",parent:{fileName:"nnc-design-system/src/library/slices/CouncilTaxAlphabeticalDirectory/CouncilTaxAlphabeticalDirectory.types.ts",name:"CouncilTaxAlphabeticalDirectoryProps"},required:!0,tags:{},type:{name:"BandingAPIResponse[]"}}},tags:{}}}catch{}export{b as C};
