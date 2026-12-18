import{b as t,r as g,i as v,R as a}from"./iframe-CFqLI1FY.js";import{R as u}from"./Row-Cz-kTwmN.js";import{C as s}from"./Column-CHlXdgxr.js";import{W as y}from"./WebsiteIcon-5uT_XV04.js";import{E as f}from"./EmailIcon-CnxIC_OG.js";import{P as S}from"./PhoneIcon-BW3kP9Da.js";const I=t.div`
  display: block;

  .striped-column {
    padding: ${e=>e.theme.theme_vars.spacingSizes.small};

    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
      padding: ${e=>e.theme.theme_vars.spacingSizes.large};
    }

    &:nth-of-type(even) {
      background-color: ${e=>e.theme.cardinal_name==="north"?e.theme.theme_vars.colours.white:e.theme.theme_vars.colours.action_light};
    }
  }
`,F=t.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  flex-grow: 1;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    flex-wrap: nowrap;
    justify-content: flex-end;
  }
`;t.div`
  position: relative;
  padding-top: 50%;
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.medium};
`;t.img`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
`;const L=t.a`
  display: block;
  padding: ${e=>e.theme.theme_vars.spacingSizes.small};
`;t.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;const q=t.a`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  flex-grow: 0;
  cursor: pointer;
  padding: ${e=>e.theme.theme_vars.spacingSizes.small} 0;
  margin-right: ${e=>e.theme.theme_vars.spacingSizes.medium};
  &:hover {
    ${e=>e.theme.linkStylesHover}
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus}
  }
  &:active {
    ${e=>e.theme.linkStylesActive}
  }

  svg {
    margin-right: ${e=>e.theme.theme_vars.spacingSizes.small};
  }
`,R=t.div``,T=t.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-grow: 1;
  flex-wrap: wrap;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    flex-wrap: nowrap;
    flex-grow: 0;
  }
`,V=t.div`
  min-width: 200px;
  margin-left: ${e=>e.theme.theme_vars.spacingSizes.medium};
`,W=t.div`
  position: relative;
  width: 100%;
  height: auto;
  padding-top: 70%;
`,A=t.img`
  position: absolute;
  width: 100%;
  height: auto;
  top: 0;
  left: 0;
`,C=t.div`
  display: flex;

  .striped-contacts {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: ${e=>e.theme.theme_vars.spacingSizes.medium};

    @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
      border-right: 1px solid
        ${e=>e.theme.cardinal_name==="north"?e.theme.theme_vars.colours.grey:e.theme.theme_vars.colours.action_light};
    }

    &:last-of-type {
      border: none;
    }
  }
`,o=t.div`
  display: flex;
  justify-content: center;
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.medium};
`,c=t.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  flex-grow: 1;
`,b=t.div``,_=t.div`
  font-weight: bold;
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.small};
  text-align: center;
`,x=t.a`
  display: block;
  padding: ${e=>e.theme.theme_vars.spacingSizes.small} 0;
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.small};
  text-align: center;
`,w=t.a`
  word-break: break-all;
  display: block;
  text-align: center;
  padding: ${e=>e.theme.theme_vars.spacingSizes.small} 0;
`,k=t.a`
  word-break: break-all;
  display: block;
  text-align: center;
  padding: ${e=>e.theme.theme_vars.spacingSizes.small} 0;
`,p=({website:e,email:i,contacts:l,websiteTitle:m})=>{const r=g.useContext(v);return a.createElement(C,{"data-testid":"ServiceContact"},a.createElement(u,{hasWrap:!1},e&&a.createElement(s,{small:"full",medium:"full",large:"auto",classes:"striped-contacts"},a.createElement(o,null,a.createElement(y,{colourFill:r.theme_vars.colours.black})),a.createElement(c,null,a.createElement(w,{href:e},m?`${m}`:e))),i&&a.createElement(s,{small:"full",medium:"full",large:"auto",classes:"striped-contacts"},a.createElement(o,null,a.createElement(f,{colourFill:r.theme_vars.colours.black})),a.createElement(c,null,a.createElement(k,{href:`mailto:${i}`},i))),l?.length>0&&a.createElement(s,{small:"full",medium:"full",large:"auto",classes:"striped-contacts"},a.createElement(o,null,a.createElement(S,{colourFill:r.theme_vars.colours.black})),a.createElement(c,null,l.map(n=>a.createElement(b,{key:n.id},n.name&&a.createElement(_,null,n.name),n.phones.map((d,h)=>a.createElement(x,{href:`tel:${d.number}`,key:h},d.number))))))))};try{p.displayName="ServiceContact",p.__docgenInfo={description:"",displayName:"ServiceContact",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/directory/ServiceContact/ServiceContact.tsx",methods:[],props:{email:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/directory/ServiceContact/ServiceContact.types.ts",name:"ServiceContactComponentProps"}],description:"The optional email address",name:"email",parent:{fileName:"nnc-design-system/src/library/directory/ServiceContact/ServiceContact.types.ts",name:"ServiceContactComponentProps"},required:!1,tags:{},type:{name:"string"}},website:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/directory/ServiceContact/ServiceContact.types.ts",name:"ServiceContactComponentProps"}],description:"The optional website address",name:"website",parent:{fileName:"nnc-design-system/src/library/directory/ServiceContact/ServiceContact.types.ts",name:"ServiceContactComponentProps"},required:!1,tags:{},type:{name:"string"}},websiteTitle:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/directory/ServiceContact/ServiceContact.types.ts",name:"ServiceContactComponentProps"}],description:"The optional website title (if provided, used as link text)",name:"websiteTitle",parent:{fileName:"nnc-design-system/src/library/directory/ServiceContact/ServiceContact.types.ts",name:"ServiceContactComponentProps"},required:!1,tags:{},type:{name:"string"}},contacts:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/directory/ServiceContact/ServiceContact.types.ts",name:"ServiceContactComponentProps"}],description:"An array of service contacts. May be empty.",name:"contacts",parent:{fileName:"nnc-design-system/src/library/directory/ServiceContact/ServiceContact.types.ts",name:"ServiceContactComponentProps"},required:!0,tags:{},type:{name:"ServiceContactProps[]"}}},tags:{}}}catch{}export{I as C,q as F,L as M,R as P,T as S,V as a,W as b,A as c,F as d,p as e};
