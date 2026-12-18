import{b as l,r as c,R as i}from"./iframe-CFqLI1FY.js";import{B as I}from"./Button-ClbXDnhY.js";import{D as V}from"./DropDownSelect-C19A1s3o.js";const j=l.div`
  font-family: ${e=>e.theme.theme_vars.fontstack};
  color: ${e=>e.theme.theme_vars.colours.black};
`,A=l.div``,U=l.div`
  display: none;

  @media (max-width: 700px) {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 8px;
  }

  button {
    min-width: 44px;
    min-height: 44px;
    padding: 8px 12px;
    border: 1px solid ${e=>e.theme.theme_vars.colours.action};
    border-radius: 4px;
    background: ${e=>e.theme.theme_vars.colours.white};
    color: ${e=>e.theme.theme_vars.colours.action_dark};
    font: inherit;
    font-weight: 700;
    cursor: pointer;

    &:focus-visible {
      outline: 3px solid ${e=>e.theme.theme_vars.colours.focus};
      outline-offset: 2px;
    }

    &:disabled { opacity: 0.5; cursor: not-allowed; }
  }
`,O=l.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
`,W=l.fieldset`
  display: grid;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 6px;
  overflow-x: auto;
  margin: 18px 0 24px;
  padding: 0;
  border: 0;

  &:focus-visible {
    outline: 3px solid ${e=>e.theme.theme_vars.colours.focus};
    outline-offset: 2px;
  }

  legend {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
  }

  @media (max-width: 700px) {
    grid-template-columns: repeat(7, minmax(88px, 1fr));
    margin-bottom: 20px;
    padding: 3px 2px 8px;
  }
`,F=l.label`
  position: relative;
  display: flex;
  min-height: 72px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 8px 5px;
  border: 1px solid ${({$selected:e,theme:r})=>e?r.theme_vars.colours.action:r.theme_vars.colours.grey};
  border-radius: 4px;
  background: ${({$selected:e,theme:r})=>e?r.theme_vars.colours.action:r.theme_vars.colours.white};
  color: ${({$selected:e,theme:r})=>e?r.theme_vars.colours.white:r.theme_vars.colours.black};
  cursor: pointer;
  text-align: center;
  transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;

  input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
  }

  span { font-size: 14px; font-weight: 700; line-height: 1.25; }
  small {
    margin-top: 5px;
    color: ${({$selected:e,theme:r})=>e?r.theme_vars.colours.white:r.theme_vars.colours.grey_darkest};
    font-size: 12px;
    line-height: 1.2;
  }

  &:hover {
    border-color: ${e=>e.theme.theme_vars.colours.action};
    background: ${({$selected:e,theme:r})=>e?r.theme_vars.colours.action:r.theme_vars.colours.action_light};
    color: ${({$selected:e,theme:r})=>e?r.theme_vars.colours.white:r.theme_vars.colours.action};
  }

  &:focus-within {
    outline: 3px solid ${e=>e.theme.theme_vars.colours.focus};
    outline-offset: 2px;
  }
`,H=l.div`
  margin: 0 0 15px;
`,K=l.div`
  display: grid;
  gap: 10px;
  margin-top: 20px;
`,Y=l.article`
  display: grid;
  grid-template-columns: minmax(140px, 0.8fr) minmax(0, 1.3fr) auto;
  grid-template-rows: auto auto;
  align-items: center;
  gap: 2px 20px;
  padding: 14px 16px;
  border: 1px solid ${e=>e.theme.theme_vars.colours.grey};
  border-radius: 4px;
  border-left: 4px solid ${e=>e.theme.theme_vars.colours.action};
  background: ${e=>e.theme.theme_vars.colours.white};

  > a {
    display: inline-flex;
    width: 44px;
    height: 44px;
    align-items: center;
    justify-content: center;
    justify-self: end;
    box-sizing: border-box;
    padding: 0;

    svg { display: block; flex: 0 0 auto; }
  }

  &:hover { background: ${e=>e.theme.theme_vars.colours.action_light}; }

  @media (max-width: 700px) {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: auto auto auto;
    gap: 3px 12px;
    padding: 12px;

    > a { grid-column: 2; grid-row: 1 / span 3; }
  }
