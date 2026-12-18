import{b as r,r as n,i as b,R as t}from"./iframe-CFqLI1FY.js";import{I as f}from"./CloseIcon-CZz2PeSr.js";import{M as _}from"./MaxWidthContainer-KuaOS0m-.js";import{u as w}from"./UseLocalStorage-Bcfy-GnW.js";const $=r.div`
  padding: ${e=>e.theme.theme_vars.spacingSizes.medium} 0;
  background: ${e=>e.$alertType==="alert"?e.theme.theme_vars.colours.alert_background:e.$alertType==="warning"?e.theme.theme_vars.colours.warning_background:e.$alertType==="positive"?e.theme.theme_vars.colours.positive_background:e.$alertType==="london_bridge"?e.theme.theme_vars.colours.black:e.theme.theme_vars.colours.negative};
  p,
  button {
    line-height: 1.3;
    color: ${e=>e.$alertType==="warning"||e.$alertType==="positive"?e.theme.theme_vars.colours.black:e.theme.theme_vars.colours.white} !important;
  }

  a {
    ${e=>e.theme.linkStyles}
    color: ${e=>e.$alertType==="warning"||e.$alertType==="positive"?e.theme.theme_vars.colours.black:e.theme.theme_vars.colours.white} !important;

    &:hover {
      ${e=>e.theme.linkStylesHover}
    }
    &:focus {
      ${e=>e.theme.linkStylesFocus}
      color: ${e=>e.$alertType==="warning"||e.$alertType==="positive"?e.theme.theme_vars.colours.white:e.theme.theme_vars.colours.black} !important;
      background: ${e=>e.$alertType==="warning"||e.$alertType==="positive"?e.theme.theme_vars.colours.action:e.theme.theme_vars.colours.warning_background} !important;
    }
    &:active {
      ${e=>e.theme.linkStylesActive}
    }
  }

  svg {
    fill: ${e=>e.$alertType==="warning"||e.$alertType==="positive"?e.theme.theme_vars.colours.black:e.theme.theme_vars.colours.white} !important;
  }
`,p=r.div`
  display: flex;
  -webkit-flex-direction: row;
  -moz-flex-direction: row;
  -ms-flex-direction: row;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  flex-wrap: nowrap;
`,A=r.div`
  flex-grow: 1;
  padding-right: ${e=>e.theme.theme_vars.spacingSizes.medium};
`,B=r.p`
  font-weight: bold;
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.small};
`,k=r.div`
  p {
    max-width: 100% !important;
  }
`,T=r.button`
  ${e=>e.theme.fontStyles}
  border: none;
  background: none;
  cursor: pointer;
  flex-grow: 0;

  &:focus {
    outline: none;
    border-radius: ${e=>e.theme.theme_vars.border_radius};
    color: ${e=>e.$alertType==="warning"||e.$alertType==="positive"?e.theme.theme_vars.colours.white:e.theme.theme_vars.colours.black} !important;
    background: ${e=>e.$alertType==="warning"||e.$alertType==="positive"?e.theme.theme_vars.colours.action:e.theme.theme_vars.colours.warning_background} !important;
    border-bottom: 3px solid ${e=>e.theme.theme_vars.colours.black};

    svg {
      path {
        fill: ${e=>e.$alertType==="warning"||e.$alertType==="positive"?e.theme.theme_vars.colours.white:e.theme.theme_vars.colours.black} !important;
      }
    }
  }
  &:active {
    transform: translateY(2px);
    border-bottom: 1px solid ${e=>e.theme.theme_vars.colours.black};
  }
`,o=({uid:e,title:c,alertType:a="alert",children:m})=>{const i=n.useContext(b),l=n.useRef(null),[u,d]=w("alert_"+e,!0),[h,g]=n.useState(!1);n.useEffect(()=>{l?.current?.addEventListener("click",y)},[l]),n.useEffect(()=>{g(!0)},[]);const y=v=>{v?.target?.tagName==="A"&&s()},s=()=>{d(!1)};return u&&h&&t.createElement($,{$alertType:a,"data-testid":"AlertBanner"},t.createElement(_,{noBackground:!0},t.createElement(p,null,t.createElement(A,null,t.createElement(B,null,c),t.createElement(k,{ref:l},m)),t.createElement(T,{title:"Click to dismiss this alert banner",onClick:s,$alertType:a},t.createElement(f,{colourFill:a==="warning"||a==="positive"?i.theme_vars.colours.black:i.theme_vars.colours.white}),t.createElement("br",null),"Dismiss"))))};try{o.displayName="AlertBanner",o.__docgenInfo={description:"A site wide alert banner, once dismissed it won't be shown again",displayName:"AlertBanner",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/AlertBanner/AlertBanner.tsx",methods:[],props:{title:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/AlertBanner/AlertBanner.types.ts",name:"AlertBannerProps"}],description:"Title of the alert",name:"title",parent:{fileName:"nnc-design-system/src/library/structure/AlertBanner/AlertBanner.types.ts",name:"AlertBannerProps"},required:!0,tags:{},type:{name:"string"}},uid:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/AlertBanner/AlertBanner.types.ts",name:"AlertBannerProps"}],description:"A unique idenification for the alert banner to store the localstorage for the hide button",name:"uid",parent:{fileName:"nnc-design-system/src/library/structure/AlertBanner/AlertBanner.types.ts",name:"AlertBannerProps"},required:!0,tags:{},type:{name:"string"}},alertType:{defaultValue:{value:"alert"},declarations:[{fileName:"nnc-design-system/src/library/structure/AlertBanner/AlertBanner.types.ts",name:"AlertBannerProps"}],description:"The type of alert",name:"alertType",parent:{fileName:"nnc-design-system/src/library/structure/AlertBanner/AlertBanner.types.ts",name:"AlertBannerProps"},required:!1,tags:{},type:{name:"enum",raw:'"alert" | "warning" | "positive" | "london_bridge"',value:[{value:'"alert"'},{value:'"warning"'},{value:'"positive"'},{value:'"london_bridge"'}]}},children:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/AlertBanner/AlertBanner.types.ts",name:"AlertBannerProps"}],description:"All children content for the banner",name:"children",parent:{fileName:"nnc-design-system/src/library/structure/AlertBanner/AlertBanner.types.ts",name:"AlertBannerProps"},required:!0,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{o as A};
