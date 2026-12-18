import{b as t,R as r}from"./iframe-CFqLI1FY.js";const n=t.div`
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    display: flex;
    flex-wrap: wrap;
    -webkit-flex-direction: row;
    -moz-flex-direction: row;
    -ms-flex-direction: row;
    flex-direction: row;

    main {
      width: calc(66.66% - 30px);

      margin-right: ${e=>e.$sidebarLeft?"0":"30px"};
      margin-left: ${e=>e.$sidebarLeft?"30px":"0"};
    }
    aside {
      width: 33.33%;
    }
  }
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    main {
      width: calc(66.66% - 45px);

      margin-right: ${e=>e.$sidebarLeft?"0":"45px"};
      margin-left: ${e=>e.$sidebarLeft?"45px":"0"};
    }
  }
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.xl}) {
    main {
      width: calc(66.66% - 60px);

      margin-right: ${e=>e.$sidebarLeft?"0":"60px"};
      margin-left: ${e=>e.$sidebarLeft?"60px":"0"};
    }
  }
`,a=({sidebarLeft:e=!1,children:i})=>r.createElement(n,{$sidebarLeft:e},i);try{a.displayName="PageWithSidebarContainer",a.__docgenInfo={description:"A container for holding the main content of a page",displayName:"PageWithSidebarContainer",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/PageWithSidebarContainer/PageWithSidebarContainer.tsx",methods:[],props:{sidebarLeft:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/PageWithSidebarContainer/PageWithSidebarContainer.types.ts",name:"PageWithSidebarContainerProps"}],description:"Rare occassions trhe sidebar is on the left",name:"sidebarLeft",parent:{fileName:"nnc-design-system/src/library/structure/PageWithSidebarContainer/PageWithSidebarContainer.types.ts",name:"PageWithSidebarContainerProps"},required:!1,tags:{},type:{name:"boolean"}},children:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/PageWithSidebarContainer/PageWithSidebarContainer.types.ts",name:"PageWithSidebarContainerProps"}],description:"All children content within the page",name:"children",parent:{fileName:"nnc-design-system/src/library/structure/PageWithSidebarContainer/PageWithSidebarContainer.types.ts",name:"PageWithSidebarContainerProps"},required:!0,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{a as P};
