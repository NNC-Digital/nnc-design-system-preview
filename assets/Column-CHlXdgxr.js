import{b as d,g as n,R as c}from"./iframe-CFqLI1FY.js";const s=e=>{switch(e){case"full":return n`
        width: 100%;
      `;case"one-half":return n`
        width: 50%;
      `;case"one-third":return n`
        width: 33.333%;
      `;case"two-thirds":return n`
        width: 66.666%;
      `;case"one-quarter":return n`
        width: 25%;
      `;case"three-quarters":return n`
        width: 75%;
      `;case"auto":return n`
        flex-grow: 1;
      `}},p=e=>n`
    ${s(e.$small)};

    @media screen and (min-width: ${a=>a.theme.theme_vars.breakpoints.m}) {
      ${s(e.$medium)};
    }

    @media screen and (min-width: ${a=>a.theme.theme_vars.breakpoints.l}) {
      ${s(e.$large)};
    }
  `,h=d.div`
  box-sizing: border-box;
  display: block;
  padding: ${e=>e.$hasPadding?e.theme.theme_vars.spacingSizes.small:"0"};
  border: ${e=>e.$hasBorder?`1px solid ${e.theme.theme_vars.colours.negative}`:"none"};
  left: 0;
  ${p};
`,l=({small:e="full",medium:a="one-half",large:t="one-third",hasPadding:r=!0,hasBorder:o=!1,isList:m=!1,classes:u,children:i})=>c.createElement(h,{"data-testid":"Column",$small:e,$medium:a,$large:t,$hasPadding:r,$hasBorder:o,as:m?"li":"div",className:u},i);try{l.displayName="Column",l.__docgenInfo={description:"",displayName:"Column",filePath:"/home/runner/work/nnc-design-system/nnc-design-system/src/library/components/Column/Column.tsx",methods:[],props:{small:{defaultValue:{value:"full"},declarations:[{fileName:"nnc-design-system/src/library/components/Column/Column.types.ts",name:"ColumnProps"}],description:"Available column sizes for small screen",name:"small",parent:{fileName:"nnc-design-system/src/library/components/Column/Column.types.ts",name:"ColumnProps"},required:!1,tags:{},type:{name:"enum",raw:'"full" | "one-half" | "one-third" | "two-thirds" | "one-quarter" | "three-quarters" | "auto"',value:[{value:'"full"'},{value:'"one-half"'},{value:'"one-third"'},{value:'"two-thirds"'},{value:'"one-quarter"'},{value:'"three-quarters"'},{value:'"auto"'}]}},medium:{defaultValue:{value:"one-half"},declarations:[{fileName:"nnc-design-system/src/library/components/Column/Column.types.ts",name:"ColumnProps"}],description:"Available column sizes for small screen",name:"medium",parent:{fileName:"nnc-design-system/src/library/components/Column/Column.types.ts",name:"ColumnProps"},required:!1,tags:{},type:{name:"enum",raw:'"full" | "one-half" | "one-third" | "two-thirds" | "one-quarter" | "three-quarters" | "auto"',value:[{value:'"full"'},{value:'"one-half"'},{value:'"one-third"'},{value:'"two-thirds"'},{value:'"one-quarter"'},{value:'"three-quarters"'},{value:'"auto"'}]}},large:{defaultValue:{value:"one-third"},declarations:[{fileName:"nnc-design-system/src/library/components/Column/Column.types.ts",name:"ColumnProps"}],description:"Available column sizes for small screen",name:"large",parent:{fileName:"nnc-design-system/src/library/components/Column/Column.types.ts",name:"ColumnProps"},required:!1,tags:{},type:{name:"enum",raw:'"full" | "one-half" | "one-third" | "two-thirds" | "one-quarter" | "three-quarters" | "auto"',value:[{value:'"full"'},{value:'"one-half"'},{value:'"one-third"'},{value:'"two-thirds"'},{value:'"one-quarter"'},{value:'"three-quarters"'},{value:'"auto"'}]}},hasPadding:{defaultValue:{value:"true"},declarations:[{fileName:"nnc-design-system/src/library/components/Column/Column.types.ts",name:"ColumnProps"}],description:"Should the column have padding",name:"hasPadding",parent:{fileName:"nnc-design-system/src/library/components/Column/Column.types.ts",name:"ColumnProps"},required:!1,tags:{},type:{name:"boolean"}},hasBorder:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/Column/Column.types.ts",name:"ColumnProps"}],description:`Option to display the border
Should only used for demonstrating grid`,name:"hasBorder",parent:{fileName:"nnc-design-system/src/library/components/Column/Column.types.ts",name:"ColumnProps"},required:!1,tags:{},type:{name:"boolean"}},isList:{defaultValue:{value:"false"},declarations:[{fileName:"nnc-design-system/src/library/components/Column/Column.types.ts",name:"ColumnProps"}],description:"Is the column within a list",name:"isList",parent:{fileName:"nnc-design-system/src/library/components/Column/Column.types.ts",name:"ColumnProps"},required:!1,tags:{},type:{name:"boolean"}},classes:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Column/Column.types.ts",name:"ColumnProps"}],description:"Any optional classes to add to the column",name:"classes",parent:{fileName:"nnc-design-system/src/library/components/Column/Column.types.ts",name:"ColumnProps"},required:!1,tags:{},type:{name:"string"}},children:{defaultValue:null,declarations:[{fileName:"nnc-design-system/src/library/components/Column/Column.types.ts",name:"ColumnProps"}],description:"The contents of the column",name:"children",parent:{fileName:"nnc-design-system/src/library/components/Column/Column.types.ts",name:"ColumnProps"},required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{l as C};
