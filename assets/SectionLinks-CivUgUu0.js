import{b as s,R as t}from"./iframe-CFqLI1FY.js";import{H as d}from"./Heading-C1UXcmlm.js";import{L as u}from"./LazyImage-DILuNXlC.js";import{R as h}from"./Row-Cz-kTwmN.js";import{C as g}from"./Column-CHlXdgxr.js";const y=s.div``,k=s(d)`
  background: ${e=>e.theme.cardinal_name==="north"?e.theme.theme_vars.colours.grey:e.theme.theme_vars.colours.grey_light};
  padding: 10px 15px;
  width: 100%;
  margin-bottom: 15px;
  max-width: none !important;
  border-radius: ${e=>e.theme.theme_vars.border_radius};

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    width: 100%;
    margin-left: 0;
    margin-bottom: 25px;
  }
`,S=s.a`
  color: ${e=>e.theme.theme_vars.colours.black};
  text-decoration: none !important;
  display: block;
  padding: ${e=>e.theme.theme_vars.spacingSizes.medium};
  border-radius: ${e=>e.theme.theme_vars.border_radius};
  width: 100%;
  height: 100%;

  &:hover,
  &:focus {
    background: ${e=>e.theme.cardinal_name==="north"?e.theme.theme_vars.colours.grey+"7a":e.theme.theme_vars.colours.grey_light};

    p:first-of-type {
      color: ${e=>e.theme.theme_vars.colours.action_dark};
      text-decoration-style: dotted;
    }
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus}
  }
  &:active {
    transform: translate(3px);
    box-shadow: 0px -2px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset !important;
    -webkit-box-shadow: 0px -2px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset !important;
    -moz-box-shadow: 0px -2px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset !important;
  }
`,L=s.p`
  ${e=>e.theme.linkStyles}
  margin-top: 0;
  margin-bottom: 15px;

  &:hover {
    ${e=>e.theme.linkStylesHover}
  }
`,b=s.p`
  margin: 0;
  color: ${e=>e.theme.theme_vars.colours.black} !important;
  font-weight: 400;
`,n=s.span`
  position: relative;
  padding-top: 56.25%;
  width: 100%;
  display: block;
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.small};
  background: ${e=>e.$image?'url("'+e.$image+'") center center / cover no-repeat':""};
`;s.img`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
`;const r=({sectionTitle:e,displayTitle:a=!0,sectionSlug:o,pageLinksArray:c,hasImages:m=!1})=>t.createElement(y,{id:o,"data-testid":"SectionLinks"},a?t.createElement(k,{text:e}):t.createElement("br",null),t.createElement(h,{isList:!0},c.map((i,l)=>t.createElement(g,{isList:!0,small:"full",medium:"one-half",large:"one-third",key:l},t.createElement(S,{href:i.url,title:i.title},m&&t.createElement(t.Fragment,null,i.imageLarge?.trim()?t.createElement(u,{placeholder:i.imageSmall,src:i.imageLarge,visibilitySensorProps:{partialVisibility:!0}},p=>t.createElement(n,{$image:p,role:"img","aria-label":i.imageAltText})):t.createElement(n,null)),t.createElement(L,null,i.title),t.createElement(b,null,i.summary))))));try{r.displayName="SectionLinks",r.__docgenInfo={description:"Display a list of links for a section with optional images",displayName:"SectionLinks",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/SectionLinks/SectionLinks.tsx",methods:[],props:{sectionTitle:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/SectionLinks/SectionLinks.types.ts",name:"SectionLinksProps"}],description:"The title of the section",name:"sectionTitle",parent:{fileName:"nnc-design-system/src/library/structure/SectionLinks/SectionLinks.types.ts",name:"SectionLinksProps"},required:!0,tags:{},type:{name:"string"}},displayTitle:{defaultValue:{value:"true"},declarations:[{fileName:"nnc-design-system/src/library/structure/SectionLinks/SectionLinks.types.ts",name:"SectionLinksProps"}],description:"If there is only one section then do not display the title",name:"displayTitle",parent:{fileName:"nnc-design-system/src/library/structure/SectionLinks/SectionLinks.types.ts",name:"SectionLinksProps"},required:!1,tags:{},type:{name:"boolean"}},sectionSlug:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/SectionLinks/SectionLinks.types.ts",name:"SectionLinksProps"}],description:"A url slug for the section title",name:"sectionSlug",parent:{fileName:"nnc-design-system/src/library/structure/SectionLinks/SectionLinks.types.ts",name:"SectionLinksProps"},required:!0,tags:{},type:{name:"string"}},pageLinksArray:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/SectionLinks/SectionLinks.types.ts",name:"SectionLinksProps"}],description:"An array of page links that sit under this section",name:"pageLinksArray",parent:{fileName:"nnc-design-system/src/library/structure/SectionLinks/SectionLinks.types.ts",name:"SectionLinksProps"},required:!0,tags:{},type:{name:"PageLinkProp[]"}},hasImages:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/SectionLinks/SectionLinks.types.ts",name:"SectionLinksProps"}],description:"Should the section links have images",name:"hasImages",parent:{fileName:"nnc-design-system/src/library/structure/SectionLinks/SectionLinks.types.ts",name:"SectionLinksProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{r as S};
