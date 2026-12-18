import{b as m,a as R,r as b,R as i}from"./iframe-CFqLI1FY.js";import{F as P}from"./FormButton-B6e2P04v.js";import{g as U,c as C}from"./cookies-eTrdNKtl.js";import{d as A}from"./dayjs.min-CgwRM6oG.js";const E=m.div`
  ${e=>e.theme.fontStyles}
  background-color: ${e=>e.theme.theme_vars.colours.grey_light};
  padding: ${e=>e.theme.theme_vars.spacingSizes.medium} 0;
  padding-bottom: 25px;
  width: 100%;
  display: block;
  box-sizing: border-box;
  position: sticky;
  z-index: 1;
`,Y=m.button`
  border: 0;
  background: transparent;
  padding: ${e=>`${e.theme.theme_vars.spacingSizes.medium} ${e.theme.theme_vars.spacingSizes.small}`};
  cursor: pointer;

  ${e=>e.theme.fontStyles}
  ${e=>e.theme.linkStyles}
      &:hover {
    ${e=>e.theme.linkStylesHover}
  }
  &:focus {
    ${e=>e.theme.linkStylesFocus}
  }
  &:active {
    ${e=>e.theme.linkStylesActive}
  }
`,_=m.div`
  display: ${e=>e.isInline?"grid":"block"};
  grid-template-columns: 1fr auto;
  align-items: baseline;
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
`,M=m.p`
  ${e=>e.theme.theme_vars.h3}
`,j=m.div`
  margin: ${e=>e.theme.theme_vars.spacingSizes.medium} 0;

  a {
    ${e=>e.theme.linkStyles}
    &:hover {
      ${e=>e.theme.linkStylesHover}
    }
    &:focus {
      ${e=>e.theme.linkStylesFocus}
    }
    &:active {
      ${e=>e.theme.linkStylesActive}
    } 
  }
`,q=m.div`
  display: flex;
  -webkit-flex-direction: row;
  -moz-flex-direction: row;
  -ms-flex-direction: row;
  flex-direction: row;
  align-items: flex-start;

  .button--primary {
    margin-right: 10px;
    line-height: 1.3;
    width: 50%;

    &:last-of-type {
      margin-right: 0;
      line-height: 1.3;
    }
  }

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.s}) {
    display: block;

    .button--primary {
      width: auto;
      &:last-of-type {
        line-height: 1.3;
      }
    }
  }

  @media screen and (min-width: ${e=>e.theme.theme_vars.breakpoints.m}) {
    display: block;

    .button--primary {
      width: auto;
      &:last-of-type {
        line-height: 1.3;
      }
    }
  }
`;var x={exports:{}},F=x.exports,H;function V(){return H||(H=1,(function(e,u){(function(d,f){e.exports=f()})(F,(function(){var d="minute",f=/[+-]\d\d(?::?\d\d)?/g,S=/([+-]|\d\d)/g;return function(O,g,l){var n=g.prototype;l.utc=function(t){var a={date:t,utc:!0,args:arguments};return new g(a)},n.utc=function(t){var a=l(this.toDate(),{locale:this.$L,utc:!0});return t?a.add(this.utcOffset(),d):a},n.local=function(){return l(this.toDate(),{locale:this.$L,utc:!1})};var T=n.parse;n.parse=function(t){t.utc&&(this.$u=!0),this.$utils().u(t.$offset)||(this.$offset=t.$offset),T.call(this,t)};var y=n.init;n.init=function(){if(this.$u){var t=this.$d;this.$y=t.getUTCFullYear(),this.$M=t.getUTCMonth(),this.$D=t.getUTCDate(),this.$W=t.getUTCDay(),this.$H=t.getUTCHours(),this.$m=t.getUTCMinutes(),this.$s=t.getUTCSeconds(),this.$ms=t.getUTCMilliseconds()}else y.call(this)};var w=n.utcOffset;n.utcOffset=function(t,a){var c=this.$utils().u;if(c(t))return this.$u?0:c(this.$offset)?w.call(this):this.$offset;if(typeof t=="string"&&(t=(function(h){h===void 0&&(h="");var $=h.match(f);if(!$)return null;var k=(""+$[0]).match(S)||["-",0,0],N=k[0],v=60*+k[1]+ +k[2];return v===0?0:N==="+"?v:-v})(t),t===null))return this;var o=Math.abs(t)<=16?60*t:t;if(o===0)return this.utc(a);var r=this.clone();if(a)return r.$offset=o,r.$u=!1,r;var s=this.$u?this.toDate().getTimezoneOffset():-1*this.utcOffset();return(r=this.local().add(o+s,d)).$offset=o,r.$x.$localOffset=s,r};var B=n.format;n.format=function(t){var a=t||(this.$u?"YYYY-MM-DDTHH:mm:ss[Z]":"");return B.call(this,a)},n.valueOf=function(){var t=this.$utils().u(this.$offset)?0:this.$offset+(this.$x.$localOffset||this.$d.getTimezoneOffset());return this.$d.valueOf()-6e4*t},n.isUTC=function(){return!!this.$u},n.toISOString=function(){return this.toDate().toISOString()},n.toString=function(){return this.toDate().toUTCString()};var D=n.toDate;n.toDate=function(t){return t==="s"&&this.$offset?l(this.format("YYYY-MM-DD HH:mm:ss:SSS")).toDate():D.call(this)};var p=n.diff;n.diff=function(t,a,c){if(t&&this.$u===t.$u)return p.call(this,t,a,c);var o=this.local(),r=l(t).local();return p.call(o,r,a,c)}}}))})(x)),x.exports}var I=V();const J=R(I),L=()=>{let e=new Date;e.setTime(e.getTime()+365*24*60*60*1e3);const u={bannerDismissed:!0,cookiesAccepted:!0,cookiesAcceptedConfirmationBanner:!1,cookieCreated:e.toUTCString()};document.cookie=`${C}=${JSON.stringify(u)};expires=${e.toUTCString()};path=/`,location.reload()},W=()=>{let e=new Date;e.setTime(e.getTime()+365*24*60*60*1e3);const u={bannerDismissed:!0,cookiesAccepted:!1,cookiesAcceptedConfirmationBanner:!1,cookieCreated:e.toUTCString()};document.cookie=`${C}=${JSON.stringify(u)};expires=${e.toUTCString()};path=/`},z=({title:e,paragraph:u,acceptButtonText:d,acceptConfirmationText:f="You've accepted all cookies.",rejectButtonText:S,rejectConfirmationText:O="You've rejected all cookies.",acceptCallback:g})=>{A.extend(J),b.useEffect(()=>{D()},[]);const[l,n]=b.useState(!1),[T,y]=b.useState(!1),[w,B]=b.useState(!1),D=()=>{let r=U(C);if(r==null)n(!0);else{var s=r.includes('"cookiesAccepted":true'),h=r.includes('"bannerDismissed":true'),$=r.includes('"cookiesAcceptedConfirmationBanner":true');if(h||n(!1),s&&!$){var k=JSON.parse(r);let N=A(k.cookieCreated).utc().subtract(1,"year");A().utc().diff(N,"milliseconds")<=6e4?B(!0):c()}s&&g()}},p=r=>{r===!0?L():(W(),n(!1),y(!0))},t=r=>{p(!1)},a=r=>{p(!0)},c=()=>{B(!1);let r=U(C);var s=JSON.parse(r);s.cookiesAcceptedConfirmationBanner=!0,document.cookie=`${C}=${JSON.stringify(s)};expires=${s.cookieCreated};path=/`},o=r=>{y(!1),c()};return i.createElement(i.Fragment,null,l&&i.createElement(E,{"data-testid":"CookieBanner"},i.createElement(_,null,i.createElement(M,null,e),i.createElement(j,null,u),i.createElement(q,null,i.createElement(P,{primary:!0,text:d,isDisabled:!0,onClick:a,size:"large"}),i.createElement(P,{primary:!0,text:S,isDisabled:!0,onClick:t,size:"large"})))),T&&i.createElement(E,{"data-testid":"CookieBannerRejected",id:"CookieBannerRejected"},i.createElement(_,{isInline:!0},i.createElement(j,null,O),i.createElement(Y,{onClick:o,"aria-controls":"CookieBannerRejected","aria-hidden":"false"},"Hide"))),w&&i.createElement(E,{"data-testid":"CookieBannerAccepted",id:"CookieBannerAccepted"},i.createElement(_,{isInline:!0},i.createElement(j,null,f),i.createElement(Y,{onClick:o,"aria-controls":"CookieBannerAccepted","aria-hidden":"false"},"Hide"))))};try{z.displayName="CookieBanner",z.__docgenInfo={description:"",displayName:"CookieBanner",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/structure/CookieBanner/CookieBanner.tsx",methods:[],props:{title:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/CookieBanner/CookieBanner.types.ts",name:"CookieBannerProps"}],description:"Title of cookie banner",name:"title",parent:{fileName:"nnc-design-system/src/library/structure/CookieBanner/CookieBanner.types.ts",name:"CookieBannerProps"},required:!0,tags:{},type:{name:"string"}},paragraph:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/CookieBanner/CookieBanner.types.ts",name:"CookieBannerProps"}],description:"Paragraph about cookies",name:"paragraph",parent:{fileName:"nnc-design-system/src/library/structure/CookieBanner/CookieBanner.types.ts",name:"CookieBannerProps"},required:!0,tags:{},type:{name:"ReactNode"}},acceptButtonText:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/CookieBanner/CookieBanner.types.ts",name:"CookieBannerProps"}],description:"Accept all button text",name:"acceptButtonText",parent:{fileName:"nnc-design-system/src/library/structure/CookieBanner/CookieBanner.types.ts",name:"CookieBannerProps"},required:!0,tags:{},type:{name:"string"}},acceptConfirmationText:{defaultValue:{value:"You've accepted all cookies."},declarations:[{fileName:"nnc-design-system/src/library/structure/CookieBanner/CookieBanner.types.ts",name:"CookieBannerProps"}],description:"Confirmation of acceptance text",name:"acceptConfirmationText",parent:{fileName:"nnc-design-system/src/library/structure/CookieBanner/CookieBanner.types.ts",name:"CookieBannerProps"},required:!1,tags:{},type:{name:"string"}},rejectButtonText:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/CookieBanner/CookieBanner.types.ts",name:"CookieBannerProps"}],description:"Reject all button text",name:"rejectButtonText",parent:{fileName:"nnc-design-system/src/library/structure/CookieBanner/CookieBanner.types.ts",name:"CookieBannerProps"},required:!0,tags:{},type:{name:"string"}},rejectConfirmationText:{defaultValue:{value:"You've rejected all cookies."},declarations:[{fileName:"nnc-design-system/src/library/structure/CookieBanner/CookieBanner.types.ts",name:"CookieBannerProps"}],description:"Confirmation of rejection text",name:"rejectConfirmationText",parent:{fileName:"nnc-design-system/src/library/structure/CookieBanner/CookieBanner.types.ts",name:"CookieBannerProps"},required:!1,tags:{},type:{name:"string"}},acceptCallback:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/structure/CookieBanner/CookieBanner.types.ts",name:"CookieBannerProps"}],description:"gets called on accept - lets you do extra things - like set the 🍪",name:"acceptCallback",parent:{fileName:"nnc-design-system/src/library/structure/CookieBanner/CookieBanner.types.ts",name:"CookieBannerProps"},required:!1,tags:{},type:{name:"Function"}}},tags:{}}}catch{}export{L as A,z as C};
