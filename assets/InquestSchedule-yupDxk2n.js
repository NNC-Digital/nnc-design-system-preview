import{b as g,R as e}from"./iframe-CFqLI1FY.js";import{H as m}from"./Heading-C1UXcmlm.js";import{R as O}from"./Row-Cz-kTwmN.js";import{C as k}from"./Column-CHlXdgxr.js";import{A as d}from"./Accordion-EAdwexS9.js";import{S as P}from"./SummaryList-B00niihy.js";var o=(t=>(t.Formal="formal",t.Hearing="inquest hearing",t.Opening="opening",t.PreInquest="pre-inquest review",t.Writing="writing",t))(o||{});const C=g.div`
  display: block;
  box-sizing: border-box;
`,p=g.div`
  display: flex;
  flex-direction: column;
  margin-bottom: ${t=>t.theme.theme_vars.spacingSizes.large};
`,N=g.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  flex-wrap: wrap;
`;g.div`
  flex-grow: 1;
  flex-shrink: 0;

  strong {
    display: block;
    &::first-letter {
      text-transform: capitalize;
    }
  }
`;const _=g.div`
  flex-grow: 1;
  h3 {
    display: block;
    &::first-letter {
      text-transform: capitalize;
    }
  }
`,w=t=>new Date(t).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).replace(",",""),G=t=>{const l=new Date(t),s=l.getHours(),f=l.getMinutes(),h=s===0?12:s>12?s-12:s,y=s<12?"am":"pm";return f===0?`${h}${y}`:`${h}:${f.toString().padStart(2,"0")}${y}`},H=t=>new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"}),x=({caseAppointments:t,title:l,error:s=!1})=>{const f=t.filter(n=>n.appointmentType.toLowerCase().includes(o.Hearing)),h=t.filter(n=>n.appointmentType.toLowerCase().includes(o.PreInquest)),y=t.filter(n=>n.appointmentType.toLowerCase().includes(o.Opening)),v=t.filter(n=>n.appointmentType.toLowerCase().includes(o.Writing)),T=t.filter(n=>n.appointmentType.toLowerCase().includes(o.Formal)),c=n=>n.reduce((a,r)=>{const i=new Date(r.startDateTime).toISOString().substring(0,10);return a[i]||(a[i]=[]),a[i].push(r),a},{}),S=c(f),q=c(h),D=c(y),b=c(v),E=c(T),u=n=>Object.keys(n).map(a=>({title:w(a),content:e.createElement(O,null,n[a].sort((r,I)=>new Date(r.startDateTime).getTime()-new Date(I.startDateTime).getTime()).map((r,I)=>{const i=[{term:"Name",detail:r.fullName},{term:"Died",detail:w(r.dateTimeOfDeath)+" at "+r.placeOfDeath+". Aged "+r.age+" years."},{term:"Court location",detail:r.courtroomFullAddress+"."},{term:"Coroner",detail:r.coroner+"."}];return r.endDateTime&&i.push({term:"End date",detail:H(r.endDateTime)+"."}),e.createElement(k,{small:"full",medium:"full",large:"full",key:I},e.createElement(N,null,e.createElement(_,null,e.createElement(P,{terms:i,hasBorders:!1,heading:G(r.startDateTime)}))))}))}));return e.createElement(C,{"data-testid":"InquestSchedule"},Object.keys(S).length>0&&e.createElement(p,null,e.createElement(m,{level:2,text:l}),e.createElement(d,{sections:u(S)})),Object.keys(D).length>0&&e.createElement(p,null,e.createElement(m,{level:2,text:"Inquest Openings"}),e.createElement(d,{sections:u(D)})),Object.keys(q).length>0&&e.createElement(p,null,e.createElement(m,{level:2,text:"Pre-inquest Review Hearings"}),e.createElement(d,{sections:u(q)})),Object.keys(b).length>0&&e.createElement(p,null,e.createElement(m,{level:2,text:"Inquests in Writing"}),e.createElement(d,{sections:u(b)})),Object.keys(E).length>0&&e.createElement(p,null,e.createElement(m,{level:2,text:"Formal Suspension Hearings"}),e.createElement(d,{sections:u(E)})),t.length===0&&e.createElement("div",null,e.createElement("p",null,"We can't find any results at the moment."),s?e.createElement("p",null," The information is currently unavailable."):e.createElement("p",null,"There are no inquests scheduled for next month.")))};try{x.displayName="InquestSchedule",x.__docgenInfo={description:"A table displaying a schedule of inquests",displayName:"InquestSchedule",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/slices/InquestSchedule/InquestSchedule.tsx",methods:[],props:{caseAppointments:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/InquestSchedule/InquestSchedule.types.ts",name:"InquestScheduleProps"}],description:"An array of Case Appointments",name:"caseAppointments",parent:{fileName:"nnc-design-system/src/library/slices/InquestSchedule/InquestSchedule.types.ts",name:"InquestScheduleProps"},required:!0,tags:{},type:{name:"CaseAppointmentProps[]"}},title:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/InquestSchedule/InquestSchedule.types.ts",name:"InquestScheduleProps"}],description:"The table title or caption",name:"title",parent:{fileName:"nnc-design-system/src/library/slices/InquestSchedule/InquestSchedule.types.ts",name:"InquestScheduleProps"},required:!0,tags:{},type:{name:"string"}},error:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/slices/InquestSchedule/InquestSchedule.types.ts",name:"InquestScheduleProps"}],description:"Was there an error fetching results",name:"error",parent:{fileName:"nnc-design-system/src/library/slices/InquestSchedule/InquestSchedule.types.ts",name:"InquestScheduleProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{x as I};
