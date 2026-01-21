import{j as d}from"./jsx-runtime-u17CrQMm.js";const r={color:{background:{primary:void 0},text:{onPrimary:void 0}},space:{button:{paddingX:void 0,paddingY:void 0,radius:void 0}},typography:{button:{family:void 0,size:void 0,weight:void 0,lineHeight:void 0}}};function n({label:t,variant:a="primary"}){const i={primary:{backgroundColor:r.color.background.primary,color:r.color.text.onPrimary,padding:`${r.space.button.paddingY} ${r.space.button.paddingX}`,borderRadius:r.space.button.radius,border:"none",cursor:"pointer",fontFamily:r.typography.button.family,fontSize:r.typography.button.size,fontWeight:r.typography.button.weight,lineHeight:r.typography.button.lineHeight}};return d.jsx("button",{style:i[a],children:t})}n.__docgenInfo={description:"",methods:[],displayName:"Button",props:{variant:{defaultValue:{value:'"primary"',computed:!1},required:!1}}};const u={title:"Components/Button",component:n},e={args:{label:"Botão Primário",variant:"primary"}},o={args:{label:"Botão Secundário",variant:"secondary"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Botão Primário",
    variant: "primary"
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Botão Secundário",
    variant: "secondary"
  }
}`,...o.parameters?.docs?.source}}};const p=["Primary","Secondary"];export{e as Primary,o as Secondary,p as __namedExportsOrder,u as default};
