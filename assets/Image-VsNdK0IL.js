import{b as s,g as t,R as a}from"./iframe-CFqLI1FY.js";import{L as c}from"./LazyImage-DILuNXlC.js";const p=s.figure`
  display: block;
  background: ${e=>e.theme.cardinal_name==="north"?e.theme.theme_vars.colours.white:e.theme.theme_vars.colours.grey_light};
  border-bottom: 1px solid ${e=>e.theme.theme_vars.colours.grey};
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.medium};
  margin-top: ${e=>e.theme.theme_vars.spacingSizes.medium};
  float: none;
  width: 100%;
  margin-right: 0;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    float: ${e=>e.$wrapText===!0?"left":"none"};
    width: ${e=>e.$wrapText===!0?"30%":"100%"};
    margin-right: ${e=>e.$wrapText===!0?"1.5rem":"0"};
  }
`,d=e=>{switch(e.$ratio){case"4by3":return t`
        padding-top: 75%;
      `;case"4by1":return t`
        padding-top: 25%;
      `;case"16by9":return t`
        padding-top: 56.25%;
      `;default:return t`
        padding-top: 56.25%;
      `}},y=s.div`
  position: relative;
  ${d}
`,u=s.img`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`,I=s.figcaption`
  ${e=>e.theme.fontStyles};
  font-size: 0.9rem !important;
  color: ${e=>e.theme.theme_vars.colours.black};
  padding: 15px;
`,i=({imageSmall:e,imageLarge:n,imageAltText:m,ratio:l="4by3",caption:r,wrapText:g})=>a.createElement(p,{"data-testid":"Image",$wrapText:g},a.createElement(y,{"data-testid":"ImageContainer",$ratio:l},a.createElement(c,{placeholder:e,src:n,visibilitySensorProps:{partialVisibility:!0}},o=>a.createElement(u,{src:o,alt:m}))),r?.trim()&&a.createElement(I,null,r));try{i.displayName="Image",i.__docgenInfo={description:`Responsive image slice component that allows 4 by 3 or 16 by 9 images
with an optional caption.`,displayName:"Image",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/slices/Image/Image.tsx",methods:[],props:{imageLarge:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Image/Image.types.ts",name:"ImageProps"}],description:"The large image url",name:"imageLarge",parent:{fileName:"nnc-design-system/src/library/slices/Image/Image.types.ts",name:"ImageProps"},required:!0,tags:{},type:{name:"string"}},imageSmall:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Image/Image.types.ts",name:"ImageProps"}],description:"The small image url",name:"imageSmall",parent:{fileName:"nnc-design-system/src/library/slices/Image/Image.types.ts",name:"ImageProps"},required:!0,tags:{},type:{name:"string"}},imageAltText:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Image/Image.types.ts",name:"ImageProps"}],description:"The image alt text to describe the image",name:"imageAltText",parent:{fileName:"nnc-design-system/src/library/slices/Image/Image.types.ts",name:"ImageProps"},required:!1,tags:{},type:{name:"string"}},ratio:{defaultValue:{value:"4by3"},declarations:[{fileName:"nnc-design-system/src/library/slices/Image/Image.types.ts",name:"ImageProps"}],description:"The image ratio, either '4by3' or '16by9'",name:"ratio",parent:{fileName:"nnc-design-system/src/library/slices/Image/Image.types.ts",name:"ImageProps"},required:!1,tags:{},type:{name:"string"}},caption:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Image/Image.types.ts",name:"ImageProps"}],description:"The optional image caption that goes under the image",name:"caption",parent:{fileName:"nnc-design-system/src/library/slices/Image/Image.types.ts",name:"ImageProps"},required:!1,tags:{},type:{name:"string"}},wrapText:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/Image/Image.types.ts",name:"ImageProps"}],description:"Set to true to have following text wrap against image",name:"wrapText",parent:{fileName:"nnc-design-system/src/library/slices/Image/Image.types.ts",name:"ImageProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{i as I};
