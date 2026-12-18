import{b as a,r as s,i as O,u as q,R as e}from"./iframe-CFqLI1FY.js";import{a as U}from"./index-mTMjVKRY.js";import{H as V}from"./HintText-CfNWntil.js";import{F as B}from"./FormWithLine-DipJou0h.js";import{I as H}from"./Input-Bp2OeEP5.js";import{F as R}from"./FormButton-B6e2P04v.js";import{C as G}from"./ChevronIcon-Db9VLGHT.js";import{B as W}from"./Button-ClbXDnhY.js";import{D as M}from"./DropDownSelect-C19A1s3o.js";import{L as Y}from"./LoadingSpinner-Dl5U4FrZ.js";import{g as j}from"./api-helpers-BjdAoqM8.js";const J=a.div`
  strong {
    font-weight: bold;
  }

  p {
    margin-bottom: 15px;
  }
`,K=a.span`
  display: inline-block;
  margin-right: 15px;
  padding-left: 3px;
`,Q=a.button`
  background: transparent;
  border: 0;
  ${t=>t.theme.linkStyles}
  font-weight: 400;
  padding-left: 0;
  color: ${t=>t.theme.theme_vars.colours.black};
  text-align: left;

  font-size: 16px;
  font-size: 1rem;
  line-height: 1.25;

  @media screen and (min-width: ${t=>t.theme.theme_vars.breakpoints.m}) {
    font-size: 19px;
    font-size: 1.1875rem;
    line-height: 1.45;
  }

  &:hover {
    ${t=>t.theme.linkStylesHover}
    cursor: pointer;
  }
  &:focus {
    ${t=>t.theme.linkStylesFocus}
  }
  &:active {
    ${t=>t.theme.linkStylesActive}
  }
`,X=a.div`
  margin-top: 10px;

  input {
    margin-top: 15px;
    margin-bottom: 15px;
  }
`,Z=a.label`
  margin-bottom: 5px;
  display: block;
`,ee=a.div`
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
`,te=a.div`
  background: ${t=>t.theme.theme_vars.colours.grey_dark};
  width: 5px;
  border-radius: 2px;
`,v=a.button`
  background: transparent;
  border: 0;
  margin-top: 15px;
  margin-left: -6px;
  ${t=>t.theme.linkStyles}
  &:hover {
    ${t=>t.theme.linkStylesHover}
    cursor: pointer;
  }
  &:focus {
    ${t=>t.theme.linkStylesFocus}
  }
  &:active {
    ${t=>t.theme.linkStylesActive}
  }

  font-size: 16px;
  font-size: 1rem;
  line-height: 1.25;

  @media screen and (min-width: ${t=>t.theme.theme_vars.breakpoints.m}) {
    font-size: 19px;
    font-size: 1.1875rem;
    line-height: 1.45;
  }
`,oe=a.div`
  padding-left: 30px;
`,re=a.div`
  display: ${t=>t.$isLoading?"none":"block"};
`,x=({title:t="Enter your postcode to find your area",formError:k=!1,otherCouncilLink:w,signPostLinks:ne,isUnitary:_=!1})=>{const i=s.useContext(O),N=q(),[d,L]=s.useState(!1),[y,p]=s.useState(!1),[u,$]=s.useState(k),[D,F]=s.useState(""),[c,h]=s.useState(""),[A,S]=s.useState(!1),[C,P]=s.useState([]),E={sovereigns:[],unitaries:[],addresses:[]},[r,f]=s.useState(E),b=()=>{f(E),h(""),P([])},z=o=>{o.preventDefault();const n=o.target.elements.postcode.value;h(n),n===""?m(!0,"You need to enter a postcode"):(p(!0),I(n))},I=async o=>{U({method:"GET",url:`${j(N)}${o.replace(/ /g,"").substring(0,10)}`}).then(n=>{p(!1),n.data.unitaries?.length>0?f(n.data):m(!0)}).catch(n=>{p(!1),m(!0)})},m=(o,n="There is an issue with the postcode you entered, it may not be in Northamptonshire, or if your property is new there may be a 6 week delay for new postcodes.")=>{F(n),$(o)};s.useEffect(()=>{r.unitaries?.length>0&&(u&&m(!1,""),r.unitaries?.length>1&&(S(!0),r.addresses.map(o=>{P(n=>[...n,{title:o.single_line_address.split(",")[0].toLowerCase().replace(/\w\S*/g,l=>l.replace(/^\w/,g=>g.toUpperCase()))+", "+o.single_line_address.split(",")[1].toLowerCase().replace(/\w\S*/g,l=>l.replace(/^\w/,g=>g.toUpperCase())),value:o.uprn,info:[{sovereigns:[{name:o.sovereign}],unitaries:[{name:o.unitary}],addresses:[]}]}])})))},[r]);function T(o){if(o.target.value!==""){const n=C.find(l=>l.value===o.target.value);S(!1),f(n.info[0]),h(c+" ("+n.title+")")}}return e.createElement(J,{"data-testid":"PostCodeSearch"},e.createElement(Q,{onClick:()=>L(!d)},e.createElement(K,null,e.createElement(G,{direction:d?"down":"right",colourFill:i.theme_vars.colours.black})),t),d&&e.createElement(X,null,r.unitaries.length===0?e.createElement(B,{onSubmit:o=>{z(o)},isError:u,lineColour:i.theme_vars.colours.grey_dark},y&&e.createElement(oe,null,e.createElement(Y,null),e.createElement("p",null,"Loading...")),e.createElement(re,{$isLoading:y},e.createElement(Z,{htmlFor:"postcode"},"Enter your postcode",e.createElement(V,{text:i.cardinal_name==="north"?"For example NN16 0AP":"For example NN1 1DE"}),e.createElement(H,{type:"text",placeholder:"Enter a postcode",name:"postcode",errorText:D,isErrored:u,maxLength:10})),e.createElement(R,{type:"submit","aria-label":"Submit",text:"Find"}))):e.createElement(ee,null,e.createElement(te,null),A?e.createElement("div",{className:"result"},e.createElement("p",null,"This postcode ",e.createElement("strong",null,c)," includes addresses that are in multiple areas, please select your address so that we can tell you which area you are in."),e.createElement(M,{onChange:T,id:"address",label:"Select your address",options:[{title:"Select an address to continue",value:""},...C],"data-testid":"AddressDropdown"})):_?e.createElement("div",{className:"result"},e.createElement("p",null,"This postcode ",e.createElement("strong",null,c)," is in"," ",e.createElement("strong",null,r.unitaries[0].name),", in the"," ",e.createElement("strong",null,r.sovereigns[0].name)," area."),i.theme_vars.cardinal_name!==r.unitaries[0].name.toLowerCase()?e.createElement("p",null,"In order to find the right information for you, please visit the"," ",e.createElement("a",{href:i.theme_vars.other_council_link,title:"Go to the other council"},r.unitaries[0].name," website.")):e.createElement("p",null,"You are on the ",e.createElement("strong",null,"correct website for this postcode"),"."),e.createElement(v,{onClick:()=>b()},"Check another postcode")):e.createElement("div",{className:"result"},e.createElement("p",null,"This postcode ",e.createElement("strong",null,c)," is in"," ",e.createElement("strong",null,r.unitaries[0].name," Northamptonshire"),", in the"," ",e.createElement("strong",null,r.sovereigns[0].name)," area."),i.theme_vars.cardinal_name!==r.unitaries[0].name.split(" ")[0].toLowerCase()&&e.createElement(e.Fragment,null,e.createElement("p",null,"In order to find the right information for you, please visit the"," ",r.unitaries[0].name," Northamptonshire website and find your local area (",r.sovereigns[0].name,") for this service."),e.createElement(W,{size:"large",colourOverride:i.theme_vars.other_council_action,text:"Go to "+r.unitaries[0].name+" Northamptonshire's website",url:w,isExternal:!0}),e.createElement("br",null)),e.createElement(v,{onClick:()=>b()},"Check another postcode")))))};try{x.displayName="PostCodeSearch",x.__docgenInfo={description:"The functionality for searching for a postcode",displayName:"PostCodeSearch",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/PostCodeSearch/PostCodeSearch.tsx",methods:[],props:{title:{defaultValue:{value:"Enter your postcode to find your area"},declarations:[{fileName:"nnc-design-system/src/library/components/PostCodeSearch/PostCodeSearch.types.ts",name:"PostCodeSearchProps"}],description:"Title of postcode search link",name:"title",parent:{fileName:"nnc-design-system/src/library/components/PostCodeSearch/PostCodeSearch.types.ts",name:"PostCodeSearchProps"},required:!1,tags:{},type:{name:"string"}},formError:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/PostCodeSearch/PostCodeSearch.types.ts",name:"PostCodeSearchProps"}],description:"Is there an error in the form?",name:"formError",parent:{fileName:"nnc-design-system/src/library/components/PostCodeSearch/PostCodeSearch.types.ts",name:"PostCodeSearchProps"},required:!1,tags:{},type:{name:"boolean"}},signPostLinks:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/PostCodeSearch/PostCodeSearch.types.ts",name:"PostCodeSearchProps"}],description:"An array of the SignpostLinks",name:"signPostLinks",parent:{fileName:"nnc-design-system/src/library/components/PostCodeSearch/PostCodeSearch.types.ts",name:"PostCodeSearchProps"},required:!1,tags:{},type:{name:"SignpostLinkProp[]"}},otherCouncilLink:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/PostCodeSearch/PostCodeSearch.types.ts",name:"PostCodeSearchProps"}],description:"Optional, but recommended - a link to send the user to the other council's (West or North) specific service page, defaults to the homepage",name:"otherCouncilLink",parent:{fileName:"nnc-design-system/src/library/components/PostCodeSearch/PostCodeSearch.types.ts",name:"PostCodeSearchProps"},required:!1,tags:{},type:{name:"string"}},isUnitary:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/PostCodeSearch/PostCodeSearch.types.ts",name:"PostCodeSearchProps"}],description:"Optional - changes it to only give back the area you are from",name:"isUnitary",parent:{fileName:"nnc-design-system/src/library/components/PostCodeSearch/PostCodeSearch.types.ts",name:"PostCodeSearchProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{x as P};