`,G=l.h5`
  grid-column: 1;
  grid-row: 1 / span 2;
  align-self: center;
  margin: 0;
  color: ${e=>e.theme.theme_vars.colours.action};
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;

  @media (max-width: 700px) { grid-row: 1; }
`,J=l.h6`
  grid-column: 2;
  grid-row: 1;
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  line-height: 1.35;

  @media (max-width: 700px) {
    grid-column: 1;
    grid-row: 2;
  }
`,Q=l.p`
  grid-column: 2;
  grid-row: 2;
  margin: 0 !important;
  color: ${e=>e.theme.theme_vars.colours.grey_darkest};
  font-size: 14px;
  line-height: 1.4;

  @media (max-width: 700px) {
    grid-column: 1;
    grid-row: 3;
  }
`,z=l.div`
  margin: 20px 0;
  padding: 18px 20px;
  border-left: 4px solid ${e=>e.theme.theme_vars.colours.action};
  background: ${e=>e.theme.theme_vars.colours.action_light};
  font-size: 14px;
`,X=l.ul`
  font-family: ${e=>e.theme.theme_vars.fontstack};
  display: grid;
  gap: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: none;
  margin: 18px 0 0;
  padding: 0;
  border-top: 1px solid ${e=>e.theme.theme_vars.colours.grey};
  list-style: none;

  && {
    width: 100%;
    max-width: none;
  }
`,Z=l.li`
  display: grid;
  position: static;
  width: 100%;
  box-sizing: border-box;
  grid-template-columns: 100px minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 12px;
  margin: 0;
  padding: 11px 8px;
  border-bottom: 1px solid ${e=>e.theme.theme_vars.colours.grey};
  list-style: none;

  time {
    color: ${e=>e.theme.theme_vars.colours.action_dark};
    font-weight: 700;
    white-space: nowrap;
  }
  strong { min-width: 0; overflow-wrap: anywhere; }

  > a {
    display: inline-flex;
    width: 44px;
    height: 44px;
    align-items: center;
    justify-content: center;
    justify-self: end;
    box-sizing: border-box;
    padding: 0;

    svg { display: block; flex: 0 0 auto; }
  }

  @media (max-width: 600px) {
    grid-template-columns: minmax(0, 1fr) 44px;
    grid-template-rows: auto auto;
    gap: 6px 12px;
    padding: 10px 4px;

    time { grid-column: 1; grid-row: 1; align-self: start; }
    strong {
      grid-column: 1 / -1;
      grid-row: 2;
      font-size: 16px;
      line-height: 1.4;
    }
    > a {
      grid-column: 2;
      grid-row: 1;
      justify-self: end;
    }
  }
