import{b as o,r as i,i as y,R as r}from"./iframe-CFqLI1FY.js";import{V as f}from"./style-helpers-BQae9wJ6.js";import{G as b}from"./logo-Dysb6v6D.js";import{N as x}from"./logo-Btv5BfQC.js";import{W as _}from"./logo-BgW_o_dB.js";import{L as v}from"./LazyImage-DILuNXlC.js";import{S as k}from"./Searchbar-CbhyKf91.js";import{P as w}from"./PromotedLinks-BCLT6qlP.js";const N=o.header`
  background: ${e=>e.noBackground?"transparent":e.theme.cardinal_name==="north"?e.theme.theme_vars.colours.grey_light+"7a":e.theme.theme_vars.colours.white};
`,P=o.div`
  font-family: ${e=>e.theme.theme_vars.fontstack};
  overflow: hidden;
  background: ${e=>e.theme.theme_vars.colours.action}5A;
  padding: 30px 0;
  padding-bottom: 15px;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    background-image: url('${e=>e.$image}');
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;

    &.loading {
      background-image: none;
    }
  }
  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    padding: 60px 0;
  }
  @media screen and (min-width: calc(${e=>e.theme.theme_vars.breakpoints.l} + 60px)) {
    margin-right: auto;
    margin-left: auto;
    padding: 90px 0;
    max-width: 1680px;
  }
`,E=o.div`
  ${e=>e.theme.fontStyles}
  margin-right: 15px;
  margin-left: 15px;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    margin-right: 30px;
    margin-left: 30px;
  }

  @media screen and (min-width: calc(${e=>e.theme.theme_vars.breakpoints.l} + 60px)) {
    margin-right: auto;
    margin-left: auto;
    max-width: ${e=>e.theme.theme_vars.breakpoints.l};
  }
`,$=o.h1`
  ${e=>f};
`,L=o.div`
  padding: 30px;
  background: ${e=>e.theme.theme_vars.colours.white};
  background: ${e=>e.theme.theme_vars.colours.white}F2;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.11);
  -webkit-box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.11);
  -moz-box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.11);
  border-radius: 5px;

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    max-width: calc(50% - 60px);
  }
`,S=o.p`
  color: ${e=>e.theme.theme_vars.colours.grey_dark};
`,T=o.div`
  svg {
    margin-top: -17px;
    max-width: 450px;
    width: 95%;
    height: auto;
  }
  &.black_logo {
    svg {
      fill: black !important;
      path {
        fill: black !important;
      }
    }
  }
`,V=o.div`
  img {
    margin-top: -45px;
    max-width: 520px;
    width: 100%;
    height: auto;
  }
`,q=o.p`
  margin-bottom: 20px;
  margin-top: -10px;
`,p=({topline:e,strapline:l,imagesArray:a,promotedLinksArray:c,searchSuggestions:u=[],showSearch:h=!0,imageOverrideLogo:n,imageOverrideLogoAltText:d})=>{const s=i.useContext(y),[t,g]=i.useState(999),m=s.theme_vars.theme_name==="Memorial theme North"||s.theme_vars.theme_name==="Memorial theme West";return i.useEffect(()=>{g(Math.floor(Math.random()*a.length))},[]),r.createElement(r.Fragment,null,r.createElement(N,null,r.createElement(v,{src:t!==999&&a[t].image1440x810?a[t].image1440x810:"",placeholder:t!==999&&a[t].image144x81?a[t].image144x81:"",visibilitySensorProps:{partialVisibility:!0}},H=>r.createElement(P,{className:t!==999?"loaded":"loading",$image:H,title:t!==999&&a[t].imageAltText?a[t].imageAltText:""},r.createElement(E,null,r.createElement(L,null,e&&r.createElement(S,null,e),r.createElement($,null,`${s.full_name} Council`),n&&!m&&r.createElement(V,null,r.createElement("img",{src:n,width:"520",height:"150",alt:d?.trim()?d:"Logo"})),(!n||m)&&r.createElement(T,{className:m?"black_logo":""},s.cardinal_name==="north"?r.createElement(x,null):s.cardinal_name==="west"?r.createElement(_,null):r.createElement(b,null)),l&&r.createElement(q,null,l),h&&r.createElement(k,{isLight:!0,isLarge:!0,placeholder:"Search the site",submitInfo:{postTo:"/search",params:{type:"search"}},suggestions:u,maximumMatchesShown:4})),c.length>0&&r.createElement(w,{promotedLinksArray:c}))))))};try{p.displayName="HomeHero",p.__docgenInfo={description:"The Hero that should appear at the top of the home page.",displayName:"HomeHero",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/HomeHero/HomeHero.tsx",methods:[],props:{topline:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/HomeHero/HomeHero.types.ts",name:"HomeHeroProps"}],description:"The line of text before the logo",name:"topline",parent:{fileName:"nnc-design-system/src/library/structure/HomeHero/HomeHero.types.ts",name:"HomeHeroProps"},required:!1,tags:{},type:{name:"string"}},imageOverrideLogo:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/HomeHero/HomeHero.types.ts",name:"HomeHeroProps"}],description:"URL of an alternative logo to override the preset ones (520 x 150 px)",name:"imageOverrideLogo",parent:{fileName:"nnc-design-system/src/library/structure/HomeHero/HomeHero.types.ts",name:"HomeHeroProps"},required:!1,tags:{},type:{name:"string"}},imageOverrideLogoAltText:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/HomeHero/HomeHero.types.ts",name:"HomeHeroProps"}],description:"Alt text for overridden logo",name:"imageOverrideLogoAltText",parent:{fileName:"nnc-design-system/src/library/structure/HomeHero/HomeHero.types.ts",name:"HomeHeroProps"},required:!1,tags:{},type:{name:"string"}},strapline:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/HomeHero/HomeHero.types.ts",name:"HomeHeroProps"}],description:"The line of text after the logo",name:"strapline",parent:{fileName:"nnc-design-system/src/library/structure/HomeHero/HomeHero.types.ts",name:"HomeHeroProps"},required:!1,tags:{},type:{name:"string"}},imagesArray:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/HomeHero/HomeHero.types.ts",name:"HomeHeroProps"}],description:"The images for the hero, minimum of one",name:"imagesArray",parent:{fileName:"nnc-design-system/src/library/structure/HomeHero/HomeHero.types.ts",name:"HomeHeroProps"},required:!0,tags:{},type:{name:"HeroImageProp[]"}},promotedLinksArray:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/HomeHero/HomeHero.types.ts",name:"HomeHeroProps"}],description:"The main promoted links, an array that should be from 1-4, preferably 3",name:"promotedLinksArray",parent:{fileName:"nnc-design-system/src/library/structure/HomeHero/HomeHero.types.ts",name:"HomeHeroProps"},required:!0,tags:{},type:{name:"PromotedLinkProp[]"}},searchSuggestions:{defaultValue:{value:"[]"},declarations:[{fileName:"nnc-design-system/src/library/structure/HomeHero/HomeHero.types.ts",name:"HomeHeroProps"}],description:"Array of suggestion strings for autocomplete search input",name:"searchSuggestions",parent:{fileName:"nnc-design-system/src/library/structure/HomeHero/HomeHero.types.ts",name:"HomeHeroProps"},required:!1,tags:{},type:{name:"string[]"}},showSearch:{defaultValue:{value:"true"},declarations:[{fileName:"nnc-design-system/src/library/structure/HomeHero/HomeHero.types.ts",name:"HomeHeroProps"}],description:"Whether to display the site search within the hero",name:"showSearch",parent:{fileName:"nnc-design-system/src/library/structure/HomeHero/HomeHero.types.ts",name:"HomeHeroProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{p as H};
