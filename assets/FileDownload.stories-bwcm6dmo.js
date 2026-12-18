import{R as o}from"./iframe-CFqLI1FY.js";import{F as n}from"./FileDownload-BinFTIog.js";import{S as s}from"./SBPadding-Bm-Aq4VN.js";import{M as l}from"./MaxWidthContainer-KuaOS0m-.js";import{P as d}from"./PageMain-BSLvUUin.js";import"./preload-helper-PPVm8Dsz.js";import"./DownloadFileIcon-c99meeHV.js";const M={title:"Library/Components/File download",component:n,parameters:{status:{type:"stable"}}},r=i=>o.createElement(s,null,o.createElement(l,null,o.createElement(d,null,o.createElement(n,{...i})))),e=r.bind({});e.args={title:"File title",type:"PDF",url:"https://www.google.com/test.pdf",size:"1.2 MB"};const a=r.bind({});a.args={title:"Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.",type:"Adobe Portable Document Format",url:"https://www.google.com/test4.pdf",size:"1.2 MB"};const t=r.bind({});t.args={title:"This file download has rel archived",type:"Microsoft Office - OOXML - Word Document",url:"https://www.google.com/test.pdf",size:"1.2MB",archived:!0};const P=["ExampleFileDownload","FileDownloadWithLongTitle","FileDownloadWithArchived"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`args => <SBPadding>
    <MaxWidthContainer>
      <PageMain>
        <FileDownload {...args} />
      </PageMain>
    </MaxWidthContainer>
  </SBPadding>`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`args => <SBPadding>
    <MaxWidthContainer>
      <PageMain>
        <FileDownload {...args} />
      </PageMain>
    </MaxWidthContainer>
  </SBPadding>`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <SBPadding>
    <MaxWidthContainer>
      <PageMain>
        <FileDownload {...args} />
      </PageMain>
    </MaxWidthContainer>
  </SBPadding>`,...t.parameters?.docs?.source}}};export{e as ExampleFileDownload,t as FileDownloadWithArchived,a as FileDownloadWithLongTitle,P as __namedExportsOrder,M as default};
