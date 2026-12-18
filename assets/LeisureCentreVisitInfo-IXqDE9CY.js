import{b as t,R as s}from"./iframe-CFqLI1FY.js";import{H as n}from"./Heading-C1UXcmlm.js";import{M as f}from"./MaxWidthContainer-KuaOS0m-.js";const y=t.div`
  ${e=>e.theme.fontStyles}
  display: grid;
  grid-template-columns: 1fr 1.2fr 1fr;
  gap: 0;
  padding: 56px 0 48px;
  color: ${e=>e.theme.theme_vars.colours.black};

  section {
    min-width: 0;
    padding: 0 32px;
  }
  section:first-child { padding-left: 0; }
  section + section {
    border-left: calc(${e=>e.theme.theme_vars.border_width_thin} / 2) solid
      ${e=>e.theme.theme_vars.colours.grey};
  }
  p { margin: 0 0 ${e=>e.theme.theme_vars.spacingSizes.small}; }
  address { margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.extra_small}; font-style: normal; }

  @media screen and (max-width: 1000px) {
    grid-template-columns: 1fr;
    padding: 32px 0;

    section,
    section:first-child {
      padding: 24px 0;
    }
    section + section {
      border-top: calc(${e=>e.theme.theme_vars.border_width_thin} / 2) solid
        ${e=>e.theme.theme_vars.colours.grey};
      border-left: 0;
    }
  }
`,g=t.a`
  ${e=>e.theme.linkStyles}
  &:hover { ${e=>e.theme.linkStylesHover} }
  &:focus-visible { ${e=>e.theme.linkStylesFocus} }
`,h=t.div``,V=t.div`
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: start;
  font-weight: 400;
  font-size: ${e=>e.theme.theme_vars.fontSizes.extra_small};
  gap: ${e=>e.theme.theme_vars.spacingSizes.small};
  padding: 12px 0;
  border-bottom: 1px solid ${e=>e.theme.theme_vars.colours.grey};

  span {
    min-width: 0;
  }

  span:last-child {
    font-weight: 700;
    text-align: right;
    overflow-wrap: anywhere;
  }
`,L=t.p`
  margin: ${e=>e.theme.theme_vars.spacingSizes.extra_small} 0 0;
  color: ${e=>e.theme.theme_vars.colours.grey_darkest};
`,m=t.a`
  display: block;
  font-size: ${({$email:e,theme:i})=>e?i.theme_vars.fontSizes.extra_small:"inherit"};
  overflow-wrap: anywhere;
  ${e=>e.theme.linkStyles}
  &:hover { ${e=>e.theme.linkStylesHover} }
  &:focus-visible { ${e=>e.theme.linkStylesFocus} }
`,c=({visitDescription:e,visitLink:i,openingHours:u,openingHoursNote:a,address:p,phone:l,email:o})=>s.createElement(f,null,s.createElement(y,{"data-testid":"LeisureCentreVisitInfo"},s.createElement("section",{"aria-label":"Plan your visit"},s.createElement(n,{text:"Plan your visit",level:2}),s.createElement("p",null,e),i&&s.createElement(g,{href:i.url},i.label)),s.createElement("section",{"aria-label":"Opening hours"},s.createElement(n,{text:"Opening hours",level:3}),s.createElement(h,null,u.map(({day:r,hours:d})=>s.createElement(V,{key:r},s.createElement("span",null,r),s.createElement("span",null,d)))),a&&s.createElement(L,null,a)),s.createElement("section",{"aria-label":"Get in touch"},s.createElement(n,{text:"Get in touch",level:3}),s.createElement("address",null,p.map(r=>s.createElement(s.Fragment,{key:r},r,s.createElement("br",null)))),s.createElement(m,{href:`tel:${l.replace(/[^\d+]/g,"")}`},l),s.createElement(m,{$email:!0,href:`mailto:${o}`},o))));try{c.displayName="LeisureCentreVisitInfo",c.__docgenInfo={description:"",displayName:"LeisureCentreVisitInfo",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/slices/LeisureCentreVisitInfo/LeisureCentreVisitInfo.tsx",methods:[],props:{visitDescription:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/LeisureCentreVisitInfo/LeisureCentreVisitInfo.types.ts",name:"LeisureCentreVisitInfoProps"}],description:"",name:"visitDescription",parent:{fileName:"nnc-design-system/src/library/slices/LeisureCentreVisitInfo/LeisureCentreVisitInfo.types.ts",name:"LeisureCentreVisitInfoProps"},required:!0,tags:{},type:{name:"string"}},visitLink:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/LeisureCentreVisitInfo/LeisureCentreVisitInfo.types.ts",name:"LeisureCentreVisitInfoProps"}],description:"",name:"visitLink",parent:{fileName:"nnc-design-system/src/library/slices/LeisureCentreVisitInfo/LeisureCentreVisitInfo.types.ts",name:"LeisureCentreVisitInfoProps"},required:!1,tags:{},type:{name:"{ label: string; url: string; }"}},openingHours:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/LeisureCentreVisitInfo/LeisureCentreVisitInfo.types.ts",name:"LeisureCentreVisitInfoProps"}],description:"",name:"openingHours",parent:{fileName:"nnc-design-system/src/library/slices/LeisureCentreVisitInfo/LeisureCentreVisitInfo.types.ts",name:"LeisureCentreVisitInfoProps"},required:!0,tags:{},type:{name:"LeisureCentreOpeningHour[]"}},openingHoursNote:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/LeisureCentreVisitInfo/LeisureCentreVisitInfo.types.ts",name:"LeisureCentreVisitInfoProps"}],description:"",name:"openingHoursNote",parent:{fileName:"nnc-design-system/src/library/slices/LeisureCentreVisitInfo/LeisureCentreVisitInfo.types.ts",name:"LeisureCentreVisitInfoProps"},required:!1,tags:{},type:{name:"string"}},address:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/LeisureCentreVisitInfo/LeisureCentreVisitInfo.types.ts",name:"LeisureCentreVisitInfoProps"}],description:"",name:"address",parent:{fileName:"nnc-design-system/src/library/slices/LeisureCentreVisitInfo/LeisureCentreVisitInfo.types.ts",name:"LeisureCentreVisitInfoProps"},required:!0,tags:{},type:{name:"string[]"}},phone:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/LeisureCentreVisitInfo/LeisureCentreVisitInfo.types.ts",name:"LeisureCentreVisitInfoProps"}],description:"",name:"phone",parent:{fileName:"nnc-design-system/src/library/slices/LeisureCentreVisitInfo/LeisureCentreVisitInfo.types.ts",name:"LeisureCentreVisitInfoProps"},required:!0,tags:{},type:{name:"string"}},email:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/LeisureCentreVisitInfo/LeisureCentreVisitInfo.types.ts",name:"LeisureCentreVisitInfoProps"}],description:"",name:"email",parent:{fileName:"nnc-design-system/src/library/slices/LeisureCentreVisitInfo/LeisureCentreVisitInfo.types.ts",name:"LeisureCentreVisitInfoProps"},required:!0,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{c as L};
