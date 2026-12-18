import{b as m,R as r}from"./iframe-CFqLI1FY.js";import{C as n}from"./CallToAction-DAf12LcQ.js";import{H as o}from"./Heading-C1UXcmlm.js";const i=m.section`
  ${e=>e.theme.fontStyles};
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px 24px;
  padding: 20px 24px;
  border: 1px solid ${e=>e.theme.theme_vars.colours.grey};
  border-left: 5px solid ${e=>e.theme.theme_vars.colours.action};
  border-radius: 4px;
  background: ${e=>e.theme.theme_vars.colours.action_light};

  h2 { margin: 0 0 6px; }
  p { margin: 0; }

  @media (max-width: 650px) {
    grid-template-columns: minmax(0, 1fr);
    padding: 18px;
  }
`,c=m.div`
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 10px;

  > div { display: block; min-width: 0; margin: 0 !important; }

  > div a {
    display: flex;
    width: 100%;
    height: 50px;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
  }

  @media (min-width: 651px) {
    > div { flex: 1 1 0; min-width: 120px; }
  }

  @media (max-width: 650px) {
    display: grid;
    grid-template-columns: minmax(0, 1fr);

    > div { width: 100%; }
  }
`,l=({heading:e,description:t,primaryAction:s,secondaryAction:a})=>r.createElement(i,{"aria-label":e,"data-testid":"SmallPromoBanner"},r.createElement("div",null,r.createElement(o,{text:e,level:2}),r.createElement("p",null,t)),r.createElement(c,{role:"group","aria-label":`${e} actions`},r.createElement(n,{...s,primary:!0}),a&&r.createElement(n,{...a,primary:!1})));try{l.displayName="SmallPromoBanner",l.__docgenInfo={description:"",displayName:"SmallPromoBanner",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/slices/SmallPromoBanner/SmallPromoBanner.tsx",methods:[],props:{heading:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/SmallPromoBanner/SmallPromoBanner.types.ts",name:"SmallPromoBannerProps"}],description:"",name:"heading",parent:{fileName:"nnc-design-system/src/library/slices/SmallPromoBanner/SmallPromoBanner.types.ts",name:"SmallPromoBannerProps"},required:!0,tags:{},type:{name:"string"}},description:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/SmallPromoBanner/SmallPromoBanner.types.ts",name:"SmallPromoBannerProps"}],description:"",name:"description",parent:{fileName:"nnc-design-system/src/library/slices/SmallPromoBanner/SmallPromoBanner.types.ts",name:"SmallPromoBannerProps"},required:!0,tags:{},type:{name:"string"}},primaryAction:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/SmallPromoBanner/SmallPromoBanner.types.ts",name:"SmallPromoBannerProps"}],description:"",name:"primaryAction",parent:{fileName:"nnc-design-system/src/library/slices/SmallPromoBanner/SmallPromoBanner.types.ts",name:"SmallPromoBannerProps"},required:!0,tags:{},type:{name:"SmallPromoBannerAction"}},secondaryAction:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/SmallPromoBanner/SmallPromoBanner.types.ts",name:"SmallPromoBannerProps"}],description:"",name:"secondaryAction",parent:{fileName:"nnc-design-system/src/library/slices/SmallPromoBanner/SmallPromoBanner.types.ts",name:"SmallPromoBannerProps"},required:!1,tags:{},type:{name:"SmallPromoBannerAction"}}},tags:{}}}catch{}export{l as S};
