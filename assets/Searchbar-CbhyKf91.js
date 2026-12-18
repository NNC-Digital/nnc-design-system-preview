import{b as s,r as i,R as a}from"./iframe-CFqLI1FY.js";import{h as g}from"./url-helpers-CbDA5LzD.js";import{I as L}from"./SearchIcon-BlpE_0-T.js";import{N as f}from"./NewsArticleFilterAccordionText-CnKYmjT5.js";import{A as E}from"./Autocomplete-BlvnM6l3.js";const q=s.div`
  ${e=>e.theme.fontStyles}
  width: calc(100% - ${e=>e.$isLarge?"5rem":"3rem"});
`;s.label`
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
`;const T=s.div`
  position: relative;
  width: auto;
  max-width: 750px;

  p {
    margin-bottom: 5px !important;
  }
`,V=s.button`
  position: absolute;
  top: 0;
  right: ${e=>e.$isLarge?"-5rem":"-3rem"};
  cursor: pointer;
  margin: 0;
  margin-top: ${e=>e.$isErrored?(e.$isLarge,"20px"):0};
  padding: ${e=>e.theme.theme_vars.spacingSizes.small};
  background: ${e=>e.$isLight?e.theme.theme_vars.colours.action:e.theme.theme_vars.colours.grey_darkest};
  color: ${e=>e.theme.theme_vars.colours.white};
  border: 1px solid transparent;
  border-top-right-radius: calc(${e=>e.theme.theme_vars.border_radius} * 2);
  border-bottom-right-radius: calc(${e=>e.theme.theme_vars.border_radius} * 2);

  width: ${e=>e.$isLarge?"5rem":"3rem"};
  text-align: center;
  /* height: ${e=>e.$isLarge?"2.9rem":"2.28rem"}; */
  height: ${e=>e.$isLarge?"3.22rem":"2.6rem"};
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    margin-top: ${e=>e.$isErrored?(e.$isLarge,"26px"):0};
  }

  &:hover {
    background: ${e=>e.$isLight?e.theme.theme_vars.colours.action_dark:e.theme.theme_vars.colours.black};
  }

  &:focus {
    outline: none;
    background: ${e=>e.theme.theme_vars.colours.focus};
    box-shadow: 0 0 0 2px ${e=>e.theme.theme_vars.colours.focus}, 0 0 0 4px ${e=>e.theme.theme_vars.colours.black};
    -webkit-box-shadow: 0 0 0 2px ${e=>e.theme.theme_vars.colours.focus}, 0 0 0 4px ${e=>e.theme.theme_vars.colours.black};
    -moz-box-shadow: 0 0 0 2px ${e=>e.theme.theme_vars.colours.focus}, 0 0 0 4px ${e=>e.theme.theme_vars.colours.black};
    svg {
      path {
        fill: ${e=>e.theme.theme_vars.colours.black};
      }
    }
  }

  &:active {
    transform: translateY(1px);
    background-color: ${e=>e.theme.theme_vars.colours.focus};
    box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black};
    border-top-color: ${e=>e.theme.theme_vars.colours.black};
    border-bottom-color: transparent;
  }
`,I=s.span`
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
`,S=({placeholder:e="Search",isLight:l,isLarge:o,searchTerm:y="",submitInfo:c,id:$="search",suggestions:v=[],minimumMatchLength:x=2,maximumMatchesShown:_=5})=>{let m=y,[t,u]=i.useState(m),[p,h]=i.useState(!1),[n,d]=i.useState(!1);function w(r){u(r),h(!0)}function P(r){u(r)}i.useEffect(()=>{if(n&&d(!1),!p)return;h(!1);let r=c.params;if(m!==t||!(f.search.queryParamKey in r)){r={...r,searchTerm:t};let k=Object.keys(r).map(function(b){return{key:b,value:r[b]}});g(c.postTo,k,["page"])}},[p,c,m,t,g]);const N=r=>{if(r&&r.preventDefault(),t==""){n||d(!0);return}h(!0)};return a.createElement(q,{"data-testid":"Searchbar",$isLarge:o},a.createElement("form",{onSubmit:N},a.createElement("div",{role:"search"},a.createElement(T,null,a.createElement(E,{id:$,name:f.search.queryParamKey,placeholder:e,onSelect:w,onChange:P,value:t,suggestions:v,minimumMatchLength:x,maximumMatchesShown:_,isLarge:o,hasAdjacentButton:!0,isErrored:n,hasHiddenLabel:!0,required:!0,errorText:"The search field is required.",hasLightBackground:l}),a.createElement(V,{type:"submit",value:"Search",$isLarge:o,$isLight:l,$isErrored:n,"data-testid":"SearchButton"},a.createElement(L,{colourFill:"#fff"}),a.createElement(I,null,"Search"))))))};try{S.displayName="Searchbar",S.__docgenInfo={description:"",displayName:"Searchbar",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/Searchbar/Searchbar.tsx",methods:[],props:{id:{defaultValue:{value:"search"},declarations:[{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"}],description:"ID passed to the Autocomplete component",name:"id",parent:{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"},required:!1,tags:{},type:{name:"string"}},searchTerm:{defaultValue:{value:""},declarations:[{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"}],description:"The searched for term",name:"searchTerm",parent:{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"},required:!1,tags:{},type:{name:"string"}},placeholder:{defaultValue:{value:"Search"},declarations:[{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"}],description:"Placeholder text",name:"placeholder",parent:{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"},required:!1,tags:{},type:{name:"string"}},isLight:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"}],description:"Whether or not this is the light version of the search",name:"isLight",parent:{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"},required:!1,tags:{},type:{name:"boolean"}},isLarge:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"}],description:"If used on it's own (eg search results page) then will be slightly larger",name:"isLarge",parent:{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"},required:!1,tags:{},type:{name:"boolean"}},suggestions:{defaultValue:{value:"[]"},declarations:[{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"}],description:"Array of suggestion strings for autocomplete input",name:"suggestions",parent:{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"},required:!1,tags:{},type:{name:"string[]"}},minimumMatchLength:{defaultValue:{value:"2"},declarations:[{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"}],description:"The minimum number of characters that need to be typed before matches in the suggestions list are looked for",name:"minimumMatchLength",parent:{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"},required:!1,tags:{},type:{name:"number"}},maximumMatchesShown:{defaultValue:{value:"5"},declarations:[{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"}],description:"The maximum number of matched suggestions shown in the dropdown list",name:"maximumMatchesShown",parent:{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"},required:!1,tags:{},type:{name:"number"}},submitInfo:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"}],description:"Where to post the form submission to and what params to use",name:"submitInfo",parent:{fileName:"nnc-design-system/src/library/structure/Searchbar/Searchbar.types.ts",name:"SearchbarProps"},required:!1,tags:{},type:{name:"SubmitInfoProps"}}},tags:{}}}catch{}export{S};
