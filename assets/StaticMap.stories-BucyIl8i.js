import{R as r}from"./iframe-CFqLI1FY.js";import{S as i}from"./StaticMap-Bif3VcLe.js";import{S as s}from"./SBPadding-Bm-Aq4VN.js";import{M as p}from"./MaxWidthContainer-KuaOS0m-.js";import{P as m}from"./PageMain-BSLvUUin.js";import"./preload-helper-PPVm8Dsz.js";import"./CookieBanner-DmvLX5lS.js";import"./FormButton-B6e2P04v.js";import"./cookies-eTrdNKtl.js";import"./dayjs.min-CgwRM6oG.js";import"./dayjs.min-u3zuoSR8.js";const h={title:"Library/Components/StaticMap",component:i,parameters:{status:{type:"beta"}}},n=o=>r.createElement(s,null,r.createElement(p,null,r.createElement(m,null,r.createElement(i,{...o})))),a=n.bind({});a.args={centre:"52.40410666556486,-0.7237065995821512",imageAltText:"A static google map"};const e=n.bind({});e.args={centre:"52.40410666556486,-0.7237065995821512",imageAltText:"A static google map",mapType:"roadmap",mapMarkers:[{lat:52.40410666556486,lng:-.7237065995821512,label:"A"},{lat:52.237139432507114,lng:-.8948307081133049,label:"B"}]};const t=n.bind({});t.args={centre:"52.40410666556486,-0.7237065995821512",imageAltText:"A static google map",mapType:"satellite",zoom:16,mapMarkers:[{lat:52.40410666556486,lng:-.7237065995821512,size:"normal",colour:"blue",label:"A"},{lat:52.237139432507114,lng:-.8948307081133049,size:"mid",colour:"blue",label:"B"}]};const B=["ExampleStaticMap","ExampleStaticMapWithMarkers","ExampleStaticMapSatellite"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`args => <SBPadding>
    <MaxWidthContainer>
      <PageMain>
        <StaticMap {...args} />
      </PageMain>
    </MaxWidthContainer>
  </SBPadding>`,...a.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`args => <SBPadding>
    <MaxWidthContainer>
      <PageMain>
        <StaticMap {...args} />
      </PageMain>
    </MaxWidthContainer>
  </SBPadding>`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => <SBPadding>
    <MaxWidthContainer>
      <PageMain>
        <StaticMap {...args} />
      </PageMain>
    </MaxWidthContainer>
  </SBPadding>`,...t.parameters?.docs?.source}}};export{a as ExampleStaticMap,t as ExampleStaticMapSatellite,e as ExampleStaticMapWithMarkers,B as __namedExportsOrder,h as default};
