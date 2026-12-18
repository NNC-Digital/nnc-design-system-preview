import{b as s,R as a}from"./iframe-CFqLI1FY.js";import"./style-helpers-BQae9wJ6.js";import{L as g}from"./LazyImage-DILuNXlC.js";import{C as t}from"./Column-CHlXdgxr.js";import{R as u}from"./Row-Cz-kTwmN.js";import{B as x}from"./Button-ClbXDnhY.js";import{H as y}from"./Heading-C1UXcmlm.js";import{C as S}from"./CustomSearch-Df18Ttde.js";const c=s.div`
  padding: 0;
  margin: ${e=>e.theme.theme_vars.spacingSizes.medium} 0;
  ${e=>e.theme.fontStyles}

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    background: url('${e=>e.$image}') no-repeat center center;
    background-size: cover;
    padding-top: ${e=>e.$image?"8rem":0};
    padding-bottom: ${e=>e.$image?"8rem":0};
    padding-left: ${e=>e.$image?e.theme.theme_vars.spacingSizes.x_large:0};
    padding-right: ${e=>e.$image?e.theme.theme_vars.spacingSizes.x_large:0};
  }

  h2 {
    text-align: center;
  }
`,f=s.div`
  height: 100%;
  display: flex;
  align-items: flex-end;

  a {
    width: 100%;
    height: 2.28rem;
    padding: 12px !important;
    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
      height: 2.6rem;
    }
  }
`,B=s.div`
  background-color: ${e=>e.theme.cardinal_name==="west"?e.theme.theme_vars.colours.grey_light:e.theme.theme_vars.colours.white};
  padding: ${e=>e.theme.theme_vars.spacingSizes.small};
  box-shadow: 1px 1px 5px 1px rgba(0, 0, 0, 0.2);
  border-radius: ${e=>e.theme.theme_vars.border_radius};

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    padding: ${e=>e.theme.theme_vars.spacingSizes.large};
    max-width: ${e=>e.theme.theme_vars.breakpoints.m};
    margin: 0 auto;
  }
`,h=({customSearch:e,imageSmall:i,imageLarge:n,imageAltText:l,searchBoxLink:r,searchBoxLinkIsPrimary:d=!0,title:m})=>{const o=a.createElement(B,null,a.createElement(u,null,m&&a.createElement(t,{small:"full",medium:"full",large:"full"},a.createElement(y,{text:m,level:2})),a.createElement(t,{small:"full",medium:"full",large:r?"two-thirds":"full"},a.createElement(S,{...e})),r&&a.createElement(t,{small:"full",medium:"full",large:"one-third"},a.createElement(f,null,a.createElement(x,{text:r.title,url:r.url,primary:d})))));return a.createElement(a.Fragment,null,n&&i?a.createElement(a.Fragment,null,a.createElement(g,{src:n,placeholder:i,visibilitySensorProps:{partialVisibility:!0}},p=>a.createElement(c,{$image:p,"data-testid":"SearchBox"},o)),l&&a.createElement("span",{role:"img","aria-label":l})):a.createElement(c,{"data-testid":"SearchBox"},o))};try{h.displayName="SearchBox",h.__docgenInfo={description:"",displayName:"SearchBox",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/slices/SearchBox/SearchBox.tsx",methods:[],props:{customSearch:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/SearchBox/SearchBox.types.ts",name:"SearchBoxProps"}],description:"The Custom Search sub-component props",name:"customSearch",parent:{fileName:"nnc-design-system/src/library/slices/SearchBox/SearchBox.types.ts",name:"SearchBoxProps"},required:!0,tags:{},type:{name:"CustomSearchProps"}},imageLarge:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/SearchBox/SearchBox.types.ts",name:"SearchBoxProps"}],description:"URL of the hero image (min 400pix high)",name:"imageLarge",parent:{fileName:"nnc-design-system/src/library/slices/SearchBox/SearchBox.types.ts",name:"SearchBoxProps"},required:!1,tags:{},type:{name:"string"}},imageSmall:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/SearchBox/SearchBox.types.ts",name:"SearchBoxProps"}],description:"URL of the a smaller version of the image for lazy loading",name:"imageSmall",parent:{fileName:"nnc-design-system/src/library/slices/SearchBox/SearchBox.types.ts",name:"SearchBoxProps"},required:!1,tags:{},type:{name:"string"}},imageAltText:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/SearchBox/SearchBox.types.ts",name:"SearchBoxProps"}],description:"Optional alt text for the image - ideally the image should be decorative only and not require a long description",name:"imageAltText",parent:{fileName:"nnc-design-system/src/library/slices/SearchBox/SearchBox.types.ts",name:"SearchBoxProps"},required:!1,tags:{},type:{name:"string"}},searchBoxLink:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/SearchBox/SearchBox.types.ts",name:"SearchBoxProps"}],description:"Optional call to action link",name:"searchBoxLink",parent:{fileName:"nnc-design-system/src/library/slices/SearchBox/SearchBox.types.ts",name:"SearchBoxProps"},required:!1,tags:{},type:{name:"SearchBoxLinkProps"}},searchBoxLinkIsPrimary:{defaultValue:{value:"true"},declarations:[{fileName:"nnc-design-system/src/library/slices/SearchBox/SearchBox.types.ts",name:"SearchBoxProps"}],description:"Is the search box link primary (true) or secondary (false)",name:"searchBoxLinkIsPrimary",parent:{fileName:"nnc-design-system/src/library/slices/SearchBox/SearchBox.types.ts",name:"SearchBoxProps"},required:!1,tags:{},type:{name:"boolean"}},title:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/SearchBox/SearchBox.types.ts",name:"SearchBoxProps"}],description:"Optional title",name:"title",parent:{fileName:"nnc-design-system/src/library/slices/SearchBox/SearchBox.types.ts",name:"SearchBoxProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{h as S};
