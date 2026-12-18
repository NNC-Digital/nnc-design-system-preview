import{b as n,r as v,R as t}from"./iframe-CFqLI1FY.js";import{I as E}from"./Input-Bp2OeEP5.js";import{D as m}from"./DynamicIcon-BiQ-AOsi.js";import{H as h}from"./Heading-C1UXcmlm.js";import{d as c}from"./dayjs.min-CgwRM6oG.js";const R=n.div`
  display: block;
`,Y=n.label`
  margin-bottom: 5px;
  font-weight: bold;
`,_=n.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  max-width: 100% !important;
`,b=n.li`
  display: block;
  width: 100%;
  margin-left: 0;
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.medium} !important;
  padding: ${e=>`${e.theme.theme_vars.spacingSizes.small} ${e.theme.theme_vars.spacingSizes.medium}`};
  left: 0;
  box-shadow: 1px 1px 5px 1px rgba(0, 0, 0, 0.2);
  border-radius: ${e=>e.theme.theme_vars.border_radius};
  background-color: ${e=>e.theme.cardinal_name==="west"?e.theme.theme_vars.colours.grey_light+"7a":e.theme.theme_vars.colours.white};

  h3 {
    margin-top: ${e=>e.theme.theme_vars.spacingSizes.medium} !important;
  }
`,d=n.div`
  display: flex;
  flex-wrap: nowrap;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  margin-bottom: ${e=>e.theme.theme_vars.spacingSizes.small};

  &:last-of-type {
    margin-bottom: 0;
  }

  & span svg {
    vertical-align: middle;
  }
`,u=n.div`
  padding-left: ${e=>e.theme.theme_vars.spacingSizes.small};
`,g=n.p`
  padding: ${e=>e.theme.theme_vars.spacingSizes.small} 0;
`,M=n.a`
  color: ${e=>e.theme.theme_vars.colours.action};
  text-decoration: underline;

  &:hover {
    text-decoration: none;
  }

  &:focus {
    outline: 3px solid ${e=>e.theme.theme_vars.colours.focus};
    outline-offset: 0;
    background-color: ${e=>e.theme.theme_vars.colours.focus};
    color: ${e=>e.theme.theme_vars.colours.black};
    text-decoration: none;
  }

  &:visited {
    color: ${e=>e.theme.theme_vars.colours.action_dark};
  }

  h3 {
    color: inherit;
  }
`,w=({roadworks:e,title:y})=>{const[f,p]=v.useState(e),i=r=>r?.endsWith(".")?r.slice(0,-1):r,k=r=>{const s=r.target.value.toLowerCase();if(s!=""){const o=e.filter(a=>a.description.toLowerCase().includes(s)||a.detailedLocation.toLocaleLowerCase().includes(s)||a.trafficManagement.toLowerCase().includes(s));p(o)}else p(e)},l=r=>r.format("HH:mm")==="00:00"?"midnight":r.format("HH:mm")==="12:00"?"midday":r.format("mm")==="00"?r.format("ha"):r.format("h:mma"),L=(r,s)=>{if(s){const o=c(s),a=c(r);return a.format("YYYY-MM-DD")===o.format("YYYY-MM-DD")?a.format("HH:mm")==="00:00"&&o.format("HH:mm")==="23:59"?`${a.format("dddd D MMMM YYYY")} - all day`:`${a.format("dddd D MMMM YYYY")} at ${l(a)} to ${l(o)}`:`${a.format("dddd D MMMM YYYY")} at ${l(a)} to ${o.format("dddd D MMMM YYYY")} at ${l(o)}`}else return c(r).format("dddd D MMMM YYYY")+" at "+l(c(r))};return t.createElement(R,{"data-testid":"RoadworksList"},t.createElement(h,{level:2,text:y}),t.createElement(Y,{htmlFor:"roadworksSearch"},"Search roadworks"),t.createElement(E,{id:"roadworksSearch",name:"roadworksSearch",type:"text",placeholder:"Enter a search term",maxLength:255,onChange:k,isFullWidth:!0}),t.createElement(_,null,f.map((r,s)=>{const o=new Date(r.startTime),a=new Date(r.endTime);return t.createElement(b,{key:s},t.createElement(d,null,t.createElement(m,{icon:"mappin"}),t.createElement(u,null,r.urlLinkAddress?t.createElement(M,{href:r.urlLinkAddress,target:"_blank",rel:"noopener noreferrer"},t.createElement(h,{text:i(r.detailedLocation),level:3})):t.createElement(h,{text:i(r.detailedLocation),level:3}))),t.createElement(d,null,t.createElement(m,{icon:"events"}),t.createElement(u,null,t.createElement("span",null,L(o,a)))),t.createElement(d,null,t.createElement(m,{icon:"roadworks"}),t.createElement(u,null,t.createElement("span",null,i(r.description)))),t.createElement(d,null,t.createElement(m,{icon:"bollard"}),t.createElement(u,null,t.createElement("span",null,i(r.trafficManagement)))))})),e.length>0&&f.length===0&&t.createElement(g,null,"We couldn't find any results for your search term. Please try a different search."),e.length==0&&t.createElement(g,null,"Sorry, we're not able to find any results at the moment. Please try again later."))};try{w.displayName="RoadworksList",w.__docgenInfo={description:"A filterable list of roadworks",displayName:"RoadworksList",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/slices/RoadworksList/RoadworksList.tsx",methods:[],props:{roadworks:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/RoadworksList/RoadworksList.types.ts",name:"RoadworksListProps"}],description:"A list of roadworks",name:"roadworks",parent:{fileName:"nnc-design-system/src/library/slices/RoadworksList/RoadworksList.types.ts",name:"RoadworksListProps"},required:!0,tags:{},type:{name:"Roadwork[]"}},title:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/RoadworksList/RoadworksList.types.ts",name:"RoadworksListProps"}],description:"The title tag",name:"title",parent:{fileName:"nnc-design-system/src/library/slices/RoadworksList/RoadworksList.types.ts",name:"RoadworksListProps"},required:!0,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{w as R};
