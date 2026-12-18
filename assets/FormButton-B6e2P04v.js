import{b as l,R as u}from"./iframe-CFqLI1FY.js";const c=l.button`
    font-weight: 700;
    border: none;
    cursor: pointer;
    display: inline-block;
    line-height: 1;
    font-family: ${e=>e.theme.theme_vars.fontstack};
    border-radius: ${e=>e.theme.theme_vars.border_radius};
    text-decoration: none;

    &.button--primary {
        color: white;
        background-color: ${e=>e.theme.theme_vars.colours.action};

        &:hover {
            background-color: ${e=>e.theme.theme_vars.colours.action_dark};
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
        color: ${e=>e.theme.theme_vars.colours.action};
        background-color: transparent;
        border: 2px solid ${e=>e.theme.theme_vars.colours.action};

        &:hover {
            background-color: ${e=>e.theme.theme_vars.colours.action}1A;
        }
        &:focus {
            outline: none;
            border: 2px solid ${e=>e.theme.theme_vars.colours.focus};
            background-color: ${e=>e.theme.theme_vars.colours.action}1A;
        }
    }
    &.button--small {
        font-size: 12px;
        padding: 10px 16px;
    }
    &.button--medium {
        font-size: 14px;
        padding: 11px 20px;
    }
    &.button--large {
        font-size: 16px;
        padding: 14px 24px;
    }
`,t=({primary:e=!0,size:o="medium",text:n,type:r="submit",isDisabled:p=!1,ariaExpanded:s,ariaControls:a,...m})=>{const i=e?"button--primary":"button--secondary";return u.createElement(c,{type:r,className:[`button--${o}`,i].join(" "),"aria-expanded":s,"aria-controls":a,...m},n)};try{t.displayName="FormButton",t.__docgenInfo={description:"Primary UI component for user interaction",displayName:"FormButton",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/FormButton/FormButton.tsx",methods:[],props:{text:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/FormButton/FormButton.types.ts",name:"FormButtonProps"}],description:"Button label",name:"text",parent:{fileName:"nnc-design-system/src/library/components/FormButton/FormButton.types.ts",name:"FormButtonProps"},required:!0,tags:{},type:{name:"string"}},primary:{defaultValue:{value:"true"},declarations:[{fileName:"nnc-design-system/src/library/components/FormButton/FormButton.types.ts",name:"FormButtonProps"}],description:"Is this the principal Button on the page?",name:"primary",parent:{fileName:"nnc-design-system/src/library/components/FormButton/FormButton.types.ts",name:"FormButtonProps"},required:!1,tags:{},type:{name:"boolean"}},size:{defaultValue:{value:"medium"},declarations:[{fileName:"nnc-design-system/src/library/components/FormButton/FormButton.types.ts",name:"FormButtonProps"}],description:"How large should the Button be?",name:"size",parent:{fileName:"nnc-design-system/src/library/components/FormButton/FormButton.types.ts",name:"FormButtonProps"},required:!1,tags:{},type:{name:"enum",raw:'"small" | "medium" | "large"',value:[{value:'"small"'},{value:'"medium"'},{value:'"large"'}]}},type:{defaultValue:{value:"submit"},declarations:[{fileName:"nnc-design-system/src/library/components/FormButton/FormButton.types.ts",name:"FormButtonProps"}],description:"Button type, defaults to submit",name:"type",parent:{fileName:"nnc-design-system/src/library/components/FormButton/FormButton.types.ts",name:"FormButtonProps"},required:!1,tags:{},type:{name:"string"}},isDisabled:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/FormButton/FormButton.types.ts",name:"FormButtonProps"}],description:"Is the button disabled?",name:"isDisabled",parent:{fileName:"nnc-design-system/src/library/components/FormButton/FormButton.types.ts",name:"FormButtonProps"},required:!1,tags:{},type:{name:"boolean"}},ariaExpanded:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/FormButton/FormButton.types.ts",name:"FormButtonProps"}],description:"",name:"ariaExpanded",parent:{fileName:"nnc-design-system/src/library/components/FormButton/FormButton.types.ts",name:"FormButtonProps"},required:!1,tags:{},type:{name:"boolean"}},ariaControls:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/FormButton/FormButton.types.ts",name:"FormButtonProps"}],description:"",name:"ariaControls",parent:{fileName:"nnc-design-system/src/library/components/FormButton/FormButton.types.ts",name:"FormButtonProps"},required:!1,tags:{},type:{name:"string"}},onClick:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/FormButton/FormButton.types.ts",name:"FormButtonProps"}],description:"Is the button disabled?",name:"onClick",parent:{fileName:"nnc-design-system/src/library/components/FormButton/FormButton.types.ts",name:"FormButtonProps"},required:!1,tags:{},type:{name:"ReactNode | ((e: any) => void)"}}},tags:{}}}catch{}export{t as F};
