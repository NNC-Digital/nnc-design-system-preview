import{R as e}from"./iframe-CFqLI1FY.js";import{P as r}from"./PageWithSidebarContainer-BVfGsZfB.js";import{P as i}from"./PageMain-BSLvUUin.js";import{P as n}from"./PageSidebar-Dm7yDI7j.js";import"./preload-helper-PPVm8Dsz.js";const h={title:"Library/structure/Page With Sidebar Container",component:r,parameters:{status:{type:"stable"}}},a=()=>e.createElement(r,null,e.createElement(i,null,"this is the main contaniner"),e.createElement(n,null,"this is the sidebar")),t=()=>e.createElement(r,null,e.createElement(n,null,"this is the sidebar"),e.createElement(i,null,"this is the main contaniner")),l=["ExampleOfPageWithSidebar","ExampleOfPageWithSidebarLeft"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => <PageWithSidebarContainer>
    <PageMain>this is the main contaniner</PageMain>
    <PageSidebar>this is the sidebar</PageSidebar>
  </PageWithSidebarContainer>`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`() => <PageWithSidebarContainer>
    <PageSidebar>this is the sidebar</PageSidebar>
    <PageMain>this is the main contaniner</PageMain>
  </PageWithSidebarContainer>`,...t.parameters?.docs?.source}}};export{a as ExampleOfPageWithSidebar,t as ExampleOfPageWithSidebarLeft,l as __namedExportsOrder,h as default};
