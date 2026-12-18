import{R as r}from"./iframe-CFqLI1FY.js";import{R as s}from"./RoadworksList-NmPcdJ6h.js";import{P as n}from"./PageMain-BSLvUUin.js";import{M as i}from"./MaxWidthContainer-KuaOS0m-.js";import"./preload-helper-PPVm8Dsz.js";import"./Input-Bp2OeEP5.js";import"./Input.styles-DOMvKMhF.js";import"./DynamicIcon-BiQ-AOsi.js";import"./Heading-C1UXcmlm.js";import"./dayjs.min-CgwRM6oG.js";import"./dayjs.min-u3zuoSR8.js";const l={location:"Sondes Close",detailedLocation:"Sondes Close, Oundle Ward, North Northamptonshire",latitude:"52.490513",longitude:"-0.4821568",startTime:"2025-09-01T14:01:00.000+01:00",endTime:"2025-09-01T23:59:59.999+01:00",description:"PATCH C/W TOT 1.5 M SQ",trafficManagement:"Roadworks scheduled 01/09/2025 - 01/09/2025 (North Northamptonshire)",responsibility:"North Northamptonshire",urlLinkAddress:"https://one.network/uk/northamptonshire/roadworks/123456"},d={location:"Hall Lane",detailedLocation:"Hall Lane, Northall Ward, North Northamptonshire",latitude:"52.39311",longitude:"-0.740246",startTime:"2025-09-05T00:00:00.000+01:00",endTime:"2025-09-06T23:59:59.999+01:00",description:"Roadworks scheduled 05/09/2025 - 06/09/2025",trafficManagement:"Roadworks scheduled 05/09/2025 - 06/09/2025 (Virgin Media)",responsibility:"Virgin Media"},m={location:"The Jamb",detailedLocation:"The Jamb, Corby Rural Ward, North Northamptonshire",latitude:"52.491116",longitude:"-0.6834958",startTime:"2025-09-01T11:38:00.000+01:00",endTime:"2025-09-01T16:00:00.000+01:00",description:"1x CW PH, 1m x 1.5m - Road blocked",trafficManagement:"Road closure scheduled 01/09/2025 - 01/09/2025 (North Northamptonshire)",responsibility:"North Northamptonshire",urlLinkAddress:"https://one.network/uk/northamptonshire/roadworks/789012"},E={title:"Library/Slices/RoadworksList",component:s,parameters:{status:{type:"beta"}}},o={args:{title:"Current roadworks",roadworks:[l,d,m]},render:a=>r.createElement(i,null,r.createElement(n,null,r.createElement(s,{...a})))},e={...o,args:{title:"Current roadworks",roadworks:[]}},t={args:{title:"Roadworks without links",roadworks:[{...d,urlLinkAddress:void 0}]},render:a=>r.createElement(i,null,r.createElement(n,null,r.createElement(s,{...a})))},M=["ExampleRoadWorksList","RoadworksListNoResults","RoadworksListWithoutLinks"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Current roadworks',
    roadworks: [ExampleRoadwork, AnotherExampleRoadwork, ThirdExampleRoadwork]
  },
  render: args => <MaxWidthContainer>
      <PageMain>
        <RoadworksList {...args} />
      </PageMain>
    </MaxWidthContainer>
}`,...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  ...ExampleRoadWorksList,
  args: {
    title: 'Current roadworks',
    roadworks: []
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Roadworks without links',
    roadworks: [{
      ...AnotherExampleRoadwork,
      urlLinkAddress: undefined
    }]
  },
  render: args => <MaxWidthContainer>
      <PageMain>
        <RoadworksList {...args} />
      </PageMain>
    </MaxWidthContainer>
}`,...t.parameters?.docs?.source}}};export{o as ExampleRoadWorksList,e as RoadworksListNoResults,t as RoadworksListWithoutLinks,M as __namedExportsOrder,E as default};
