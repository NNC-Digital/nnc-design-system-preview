import{b as i,R as r,r as a,i as o}from"./iframe-CFqLI1FY.js";import{C as n}from"./Column-CHlXdgxr.js";import{R as s}from"./Row-Cz-kTwmN.js";import{S as l}from"./Icon-CHtF9ILy.js";import{S as m}from"./Icon-Bvt20FQV.js";import{S as d}from"./Icon-Dup9b4z0.js";import{S as u}from"./Icon-vnR5dP2W.js";import{S}from"./Icon-CJSOExp7.js";const p=i.div`
  display: flex;
  overflow: hidden;

  .striped-socials {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: ${e=>e.theme.theme_vars.spacingSizes.medium};
    box-shadow: 0.5px 0.5px 0 0.5px
      ${e=>e.theme.cardinal_name==="north"?e.theme.theme_vars.colours.grey:e.theme.theme_vars.colours.action_light};
  }
`,f=i.div`
  display: flex;
  justify-content: center;
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.medium};
`,v=i.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  flex-grow: 1;
`,y=i.a`
  word-break: break-all;
  display: block;
  text-align: center;
`,c=({profiles:e})=>r.createElement(p,{"data-testid":"ServiceSocialLinks"},r.createElement(s,null,e?.map(t=>r.createElement(n,{key:t.id,small:"full",medium:"one-half",large:"one-third",classes:"striped-socials"},r.createElement(f,null,k(t)),r.createElement(v,null,r.createElement(y,{href:t.link},t.name)))))),k=e=>{const t=a.useContext(o);switch(e.social_network){case"facebook":return r.createElement(l,{colourFill:t.theme_vars.colours.black});case"instagram":return r.createElement(m,{colourFill:t.theme_vars.colours.black});case"linkedin":return r.createElement(d,{colourFill:t.theme_vars.colours.black});case"twitter":return r.createElement(u,{colourFill:t.theme_vars.colours.black});case"youtube":return r.createElement(S,{colourFill:t.theme_vars.colours.black})}};try{c.displayName="ServiceSocialLinks",c.__docgenInfo={description:"",displayName:"ServiceSocialLinks",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/directory/ServiceSocialLinks/ServiceSocialLinks.tsx",methods:[],props:{profiles:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/directory/ServiceSocialLinks/ServiceSocialLinks.types.ts",name:"ServiceSocialLinksProps"}],description:"An array of social links",name:"profiles",parent:{fileName:"nnc-design-system/src/library/directory/ServiceSocialLinks/ServiceSocialLinks.types.ts",name:"ServiceSocialLinksProps"},required:!1,tags:{},type:{name:"SocialProfile[]"}}},tags:{}}}catch{}export{c as S};
