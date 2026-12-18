import{b as o,R as t}from"./iframe-CFqLI1FY.js";const a=o.blockquote`
    ${e=>e.theme.fontStyles}
    margin: 20px 0px;
    padding: 15px 0px 15px 40px;
    border-left: 5px solid ${e=>e.theme.theme_vars.colours.action};
    max-width: 750px;
`,c=o.q`
    color: ${e=>e.theme.theme_vars.colours.black};
    display: block;
    font-weight: bold;
    font-size: 1.2em; 
    quotes: inherit;

    p {
      margin-bottom: 15px;
    }

    p:last-of-type {
      margin-bottom: 0;
    }
`,n=o.cite`
      color: ${e=>e.theme.theme_vars.colours.black};
      display: block;
      margin-top: 10px;
      line-height: 1.5;
      font-size: 1.05em;
      font-style: italic;
`,l=({quote:e,citation:s})=>t.createElement(a,{"data-testid":"BlockQuote"},t.createElement(c,null,e),s&&t.createElement(n,null,s));try{l.displayName="BlockQuote",l.__docgenInfo={description:"",displayName:"BlockQuote",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/slices/BlockQuote/BlockQuote.tsx",methods:[],props:{quote:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/BlockQuote/BlockQuote.types.ts",name:"BlockQuoteProps"}],description:"The text of the quote",name:"quote",parent:{fileName:"nnc-design-system/src/library/slices/BlockQuote/BlockQuote.types.ts",name:"BlockQuoteProps"},required:!0,tags:{},type:{name:"ReactNode"}},citation:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/slices/BlockQuote/BlockQuote.types.ts",name:"BlockQuoteProps"}],description:"Optionally, the attribution of the quote",name:"citation",parent:{fileName:"nnc-design-system/src/library/slices/BlockQuote/BlockQuote.types.ts",name:"BlockQuoteProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{l as B};
