import{b as o,r as n,R as t}from"./iframe-CFqLI1FY.js";import{R as h}from"./Row-Cz-kTwmN.js";import{C as l}from"./Column-CHlXdgxr.js";import{D as x}from"./DynamicIcon-BiQ-AOsi.js";const $=o.div`
  position: relative;
`,b=o.button`
  display: flex;
  align-items: center;
  color: ${e=>e.theme.theme_vars.colours.action};
  background: ${e=>e.$show?e.theme.theme_vars.colours.action_light:e.theme.theme_vars.colours.grey_light};
  padding: ${e=>e.theme.theme_vars.spacingSizes.large}
    ${e=>e.theme.theme_vars.spacingSizes.medium};
  width: 100%;
  position: relative;
  border: ${e=>e.theme.theme_vars.border_width_thin} solid
    ${e=>e.$show?e.theme.theme_vars.colours.action:e.theme.theme_vars.colours.grey};
  border-radius: ${e=>e.theme.theme_vars.border_radius};
  ${e=>e.theme.fontStyles};
  ${e=>e.theme.linkStyles};
  text-decoration-style: ${e=>e.$show?"dashed":"solid"};

  &:hover {
    background: ${e=>e.theme.theme_vars.colours.action_light};
    border: ${e=>e.theme.theme_vars.border_width_thin} solid
      ${e=>e.theme.theme_vars.colours.action};
    text-decoration-style: dashed;
    cursor: pointer;
  }

  .service-icon-hover {
    display: none;
  }

  &:hover {
    .service-icon {
      display: none;
    }
    .service-icon-hover {
      display: block !important;
    }
  }

  .serviceLinkChevron {
    position: absolute;
    top: calc(50% - 12px);
    right: 10px;
    width: 34px;
    height: 32px;

    &:before {
      border-style: solid;
      border-width: 4px 4px 0 0;
      content: '';
      display: inline-block;
      height: 12px;
      position: relative;
      vertical-align: top;
      width: 12px;
      border-color: ${e=>e.theme.theme_vars.colours.black};
      top: ${e=>e.show?"10px":"0"};
      left: 6px;
      transform: ${e=>e.$show?"rotate(-45deg)":"rotate(135deg)"};
    }
  }
`,y=o.span`
  color: ${e=>e.theme.theme_vars.colours.action};
  text-align: left;
  padding-left: ${e=>e.theme.theme_vars.spacingSizes.small};
  padding-right: ${e=>e.theme.theme_vars.spacingSizes.medium};
  line-height: 1.25;
  ${e=>e.theme.theme_vars.h3}
`,k=o.div`
  display: ${e=>e.$show?"block":"none"};
  position: absolute;
  overflow: hidden;
  top: auto;
  margin-top: ${e=>e.theme.theme_vars.spacingSizes.medium};
  z-index: 9;
  left: 0;
  right: 0;
  background: ${e=>e.theme.theme_vars.colours.white};
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.11);
  -webkit-box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.11);
  -moz-box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.11);
`,S=o.div`
  background: ${e=>e.theme.theme_vars.colours.action_light};
  border-top: ${e=>e.theme.theme_vars.border_width_thin} solid
    ${e=>e.theme.theme_vars.colours.action};
  padding: ${e=>e.theme.theme_vars.spacingSizes.medium}
    ${e=>e.theme.theme_vars.spacingSizes.small};
  box-shadow: 0px -4px 0px 0px ${e=>e.theme.theme_vars.colours.action} inset;
  -webkit-box-shadow: 0px -4px 0px 0px ${e=>e.theme.theme_vars.colours.action} inset;
  -moz-box-shadow: 0px -4px 0px 0px ${e=>e.theme.theme_vars.colours.action} inset;
`,d=o.a`
  display: block;
  background: ${e=>e.theme.theme_vars.colours.white};
  padding: ${e=>e.theme.theme_vars.spacingSizes.medium};
  border: ${e=>e.theme.theme_vars.border_width_thin} solid ${e=>e.theme.theme_vars.colours.grey};
  border-radius: ${e=>e.theme.theme_vars.border_radius};
  ${e=>e.theme.fontStyles};
  ${e=>e.theme.linkStyles};

  &:hover {
    ${e=>e.theme.linkStylesHover};
    background: ${e=>e.theme.theme_vars.colours.grey_light};
  }

  &:focus {
    ${e=>e.theme.linkStylesFocus};
    background: ${e=>e.theme.theme_vars.colours.grey_light};
  }

  &:active {
    ${e=>e.theme.linkStylesActive};
    background: ${e=>e.theme.theme_vars.colours.grey_light};
  }
`,f=o.div`
  margin-bottom: ${e=>e.$margin??0}px;
  padding-bottom: ${e=>e.$margin?e.theme.theme_vars.spacingSizes.medium:0};
`,u=({serviceLinksArray:e,serviceId:w})=>{const[i,c]=n.useState(null),[p,v]=n.useState(0),g=r=>{c(i===r?null:r)};n.useEffect(()=>{v(a.current[i]?.current?.clientHeight)},[i]);let a=t.useRef([]);return a.current=e.map((r,s)=>a.current[s]??t.createRef()),t.createElement($,{"data-testid":"ServiceLinksBoxed"},t.createElement(h,null,e.map((r,s)=>t.createElement(l,{small:"full",medium:"one-half",large:"one-third",key:s},t.createElement(b,{onClick:()=>g(s),$show:s===i,"aria-label":s===i?"Close "+r.title:"View "+r.title},t.createElement(x,{icon:r.iconKey,level:3}),t.createElement(y,null,r.title),t.createElement("span",{className:"serviceLinkChevron"})),t.createElement(k,{$show:s===i,ref:a.current[s]},t.createElement(S,null,t.createElement(h,{isList:!0},r.quickLinksArray?.map((m,_)=>t.createElement(l,{isList:!0,small:"full",medium:"one-half",large:"one-third",key:_},t.createElement(d,{href:m.url},m.title))),t.createElement(l,{isList:!0,small:"full",medium:"one-half",large:"one-third"},t.createElement(d,{href:r.url},"All ",r.title.toLowerCase()," ",r.title.endsWith("services")?"":"services"))))),t.createElement(f,{$margin:s===i?p:0})))))};try{u.displayName="ServicesLinksBoxed",u.__docgenInfo={description:"",displayName:"ServicesLinksBoxed",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/ServicesLinksBoxed/ServicesLinksBoxed.tsx",methods:[],props:{serviceLinksArray:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/ServicesLinksBoxed/ServicesLinksBoxed.types.ts",name:"ServiceLinksBoxedProps"}],description:"An array of all the top level service landing pages",name:"serviceLinksArray",parent:{fileName:"nnc-design-system/src/library/structure/ServicesLinksBoxed/ServicesLinksBoxed.types.ts",name:"ServiceLinksBoxedProps"},required:!0,tags:{},type:{name:"PageLinkProp[]"}},serviceId:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/ServicesLinksBoxed/ServicesLinksBoxed.types.ts",name:"ServiceLinksBoxedProps"}],description:"Id of container",name:"serviceId",parent:{fileName:"nnc-design-system/src/library/structure/ServicesLinksBoxed/ServicesLinksBoxed.types.ts",name:"ServiceLinksBoxedProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{u as S};
