import{b as r,R as t}from"./iframe-CFqLI1FY.js";const a=r.div`  
  display: inline-block;
  width: 80px;
  height: 80px;

  &:after {
    content: " ";
    display: block;
    width: 50px;
    height: 50px;
    margin: 8px;
    border-radius: 50%;
    border: 6px solid ${e=>e.theme.theme_vars.colours.action};
    border-color: ${e=>e.theme.theme_vars.colours.action} transparent ${e=>e.theme.theme_vars.colours.action} transparent;
    animation: lds-dual-ring 1.2s linear infinite;
  }

  @keyframes lds-dual-ring {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

`,n=()=>t.createElement(a,null);try{n.displayName="LoadingSpinner",n.__docgenInfo={description:"",displayName:"LoadingSpinner",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/LoadingSpinner/LoadingSpinner.tsx",methods:[],props:{},tags:{}}}catch{}export{n as L};
