import{b as a,r as c,i as d,R as r}from"./iframe-CFqLI1FY.js";import{L as p}from"./LazyImage-DILuNXlC.js";const u=a.section`
  background: ${e=>e.theme.theme_vars.colours.black};
  overflow: ${e=>e.noPadding?"hidden":"visible"};
  padding-bottom: 0px;
`,g=a.div`
  font-family: ${e=>e.theme.theme_vars.fontstack};
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  margin-right: 15px;
  margin-left: 15px;
  overflow: hidden;
  flex-direction: column;
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    flex-direction: row;
  }
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    margin-right: 30px;
    margin-left: 30px;
  }
  @media screen and (min-width: calc(${e=>e.theme.theme_vars.breakpoints.l} + 60px)) {
    margin-right: auto;
    margin-left: auto;
    max-width: ${e=>e.theme.theme_vars.breakpoints.l};
  }
`,h=a.div`
  order: 1;
  flex-basis: 40%;
  padding-right: 40px;
  @media screen and (max-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    padding-right: 0;
    flex-basis: auto;
    padding-top: 20px;
    order: 2;
    > div {
      padding-bottom: 20px;
      width: 100%;
    }
  }
`,y=a.div`
  order: 2;
  flex-grow: 1;
  @media screen and (max-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    order: 1;
    flex-basis: 100%;
    width: 100%;
  }
`,f=a.div`
  transition: all 0.25s ease;
  background-image: url('${e=>e.$image}');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  width: 100%;
  height: 760px;
  @media screen and (max-width: ${e=>e.theme.theme_vars.breakpoints.l}) {
    background-size: cover;
    height: 350px;
  }
`,H=a.h1`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,t=({src:e,placeholder:i,alt:s,children:o,councilServices:n,searchSuggestions:b=[]})=>{const l=c.useContext(d);return r.createElement(r.Fragment,null,r.createElement(u,{"aria-label":"Memorial Hero"},r.createElement(H,null,l.full_name," Council"),r.createElement(g,null,r.createElement(h,null,o,n),r.createElement(y,null,r.createElement(p,{src:e,placeholder:i,visibilitySensorProps:{partialVisibility:!0}},m=>r.createElement(f,{$image:m,title:s}))))))};try{t.displayName="MemorialHero",t.__docgenInfo={description:"",displayName:"MemorialHero",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/MemorialHero/MemorialHero.tsx",methods:[],props:{src:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/MemorialHero/MemorialHero.types.ts",name:"MemorialHeroProps"}],description:"Full sized image",name:"src",parent:{fileName:"nnc-design-system/src/library/structure/MemorialHero/MemorialHero.types.ts",name:"MemorialHeroProps"},required:!0,tags:{},type:{name:"string"}},placeholder:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/MemorialHero/MemorialHero.types.ts",name:"MemorialHeroProps"}],description:"smaller version as a placeholder for lazy loading",name:"placeholder",parent:{fileName:"nnc-design-system/src/library/structure/MemorialHero/MemorialHero.types.ts",name:"MemorialHeroProps"},required:!0,tags:{},type:{name:"string"}},alt:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/MemorialHero/MemorialHero.types.ts",name:"MemorialHeroProps"}],description:"Alt text for hero",name:"alt",parent:{fileName:"nnc-design-system/src/library/structure/MemorialHero/MemorialHero.types.ts",name:"MemorialHeroProps"},required:!0,tags:{},type:{name:"string"}},children:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/MemorialHero/MemorialHero.types.ts",name:"MemorialHeroProps"}],description:"Pass through any children to be shown (condolence links)",name:"children",parent:{fileName:"nnc-design-system/src/library/structure/MemorialHero/MemorialHero.types.ts",name:"MemorialHeroProps"},required:!0,tags:{},type:{name:"ReactNode"}},councilServices:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/MemorialHero/MemorialHero.types.ts",name:"MemorialHeroProps"}],description:"Council services links section",name:"councilServices",parent:{fileName:"nnc-design-system/src/library/structure/MemorialHero/MemorialHero.types.ts",name:"MemorialHeroProps"},required:!0,tags:{},type:{name:"ReactNode"}},searchSuggestions:{defaultValue:{value:"[]"},declarations:[{fileName:"nnc-design-system/src/library/structure/MemorialHero/MemorialHero.types.ts",name:"MemorialHeroProps"}],description:"Search suggestions for the search bar",name:"searchSuggestions",parent:{fileName:"nnc-design-system/src/library/structure/MemorialHero/MemorialHero.types.ts",name:"MemorialHeroProps"},required:!1,tags:{},type:{name:"string[]"}}},tags:{}}}catch{}export{t as M};
