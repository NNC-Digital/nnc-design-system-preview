import{b as h,R as b}from"./iframe-CFqLI1FY.js";const y=h.a`
  font-weight: 700;
  border: 0;
  cursor: pointer;
  display: inline-block;
  line-height: 1;
  font-family: ${e=>e.theme.theme_vars.fontstack};
  border-radius: ${e=>e.theme.theme_vars.border_radius};
  text-decoration: none !important;
  width: calc(100% - 48px);
  width: -webkit-fill-available;
  text-align: center;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    width: auto;
  }
  &.button--primary {
    color: white !important;
    background-color: ${e=>e.$colourOverride?e.$colourOverride:e.theme.theme_vars.colours.action};

    &:hover {
      background-color: ${e=>e.$colourOverride?e.$colourOverride:e.theme.theme_vars.colours.action_dark};
    }
    &:focus {
      outline: none;
      color: ${e=>e.theme.theme_vars.colours.black} !important;
      background-color: ${e=>e.theme.theme_vars.colours.focus};
      box-shadow: 0px -3px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
      -webkit-box-shadow: 0px -3px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
      -moz-box-shadow: 0px -3px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
    }
    &:active {
      transform: translateY(2px);
      color: ${e=>e.theme.theme_vars.colours.black} !important;
      background-color: ${e=>e.theme.theme_vars.colours.focus};
      box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
      -webkit-box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
      -moz-box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
    }
  }
  &.button--secondary {
    color: ${e=>e.$colourOverride?e.$colourOverride:e.theme.theme_vars.colours.action} !important;
    background-color: transparent;
    border: 3px solid
    ${e=>e.$colourOverride?e.$colourOverride:e.theme.theme_vars.colours.action};

    &:hover {
      background-color: ${e=>e.$colourOverride?e.$colourOverride:e.theme.theme_vars.colours.action}1A;
    }
    &:focus {
      outline: none;
      color: ${e=>e.theme.theme_vars.colours.black} !important;
      background-color: ${e=>e.theme.theme_vars.colours.focus};
      border-color: transparent;
      box-shadow: 0px -3px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
      -webkit-box-shadow: 0px -3px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
      -moz-box-shadow: 0px -3px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
    }
    &:active {
      transform: translateY(2px);
      color: ${e=>e.theme.theme_vars.colours.black} !important;
      background-color: ${e=>e.theme.theme_vars.colours.focus};
      border-color: transparent !important;
      box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
      -webkit-box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
      -moz-box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
    }
  }
  &.button--small {
    font-size: 12px;
    padding: 10px 16px;
  }
  &.button--medium {
    font-size: 14px;
    padding: 11px 20px;

    &.button--secondary {
      padding: 8px 12px;
    }
  }
  &.button--large {
    font-size: 16px;
    padding: 14px 24px;
  }
`,r=({primary:e=!0,size:s="medium",text:t,title:o,url:a,colourOverride:n,isExternal:l=!1,isDisabled:i=!1,children:c,...m})=>{const u=e?"button--primary":"button--secondary",p=i?null:{href:a},d=l?{target:"_blank",rel:"noreferrer"}:{};return b.createElement(y,{className:[`button--${s}`,u].join(" "),...p,...d,title:o||t,$colourOverride:n&&n,...m},t||c)};try{r.displayName="Button",r.__docgenInfo={description:"Primary UI component for user interaction",displayName:"Button",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/Button/Button.tsx",methods:[],props:{primary:{defaultValue:{value:"true"},declarations:[{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"}],description:"Is this the principal Button on the page?",name:"primary",parent:{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"},required:!1,tags:{},type:{name:"boolean"}},size:{defaultValue:{value:"medium"},declarations:[{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"}],description:"How large should the Button be?",name:"size",parent:{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"},required:!1,tags:{},type:{name:"enum",raw:'"small" | "medium" | "large"',value:[{value:'"small"'},{value:'"medium"'},{value:'"large"'}]}},text:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"}],description:"Button label",name:"text",parent:{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"},required:!1,tags:{},type:{name:"string"}},title:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"}],description:"Button title optional",name:"title",parent:{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"},required:!1,tags:{},type:{name:"string"}},url:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"}],description:"The URL for where to load when a user clicks on the Button",name:"url",parent:{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"},required:!0,tags:{},type:{name:"string"}},isExternal:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"}],description:"Is the link to an external page?",name:"isExternal",parent:{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"},required:!1,tags:{},type:{name:"boolean"}},isDisabled:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"}],description:"Is the button disabled?",name:"isDisabled",parent:{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"},required:!1,tags:{},type:{name:"boolean"}},onClick:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"}],description:"onClick",name:"onClick",parent:{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"},required:!1,tags:{},type:{name:"Function"}},colourOverride:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"}],description:"Optional override for the colour",name:"colourOverride",parent:{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"},required:!1,tags:{},type:{name:"string"}},children:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"}],description:"Button contents",name:"children",parent:{fileName:"nnc-design-system/src/library/components/Button/Button.types.ts",name:"ButtonProps"},required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{r as B};
