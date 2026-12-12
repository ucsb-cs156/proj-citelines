import{a as e,n as t}from"./rolldown-runtime-DkW27tQK.js";import{t as n}from"./react-Q1GcV6wX.js";import{t as r}from"./jsx-runtime-DeHZSEgm.js";import{a as i,r as a}from"./citationFilter-DYMjmdKg.js";import{n as o,t as s}from"./CitationFilter-CABkJli_.js";import{n as c,t as l}from"./tagsFixtures-BeBQqkuG.js";var u,d,f,p,m,h,g,_,v,y;function b(){return(b=t((()=>{u=e(n(),1),o(),i(),l(),d=r(),f={title:`components/Citations/CitationFilter`,component:s},p=e=>{let[t,n]=(0,u.useState)(e.filter??a),[r,i]=(0,u.useState)(e.expanded??!1);return(0,d.jsx)(s,{...e,filter:t,onChange:n,expanded:r,onExpandedChange:i})},m=p.bind({}),m.args={filter:a,allTags:c.threeTags,expanded:!0},h=p.bind({}),h.args={filter:a,allTags:c.threeTags,expanded:!1},g=p.bind({}),g.args={filter:{...a,tagIds:[c.threeTags[0].id]},allTags:c.threeTags,expanded:!0},_=p.bind({}),_.args={filter:{...a,relevance:[`High`,`Medium`],link:`doi`,duplicates:`no-dup`,search:`smith`,tagIds:[c.threeTags[1].id,c.threeTags[2].id],tagMode:`and`},allTags:c.threeTags,expanded:!0},v=p.bind({}),v.args={filter:a,allTags:[],expanded:!0},y=[`Default`,`ClosedByDefault`,`SomeTagsAlreadySelected`,`NarrowedFilter`,`NoTagsAvailable`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`args => {
  const [filter, setFilter] = useState(args.filter ?? DEFAULT_CITATION_FILTER);
  const [expanded, setExpanded] = useState(args.expanded ?? false);
  return <CitationFilter {...args} filter={filter} onChange={setFilter} expanded={expanded} onExpandedChange={setExpanded} />;
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`args => {
  const [filter, setFilter] = useState(args.filter ?? DEFAULT_CITATION_FILTER);
  const [expanded, setExpanded] = useState(args.expanded ?? false);
  return <CitationFilter {...args} filter={filter} onChange={setFilter} expanded={expanded} onExpandedChange={setExpanded} />;
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`args => {
  const [filter, setFilter] = useState(args.filter ?? DEFAULT_CITATION_FILTER);
  const [expanded, setExpanded] = useState(args.expanded ?? false);
  return <CitationFilter {...args} filter={filter} onChange={setFilter} expanded={expanded} onExpandedChange={setExpanded} />;
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`args => {
  const [filter, setFilter] = useState(args.filter ?? DEFAULT_CITATION_FILTER);
  const [expanded, setExpanded] = useState(args.expanded ?? false);
  return <CitationFilter {...args} filter={filter} onChange={setFilter} expanded={expanded} onExpandedChange={setExpanded} />;
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`args => {
  const [filter, setFilter] = useState(args.filter ?? DEFAULT_CITATION_FILTER);
  const [expanded, setExpanded] = useState(args.expanded ?? false);
  return <CitationFilter {...args} filter={filter} onChange={setFilter} expanded={expanded} onExpandedChange={setExpanded} />;
}`,...v.parameters?.docs?.source}}}})))()}b();export{h as ClosedByDefault,m as Default,_ as NarrowedFilter,v as NoTagsAvailable,g as SomeTagsAlreadySelected,y as __namedExportsOrder,f as default};