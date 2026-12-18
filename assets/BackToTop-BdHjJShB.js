import{b as r,r as t,i as p,R as s}from"./iframe-CFqLI1FY.js";import{C as h}from"./ChevronIcon-Db9VLGHT.js";const d=r.div`
  display: block;
`,u=r.button`
  display: ${e=>e.$visible?"inline-block":"none"};
  position: fixed;
  bottom: ${e=>e.theme.theme_vars.spacingSizes.medium};
  right: ${e=>e.theme.theme_vars.spacingSizes.medium};
  z-index: 2;
  background-color: ${e=>e.theme.theme_vars.colours.action};
  color: ${e=>e.theme.theme_vars.white};
  padding: ${e=>e.theme.theme_vars.spacingSizes.medium};
  font-weight: 700;
  border: 0;
  cursor: pointer;
  line-height: 1;
  font-family: ${e=>e.theme.theme_vars.fontstack};
  border-radius: ${e=>e.theme.theme_vars.border_radius};
  text-decoration: none !important;

  /* When larger than xl position button to be just outside the container */
  @media screen and (min-width: calc(${e=>e.theme.theme_vars.breakpoints.xl} + ${e=>e.theme.theme_vars.spacingSizes.medium})) {
    right: calc((100% - ${e=>e.theme.theme_vars.breakpoints.xl}) / 2);
  }

  &:hover {
    background-color: ${e=>e.theme.theme_vars.colours.action_dark};
  }
  &:focus {
    outline: none;
    color: ${e=>e.theme.theme_vars.colours.black} !important;
    background-color: ${e=>e.theme.theme_vars.colours.focus};
    box-shadow: 0px -3px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
  }
  &:active {
    transform: translateY(2px);
    color: ${e=>e.theme.theme_vars.colours.black} !important;
    background-color: ${e=>e.theme.theme_vars.colours.focus};
    box-shadow: 0px -1px 0px 0px ${e=>e.theme.theme_vars.colours.black} inset;
  }
`,a=({isActive:e=!1})=>{const n=t.useContext(p),[c,i]=t.useState(!1),l=()=>{const o=document.documentElement.scrollTop;i(o>300)},m=o=>{o.preventDefault(),window.scrollTo({top:0,behavior:"smooth"})};return t.useEffect(()=>{window.addEventListener("scroll",l)}),s.createElement(d,{"data-testid":"BackToTop"},e&&s.createElement(u,{onClick:m,$visible:c,"data-testid":"BackToTopButton",type:"button","aria-label":"Go to the top of the page"},s.createElement(h,{colourFill:n.theme_vars.colours.white,direction:"up"})))};try{a.displayName="BackToTop",a.__docgenInfo={description:"",displayName:"BackToTop",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/BackToTop/BackToTop.tsx",methods:[],props:{isActive:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/BackToTop/BackToTop.types.ts",name:"BackToTopProps"}],description:"Should the back to top button be displayed?",name:"isActive",parent:{fileName:"nnc-design-system/src/library/components/BackToTop/BackToTop.types.ts",name:"BackToTopProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{a as B};
