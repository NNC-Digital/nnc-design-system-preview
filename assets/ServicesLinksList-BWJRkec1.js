import{b as r,g as a,r as n,i as _,R as t}from"./iframe-CFqLI1FY.js";import{C as S}from"./ChevronIcon-Db9VLGHT.js";import{H as E}from"./Heading-C1UXcmlm.js";import{H as P}from"./HeadingWithIconLink-CWNMP3wb.js";import{S as C}from"./ServicesLinksBoxed-UiaAFmsn.js";import{u as N}from"./UseLocalStorage-Bcfy-GnW.js";const B=e=>e.$hideHeader||e.$isBoxed?a`
      max-height: none;
      overflow: visible;
    `:a`
      max-height: 385px;
      overflow: hidden;
    `,V=r.div`
  ${e=>e.theme.fontStyles}
  ${B}

  &.open {
    max-height: none;
  }

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    max-height: none;
    margin-top: 15px;
  }
`,A=r.div`
  display: flex;
  -webkit-flex-direction: row;
  -moz-flex-direction: row;
  -ms-flex-direction: row;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
`,O=r.div`
  display: none;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    display: block;
    width: calc(33.333% - 21px);
    margin-bottom: 31px;
  }
`,H=r.div`
  padding-left: 76px;
`,z=a`
  // display: block;
  background: ${e=>e.theme.theme_vars.colours.white};
  background: ${e=>e.theme.theme_vars.colours.white}F2;
  border-radius: 3px;
  box-shadow: 0px -4px 0px 0px ${e=>e.theme.theme_vars.colours.action} inset,
    0px 4px 15px rgba(0, 0, 0, 0.11);
  -webkit-box-shadow: 0px -4px 0px 0px ${e=>e.theme.theme_vars.colours.action} inset,
    0px 4px 15px rgba(0, 0, 0, 0.11);
  -moz-box-shadow: 0px -4px 0px 0px ${e=>e.theme.theme_vars.colours.action} inset,
    0px 4px 15px rgba(0, 0, 0, 0.11);

  padding: 20px 15px;
  // width: calc(100% - 30px);
  // margin-bottom: 15px;

  &:hover {
    background: ${e=>e.theme.theme_vars.colours.white};
  }

  &:focus {
    ${e=>e.theme.linkStylesFocus};
    box-shadow: 0px -4px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset,
      0px 4px 15px rgba(0, 0, 0, 0.11);
    -webkit-box-shadow: 0px -4px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset,
      0px 4px 15px rgba(0, 0, 0, 0.11);
    -moz-box-shadow: 0px -4px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset,
      0px 4px 15px rgba(0, 0, 0, 0.11);
  }
  &:active {
    ${e=>e.theme.linkStylesActive};
    transform: translateY(3px);
    box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset,
      0px 4px 15px rgba(0, 0, 0, 0.11);
    -webkit-box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset,
      0px 4px 15px rgba(0, 0, 0, 0.11);
    -moz-box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset,
      0px 4px 15px rgba(0, 0, 0, 0.11);
  }

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    //width: calc(50% - 16px);
    //margin-bottom: 31px;
  }
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    width: calc(33.333% - 45px);
  }
`,I=(e,u)=>e.$oneCol?a`
      width: 100%;
      @media screen and (min-width: ${s=>`${s.theme.theme_vars.breakpointsVals.m}px`}) and (max-width: ${s=>`${s.theme.theme_vars.breakpointsVals.l+150}px`}) {
        width: 100%;
      }
      @media screen and (min-width: ${s=>s.theme.theme_vars.breakpoints.l}) {
        width: 100%;
      }
    `:a`
      @media screen and (min-width: ${s=>`${s.theme.theme_vars.breakpointsVals.m}px`}) and (max-width: ${s=>`${s.theme.theme_vars.breakpointsVals.l+150}px`}) {
        width: calc(50% - 16px);
      }
      @media screen and (min-width: ${s=>s.theme.theme_vars.breakpoints.l}) {
        width: calc(33.333% - 45px);
      }
    `,F=e=>{if(e.$hasBackground)return z},M=r.div`
  width: 100%;
  display: flex;
  -webkit-flex-direction: column;
  -moz-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  margin-bottom: 5px;

  @media screen and (min-width: ${e=>`${e.theme.theme_vars.breakpointsVals.m}px`}) and (max-width: ${e=>`${e.theme.theme_vars.breakpointsVals.l+150}px`}) {
    margin-bottom: 31px;
  }
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    //
  }

  &:hover,
  &:focus-within {
    .service-icon {
      display: none;
    }
    .service-icon-hover {
      display: block !important;
    }
  }
  ${F}

  ${I}
`,q=r.ul`
  display: none;
  margin: 0 !important;
  padding: 0 !important;
  list-style-type: none;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    display: block;
    padding-left: 20px !important;
  }
`,R=r.li`
  margin-bottom: 10px;
  padding: 0 !important;
  position: relative;
  left: 0;

  &:before {
    background: ${e=>e.theme.theme_vars.colours.grey} !important;
    margin-left: -15px;
    content: '';
    width: 7px;
    height: 7px;
    border-radius: 100%;
    position: absolute;
    left: 0;
    top: 10px;
  }

  &:last-of-type {
    margin-bottom: 0 !important;
  }
`,j=r.a`
  ${e=>e.theme.linkStyles}
  font-weight: 400 !important;
  text-decoration: none !important;
  padding: 5px 10px;

  &:hover {
    ${e=>e.theme.linkStylesHover}
    text-decoration: underline !important;
    text-decoration-style: dotted !important;
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus}
  }
  &:active {
    ${e=>e.theme.linkStylesActive}
  }
`,Q=r.div`
  text-align: center;
  margin-top: 30px;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    display: none;
  }
`,K=r.button`
  padding: 10px 15px;
  border: none;
  background: none;
  ${e=>e.theme.linkStyles}

  &:hover {
    cursor: pointer;
    ${e=>e.theme.linkStylesHover}
  }
  &:focus {
    outline: none;
    ${e=>e.theme.linkStylesFocus}
  }
  &:active {
    ${e=>e.theme.linkStylesActive}
  }
`,W=r.span`
  display: inline-block;
  margin-right: 15px;
  padding-left: 3px;
  vertical-align: middle;
`,Y=r.div`
  margin-bottom: 15px;

  h2 {
    margin-top: 0;
  }

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    display: flex;
    -webkit-flex-direction: row;
    -moz-flex-direction: row;
    -ms-flex-direction: row;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
    border-bottom: 1px solid ${e=>e.theme.theme_vars.colours.grey_dark};
    margin-bottom: 35px;

    h2 {
      margin-top: 30px;
    }
  }
`,D=r.div`
  margin-bottom: 15px;
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    text-align: right;
  }
`,p=r.button`
  background: transparent;
  border: 2px solid ${e=>e.theme.theme_vars.colours.action};
  box-shadow: 0px -2px 0px 0px ${e=>e.theme.theme_vars.colours.action} inset;
  -webkit-box-shadow: 0px -2px 0px 0px ${e=>e.theme.theme_vars.colours.action} inset;
  -moz-box-shadow: 0px -2px 0px 0px ${e=>e.theme.theme_vars.colours.action} inset;
  border-bottom: none;
  border-radius: ${e=>e.theme.theme_vars.border_radius};
  margin-top: 10px;
  margin-right: 10px;
  padding: ${e=>e.theme.theme_vars.spacingSizes.small};
  line-height: 1.5;
  font-size: 0.9em;
  cursor: pointer;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    margin-left: 10px;
    margin-right: 0px;
  }

  &:hover {
    background: ${e=>e.theme.theme_vars.colours.action_light};
  }

  &.chosen {
    cursor: default;
    border: none;
    box-shadow: none;
    color: ${e=>e.theme.theme_vars.colours.black};
    background: ${e=>e.theme.theme_vars.colours.focus};
    border: 2px solid ${e=>e.theme.theme_vars.colours.focus};
    border-bottom: none;
    &:focus {
      outline: none;
    }
  }
  &:focus:not(.chosen) {
    outline: none;
    border-color: transparent;
    background: ${e=>e.theme.theme_vars.colours.focus};
    color: ${e=>e.theme.theme_vars.colours.black};
    border-color: ${e=>e.theme.theme_vars.colours.focus};
    box-shadow: 0px -3px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
    -webkit-box-shadow: 0px -3px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
    -moz-box-shadow: 0px -3px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
  }
  &:active:not(.chosen) {
    transform: translateY(2px);
    border-color: transparent;
    background: ${e=>e.theme.theme_vars.colours.focus};
    color: ${e=>e.theme.theme_vars.colours.black};
    border-color: ${e=>e.theme.theme_vars.colours.focus};
    box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
    -webkit-box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
    -moz-box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
  }
`,g=({serviceLinksArray:e,hasBackground:u=!1,hideHeader:s=!1,oneCol:f=!1,serviceId:y="all-services",isBoxed:d=!1})=>{const L=n.useContext(_),[o,b]=n.useState(e),w=[...e].sort((i,x)=>i.title>x.title?1:-1),[c,v]=n.useState(!1),[h,l]=N(L.cardinal_name+"-savedOrder",0),[$,k]=n.useState(!0);return n.useEffect(()=>{h==="0"||h===0?(b(e),k(!0)):(b(w),k(!1))},[h]),t.createElement(t.Fragment,null,t.createElement(V,{id:y,className:c&&"open",$hideHeader:s,$isBoxed:d},!s&&t.createElement(Y,{"data-testid":"servicesLinksListHeader"},t.createElement(E,{text:"Council services"}),t.createElement(D,null,"Order services by",t.createElement("br",null),$?t.createElement(t.Fragment,null,t.createElement(p,{onClick:()=>l(0),tabIndex:"-1",className:"chosen",title:"Most used services selected","aria-label":"Order services by most used"},"Most used"),t.createElement(p,{onClick:()=>l(1),title:"Alphabetical services",name:"alphabetical services","aria-label":"Order services alphabetically"},"Alphabetical")):t.createElement(t.Fragment,null,t.createElement(p,{onClick:()=>l(0),title:"Most used services","aria-label":"Order services by most used"},"Most used"),t.createElement(p,{onClick:()=>l(1),tabIndex:"-1",className:"chosen",title:"Alphabetical services selected","aria-label":"Order services alphabetically"},"Alphabetical")))),d?t.createElement(C,{serviceLinksArray:o}):t.createElement(A,null,o.map((i,x)=>t.createElement(M,{$oneCol:f,key:x,$hasBackground:u},t.createElement(P,{title:i.title,iconKey:i.iconKey,link:i.url}),t.createElement(H,null,i.quickLinksArray?.length>0&&t.createElement(q,null,i.quickLinksArray.slice(0,3).map(m=>t.createElement(R,{key:m.title},t.createElement(j,{href:m.url,title:m.title},m.title))))))),o.length>1&&(o.length+1)%3===0&&t.createElement(O,null))),!d&&!s&&t.createElement(Q,null,t.createElement(K,{onClick:()=>v(!c)},t.createElement(W,null,t.createElement(S,{direction:c?"up":"down",colourFill:"#000000"})),"View ",c?"less":"more"," services")))};try{g.displayName="ServicesLinksList",g.__docgenInfo={description:"",displayName:"ServicesLinksList",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/ServicesLinksList/ServicesLinksList.tsx",methods:[],props:{serviceLinksArray:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/ServicesLinksList/ServicesLinksList.types.ts",name:"ServicesLinksListProps"}],description:"An array of all the top level service landing pages",name:"serviceLinksArray",parent:{fileName:"nnc-design-system/src/library/structure/ServicesLinksList/ServicesLinksList.types.ts",name:"ServicesLinksListProps"},required:!0,tags:{},type:{name:"PageLinkProp[]"}},hasBackground:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/ServicesLinksList/ServicesLinksList.types.ts",name:"ServicesLinksListProps"}],description:"Display a white background on each block",name:"hasBackground",parent:{fileName:"nnc-design-system/src/library/structure/ServicesLinksList/ServicesLinksList.types.ts",name:"ServicesLinksListProps"},required:!1,tags:{},type:{name:"boolean"}},hideHeader:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/ServicesLinksList/ServicesLinksList.types.ts",name:"ServicesLinksListProps"}],description:"Hide the header",name:"hideHeader",parent:{fileName:"nnc-design-system/src/library/structure/ServicesLinksList/ServicesLinksList.types.ts",name:"ServicesLinksListProps"},required:!1,tags:{},type:{name:"boolean"}},oneCol:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/ServicesLinksList/ServicesLinksList.types.ts",name:"ServicesLinksListProps"}],description:"Show everything in a single column",name:"oneCol",parent:{fileName:"nnc-design-system/src/library/structure/ServicesLinksList/ServicesLinksList.types.ts",name:"ServicesLinksListProps"},required:!1,tags:{},type:{name:"boolean"}},serviceId:{defaultValue:{value:"all-services"},declarations:[{fileName:"nnc-design-system/src/library/structure/ServicesLinksList/ServicesLinksList.types.ts",name:"ServicesLinksListProps"}],description:"Id of container",name:"serviceId",parent:{fileName:"nnc-design-system/src/library/structure/ServicesLinksList/ServicesLinksList.types.ts",name:"ServicesLinksListProps"},required:!1,tags:{},type:{name:"string"}},isBoxed:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/structure/ServicesLinksList/ServicesLinksList.types.ts",name:"ServicesLinksListProps"}],description:"Should the view be boxed",name:"isBoxed",parent:{fileName:"nnc-design-system/src/library/structure/ServicesLinksList/ServicesLinksList.types.ts",name:"ServicesLinksListProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{g as S};
