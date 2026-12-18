import{r,R as t,b as o,i as I,u as H}from"./iframe-CFqLI1FY.js";import{a as U}from"./index-mTMjVKRY.js";import{H as b}from"./HintText-CfNWntil.js";import{F as W}from"./FormWithLine-DipJou0h.js";import{I as v}from"./Input-Bp2OeEP5.js";import{F as B}from"./FormButton-B6e2P04v.js";import{L as D}from"./LoadingSpinner-Dl5U4FrZ.js";import{g as G}from"./api-helpers-BjdAoqM8.js";const N=r.createContext({}),c={addresses:[],postcode:"",records_in_payload:null,requested_page:null,total_pages:null,total_records:null,sovereigns:[],unitaries:[]},_=({children:e})=>{const[l,h]=r.useState(""),[f,g]=r.useState(c),a={postcodeValue:{postcode:l,setPostcode:h},resultsValue:{results:f,setResults:g}};return t.createElement(N.Provider,{value:a},e)},O=()=>r.useContext(N);try{_.displayName="PostCodeAddressProvider",_.__docgenInfo={description:"",displayName:"PostCodeAddressProvider",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/contexts/PostCodeAddressProvider/PostCodeAddressProvider.tsx",methods:[],props:{children:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/contexts/PostCodeAddressProvider/PostCodeAddressProvider.types.ts",name:"PostCodeAddressProviderProps"}],description:"What is this?",name:"children",parent:{fileName:"nnc-design-system/src/library/contexts/PostCodeAddressProvider/PostCodeAddressProvider.types.ts",name:"PostCodeAddressProviderProps"},required:!0,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}const Y=o.div`
  strong {
    font-weight: bold;
  }

  p {
    margin-bottom: 15px;
  }
`;o.div`
  display: inline-block;
  margin-right: 15px;
  padding-left: 3px;
`;o.button`
  background: transparent;
  border: 0;
  ${e=>e.theme.linkStyles}
  font-weight: 400;
  padding-left: 0;
  color: ${e=>e.theme.theme_vars.colours.black};
  text-align: left;

  font-size: 16px;
  font-size: 1rem;
  line-height: 1.25;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    font-size: 19px;
    font-size: 1.1875rem;
    line-height: 1.45;
  }

  &:hover {
    ${e=>e.theme.linkStylesHover}
    cursor: pointer;
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus}
  }
  &:active {
    ${e=>e.theme.linkStylesActive}
  }
`;o.div`
  margin-top: 10px;

  input {
    margin-top: 15px;
    margin-bottom: 15px;
  }
`;const E=o.label`
  margin-bottom: 5px;
  display: block;
`;o.div`
  margin-top: 15px;

  display: flex;
  -webkit-flex-direction: row;
  -moz-flex-direction: row;
  -ms-flex-direction: row;
  flex-direction: row;
  align-items: flex-start;

  .result {
    padding-left: 15px;
    padding-top: 10px;
    padding-bottom: 12px;
    max-width: calc(100% - 30px);
  }
`;o.div`
  background: ${e=>e.theme.theme_vars.colours.grey_dark};
  width: 5px;
  border-radius: 2px;
`;o.button`
  background: transparent;
  border: 0;
  margin-top: 15px;
  margin-left: -6px;
  ${e=>e.theme.linkStyles}
  &:hover {
    ${e=>e.theme.linkStylesHover}
    cursor: pointer;
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus}
  }
  &:active {
    ${e=>e.theme.linkStylesActive}
  }

  font-size: 16px;
  font-size: 1rem;
  line-height: 1.25;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    font-size: 19px;
    font-size: 1.1875rem;
    line-height: 1.45;
  }
`;const j=o.div`
  padding-left: 30px;
`,J=o.div`
  display: ${e=>e.$isLoading?"none":"block"};
`,k=({title:e="Enter your postcode to find your area",formError:l=!1,otherCouncilLink:h,signPostLinks:f,isUnitary:g=!1})=>{const a=r.useContext(I),L=H(),{postcodeValue:{postcode:K,setPostcode:$},resultsValue:{results:y,setResults:n}}=O(),[P,m]=r.useState(!1),[p,C]=r.useState(l),[w,S]=r.useState(""),[F,x]=r.useState(""),[M,T]=r.useState(""),[A,V]=r.useState(!1),z=s=>{s.preventDefault(),T(s.target.postcode.value),s.target.postcode.value===""?u(!0,"You need to enter a postcode"):(n(c),$(s.target.postcode.value),m(!0),q(s.target.postcode.value,s.target?.address_search?s.target.address_search.value:""))},q=async(s,d)=>{S(null),x(null),C(!1);const R=d!=""?`?address=${d}`:"";U({method:"GET",url:`${G(L)}${s.replace(/ /g,"")}${R}`}).then(i=>{m(!1),i.data?.total_records>0?(i.data.total_pages>1&&V(!0),n(i.data)):(u(!0),n(c))}).catch(i=>{m(!1),u(!0),n(c)})},u=(s,d="There is an issue with the postcode you entered, it may not be in Northamptonshire, or if your property is new there may be a 6 week delay for new post codes.")=>{A?x("No matching addresses found. Please try another search term."):S(d),C(s)};return t.createElement(Y,{"data-testid":"PostCodeAddressSearch"},t.createElement(W,{onSubmit:s=>{z(s)},isError:p,lineColour:a.theme_vars.colours.grey_dark},P&&t.createElement(j,null,t.createElement(D,null),t.createElement("p",null,"Loading...")),t.createElement(J,{$isLoading:P},t.createElement(E,{htmlFor:"postcode"},"Enter your postcode",t.createElement(b,{text:a.cardinal_name==="north"?"For example NN16 0AP":"For example NN1 1DE"}),t.createElement(v,{type:"text",placeholder:"Enter a postcode",name:"postcode",errorText:w,isErrored:p})),A&&t.createElement(t.Fragment,null,t.createElement("p",null,t.createElement("strong",null,Number(y.total_records).toLocaleString("en-GB")," ",Number(y.total_records)>1?"addresses":"address"," found.")),t.createElement(E,{htmlFor:"address_search"},"Enter part of your address to filter results",t.createElement(b,{text:"For example, Room 2, Flat 4"}),t.createElement(v,{type:"text",placeholder:"Enter part of address",name:"address_search",errorText:F,isErrored:p}))),t.createElement(B,{type:"submit","aria-label":"Submit",text:"Search"}))))};try{k.displayName="PostCodeAddressSearch",k.__docgenInfo={description:"The functionality for searching for a postcode",displayName:"PostCodeAddressSearch",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/PostCodeAddressSearch/PostCodeAddressSearch.tsx",methods:[],props:{title:{defaultValue:{value:"Enter your postcode to find your area"},declarations:[{fileName:"nnc-design-system/src/library/components/PostCodeAddressSearch/PostCodeAddressSearch.types.ts",name:"PostCodeAddressSearchProps"}],description:"Title of postcode search link",name:"title",parent:{fileName:"nnc-design-system/src/library/components/PostCodeAddressSearch/PostCodeAddressSearch.types.ts",name:"PostCodeAddressSearchProps"},required:!1,tags:{},type:{name:"string"}},formError:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/PostCodeAddressSearch/PostCodeAddressSearch.types.ts",name:"PostCodeAddressSearchProps"}],description:"Is there an error in the form?",name:"formError",parent:{fileName:"nnc-design-system/src/library/components/PostCodeAddressSearch/PostCodeAddressSearch.types.ts",name:"PostCodeAddressSearchProps"},required:!1,tags:{},type:{name:"boolean"}},signPostLinks:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/PostCodeAddressSearch/PostCodeAddressSearch.types.ts",name:"PostCodeAddressSearchProps"}],description:"An array of the SignpostLinks",name:"signPostLinks",parent:{fileName:"nnc-design-system/src/library/components/PostCodeAddressSearch/PostCodeAddressSearch.types.ts",name:"PostCodeAddressSearchProps"},required:!1,tags:{},type:{name:"SignpostLinkProp[]"}},otherCouncilLink:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/PostCodeAddressSearch/PostCodeAddressSearch.types.ts",name:"PostCodeAddressSearchProps"}],description:"Optional, but recommended - a link to send the user to the other council's (West or North) specific service page, defaults to the homepage",name:"otherCouncilLink",parent:{fileName:"nnc-design-system/src/library/components/PostCodeAddressSearch/PostCodeAddressSearch.types.ts",name:"PostCodeAddressSearchProps"},required:!1,tags:{},type:{name:"string"}},isUnitary:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/PostCodeAddressSearch/PostCodeAddressSearch.types.ts",name:"PostCodeAddressSearchProps"}],description:"Optional - changes it to only give back the area you are from",name:"isUnitary",parent:{fileName:"nnc-design-system/src/library/components/PostCodeAddressSearch/PostCodeAddressSearch.types.ts",name:"PostCodeAddressSearchProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{_ as P,k as a,O as u};
