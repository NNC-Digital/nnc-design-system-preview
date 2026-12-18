import{b as t,r as m,R as o}from"./iframe-CFqLI1FY.js";import{I as c}from"./DownloadFileIcon-c99meeHV.js";const d=t.div`
  ${e=>e.theme.fontStyles}
  max-width: 725px;
  &:not(:first-child) {
    a {
      margin-top: 15px;
      border-top: 1px solid ${e=>e.theme.theme_vars.colours.grey_dark}80;
      padding-top: 15px;
    }
  }
`,p=t.a`
  margin-bottom: 15px;
  display: block;
  width: 100%;
  position: relative;
  min-width: 300px;

  svg {
    margin-right: 10px;
    vertical-align: top;
    margin-left: 5px;
    margin-top: 5px;
    g {
      fill: ${e=>e.theme.theme_vars.colours.grey_dark};
    }
  }

  &:hover {
    .file-title {
      color: ${e=>e.theme.theme_vars.colours.action};
    }
    .file-details {
      transform: translate(3px, 0px);
    }
    svg {
      g {
        fill: ${e=>e.theme.theme_vars.colours.action};
      }
    }
  }

  &:focus {
    outline: none;
    background: ${e=>e.theme.theme_vars.colours.focus};
    box-shadow: 0px 0px 0px 3px ${e=>e.theme.theme_vars.colours.focus},
      0px 3px 0px 3px ${e=>e.theme.theme_vars.colours.black};
    svg {
      g {
        fill: ${e=>e.theme.theme_vars.colours.black};
      }
    }
  }
  &:active {
    transform: translateY(2px);
    box-shadow: 0px 0px 0px 3px ${e=>e.theme.theme_vars.colours.focus},
      0px 1px 0px 3px ${e=>e.theme.theme_vars.colours.black};
  }
`,f=t.div`
  display: inline-block;
  max-width: calc(100% - 45px);
  transition: transform 0.3s;
`,h=t.p`
  display: block;
  color: ${e=>e.theme.theme_vars.colours.action};
  font-weight: 700;
  margin-bottom: 0 !important;
`,u=t.span`
  color: ${e=>e.theme.theme_vars.colours.black};
  margin-right: 5px;
  font-weight: 400 !important;
  font-size: ${e=>e.theme.theme_vars.fontSizes.extra_small};
`,w=t.span`
  color: ${e=>e.theme.theme_vars.colours.black};
  font-size: ${e=>e.theme.theme_vars.fontSizes.extra_small};
  font-weight: 400 !important;
`,n=({title:e,type:a,url:s,size:r,archived:i=!1,...y})=>{const[g,l]=m.useState(!1);return o.createElement(d,{"data-testid":"FileDownload"},o.createElement(p,{href:s,download:!0,onMouseEnter:()=>l(!0),onMouseLeave:()=>l(!1),rel:i?"archived":""},o.createElement(c,null),o.createElement(f,{className:"file-details"},o.createElement(h,{className:"file-title"},e),o.createElement(u,null,a=="Microsoft Office - OOXML - Word Document"?"Word Document":a=="Adobe Portable Document Format"||a=="application/pdf"?"PDF":a),o.createElement(w,null,r))))};try{n.displayName="FileDownload",n.__docgenInfo={description:"A styled file download link",displayName:"FileDownload",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/FileDownload/FileDownload.tsx",methods:[],props:{title:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/FileDownload/FileDownload.types.ts",name:"FileDownloadProps"}],description:"The title of the file, not including the file extension",name:"title",parent:{fileName:"nnc-design-system/src/library/components/FileDownload/FileDownload.types.ts",name:"FileDownloadProps"},required:!0,tags:{},type:{name:"string"}},type:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/FileDownload/FileDownload.types.ts",name:"FileDownloadProps"}],description:"The type of file",name:"type",parent:{fileName:"nnc-design-system/src/library/components/FileDownload/FileDownload.types.ts",name:"FileDownloadProps"},required:!0,tags:{},type:{name:"string"}},url:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/FileDownload/FileDownload.types.ts",name:"FileDownloadProps"}],description:"A URL to download the file",name:"url",parent:{fileName:"nnc-design-system/src/library/components/FileDownload/FileDownload.types.ts",name:"FileDownloadProps"},required:!0,tags:{},type:{name:"string"}},size:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/FileDownload/FileDownload.types.ts",name:"FileDownloadProps"}],description:"The size of the file in KB or MB",name:"size",parent:{fileName:"nnc-design-system/src/library/components/FileDownload/FileDownload.types.ts",name:"FileDownloadProps"},required:!0,tags:{},type:{name:"string"}},archived:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/FileDownload/FileDownload.types.ts",name:"FileDownloadProps"}],description:"Should the file be marked as archived",name:"archived",parent:{fileName:"nnc-design-system/src/library/components/FileDownload/FileDownload.types.ts",name:"FileDownloadProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{n as F};