`,ee=e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,T=e=>{const[r,a]=e.split(":"),n=Number(r);return`${n%12||12}:${a}${n>=12?"pm":"am"}`},k=e=>{const r=new Map;return e.forEach(a=>{const n=r.get(a.start)??[];n.push(a),r.set(a.start,n)}),Array.from(r,([a,n])=>({start:a,sessions:n}))},M=e=>{const[r,a]=c.useState(()=>new Date);return c.useEffect(()=>{if(e)return;const n=window.setInterval(()=>a(new Date),6e4);return()=>window.clearInterval(n)},[e]),e??r},R=({activities:e,defaultBookingUrl:r,sessions:a})=>{const n=a.find(({bookingUrl:p})=>p)?.bookingUrl??r;if(!n)return null;const b=`Book or check availability for ${e.join(", ")}. Opens in a new tab.`;return i.createElement(I,{url:n,title:b,"aria-label":b,size:"small",primary:!1,isExternal:!0},i.createElement("svg",{"aria-hidden":"true",focusable:"false",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},i.createElement("rect",{x:"3",y:"5",width:"18",height:"16",rx:"2"}),i.createElement("path",{d:"M16 3v4M8 3v4M3 11h18M8 15l2 2 4-4"})))},N=({days:e,defaultBookingUrl:r,emptyMessage:a="No sessions are available for this day.",initialDate:n,now:b})=>{const p=M(b),[m,h]=c.useState(n??e[0]?.date??""),[d,g]=c.useState("all"),x=`leisure-centre-day-${c.useId()}`,y=`leisure-centre-activity-${c.useId()}`,o=`leisure-centre-days-${c.useId()}`,u=c.useRef(null),[f,w]=c.useState({canScrollLeft:!1,canScrollRight:!1});c.useEffect(()=>{e.some(({date:t})=>t===m)||(h(e.find(({date:t})=>t===n)?.date??e[0]?.date??""),g("all"))},[e,n,m]);const _=e.find(({date:t})=>t===m),L=Array.from(new Set((_?.sessions??[]).map(({activity:t})=>t)));c.useEffect(()=>{const t=u.current;if(!t)return;const s=()=>{const E=t.scrollLeft>0,P=t.scrollLeft+t.clientWidth<t.scrollWidth-1;w(C=>C.canScrollLeft===E&&C.canScrollRight===P?C:{canScrollLeft:E,canScrollRight:P})};s(),t.addEventListener("scroll",s,{passive:!0}),window.addEventListener("resize",s);const v=typeof ResizeObserver>"u"?void 0:new ResizeObserver(s);return v?.observe(t),()=>{t.removeEventListener("scroll",s),window.removeEventListener("resize",s),v?.disconnect()}},[e.length]);const S=t=>{const s=u.current;s&&s.scrollBy({left:t*s.clientWidth*.75,behavior:"auto"})};c.useEffect(()=>{d!=="all"&&!L.includes(d)&&g("all")},[L,d]);const q=ee(p),B=`${String(p.getHours()).padStart(2,"0")}:${String(p.getMinutes()).padStart(2,"0")}`,$=[..._?.sessions??[]].filter(({activity:t,end:s})=>(d==="all"||t===d)&&(m!==q||s>B)).sort((t,s)=>t.start.localeCompare(s.start));return i.createElement(j,null,i.createElement(A,null,i.createElement(U,{role:"group","aria-label":"Browse timetable days"},i.createElement("button",{type:"button","aria-label":"Show previous timetable days","aria-controls":o,disabled:!f.canScrollLeft,onClick:()=>S(-1)},"‹ Previous"),i.createElement("button",{type:"button","aria-label":"Show next timetable days","aria-controls":o,disabled:!f.canScrollRight,onClick:()=>S(1)},"Next ›")),i.createElement(W,{ref:u,id:o,tabIndex:0,"aria-describedby":`${o}-help`},i.createElement("legend",null,"Choose a day"),i.createElement(O,{id:`${o}-help`},"Use the previous and next buttons to view more days."),e.map(({date:t,label:s,dateLabel:v})=>i.createElement(F,{key:t,$selected:m===t},i.createElement("input",{type:"radio",name:x,value:t,checked:m===t,onChange:()=>{h(t),g("all")}}),i.createElement("span",null,s),i.createElement("small",null,v))))),i.createElement(H,null,i.createElement(V,{key:m,id:y,label:"Activity",selected:d,options:[{title:"All Activities",value:"all"},...L.map(t=>({title:t,value:t}))],onChange:t=>g(t.target.value)})),$.length>0?i.createElement(K,{role:"region","aria-label":"Scheduled sessions"},$.map(t=>i.createElement(Y,{key:`${m}-${t.start}-${t.activity}`},i.createElement(G,null,T(t.start)," - ",T(t.end)),i.createElement(J,null,t.activity),t.location&&i.createElement(Q,null,t.location,t.instructor?` · ${t.instructor}`:""),i.createElement(R,{sessions:[t],activities:[t.activity],defaultBookingUrl:r})))):i.createElement(z,{role:"status"},a))},D=({sessions:e,defaultBookingUrl:r,emptyMessage:a="No upcoming sessions are available.",maxUpcomingSessions:n=3,now:b,ariaLabel:p="Upcoming sessions"})=>{const m=M(b),h=`${String(m.getHours()).padStart(2,"0")}:${String(m.getMinutes()).padStart(2,"0")}`,d=[...e].sort((o,u)=>o.start.localeCompare(u.start)),g=k(d.filter(({start:o,end:u})=>o<=h&&u>h)),x=k(d.filter(({start:o})=>o>h)),y=g.length>0?[...g,...x.slice(0,n)]:x.slice(0,n+1);return y.length===0?i.createElement(z,{role:"status"},a):i.createElement(X,{"aria-label":p},y.map(({start:o,sessions:u})=>{const f=u.map(({activity:w})=>w);return i.createElement(Z,{key:o},i.createElement("time",{dateTime:o},T(o)),i.createElement("strong",null,f.join(" · ")),i.createElement(R,{sessions:u,activities:f,defaultBookingUrl:r}))}))};try{N.displayName="LeisureCentreTimetable",N.__docgenInfo={description:"",displayName:"LeisureCentreTimetable",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",methods:[],props:{days:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetableProps"}],description:"",name:"days",parent:{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetableProps"},required:!0,tags:{},type:{name:"LeisureCentreTimetableDay[]"}},defaultBookingUrl:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetableProps"}],description:"",name:"defaultBookingUrl",parent:{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetableProps"},required:!1,tags:{},type:{name:"string"}},emptyMessage:{defaultValue:{value:"No upcoming sessions are available."},declarations:[{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetableProps"}],description:"",name:"emptyMessage",parent:{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetableProps"},required:!1,tags:{},type:{name:"ReactNode"}},initialDate:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetableProps"}],description:"",name:"initialDate",parent:{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetableProps"},required:!1,tags:{},type:{name:"string"}},now:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetableProps"}],description:"",name:"now",parent:{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetableProps"},required:!1,tags:{},type:{name:"Date"}}},tags:{}}}catch{}try{D.displayName="LeisureCentreTimetablePreview",D.__docgenInfo={description:"",displayName:"LeisureCentreTimetablePreview",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",methods:[],props:{sessions:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetablePreviewProps"}],description:"",name:"sessions",parent:{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetablePreviewProps"},required:!0,tags:{},type:{name:"LeisureCentreTimetableSession[]"}},defaultBookingUrl:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetablePreviewProps"}],description:"",name:"defaultBookingUrl",parent:{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetablePreviewProps"},required:!1,tags:{},type:{name:"string"}},emptyMessage:{defaultValue:{value:"No upcoming sessions are available."},declarations:[{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetablePreviewProps"}],description:"",name:"emptyMessage",parent:{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetablePreviewProps"},required:!1,tags:{},type:{name:"ReactNode"}},maxUpcomingSessions:{defaultValue:{value:"3"},declarations:[{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetablePreviewProps"}],description:"",name:"maxUpcomingSessions",parent:{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetablePreviewProps"},required:!1,tags:{},type:{name:"number"}},now:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetablePreviewProps"}],description:"",name:"now",parent:{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetablePreviewProps"},required:!1,tags:{},type:{name:"Date"}},ariaLabel:{defaultValue:{value:"Upcoming sessions"},declarations:[{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetablePreviewProps"}],description:"",name:"ariaLabel",parent:{fileName:"nnc-design-system/src/library/components/LeisureCentreTimetable/LeisureCentreTimetable.tsx",name:"LeisureCentreTimetablePreviewProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{N as L,D as a};
