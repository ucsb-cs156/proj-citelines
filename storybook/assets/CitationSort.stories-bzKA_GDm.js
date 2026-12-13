import{a as e,n as t}from"./rolldown-runtime-DkW27tQK.js";import{t as n}from"./react-Q1GcV6wX.js";import{t as r}from"./jsx-runtime-DeHZSEgm.js";import{i,n as a,r as o,t as s}from"./CitationSort-B9cg6ApV.js";var c,l,u,d,f,p,m,h,g,_;function v(){return(v=t((()=>{c=e(n(),1),a(),i(),l=r(),u={title:`components/Citations/CitationSort`,component:s},d=e=>{let[t,n]=(0,c.useState)(e.sortCriteria??o),[r,i]=(0,c.useState)(e.expanded??!1);return(0,l.jsx)(s,{...e,sortCriteria:t,onChange:n,expanded:r,onExpandedChange:i})},f=d.bind({}),f.args={sortCriteria:o,expanded:!0},p=d.bind({}),p.args={sortCriteria:o,expanded:!1},m=d.bind({}),m.args={sortCriteria:[{field:`Relevance`,direction:`desc`}],expanded:!0},h=d.bind({}),h.args={sortCriteria:[{field:`Author`,direction:`asc`},{field:`Title`,direction:`desc`}],expanded:!0},g=d.bind({}),g.args={sortCriteria:[{field:`Relevance`,direction:`desc`},{field:`Year`,direction:`asc`},{field:`Author`,direction:`asc`},{field:`Title`,direction:`asc`}],expanded:!0},_=[`NoSortSelected`,`ClosedByDefault`,`OneCriterionSelected`,`MultipleCriteriaSelected`,`AllCriteriaSelected`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`args => {
  const [sortCriteria, setSortCriteria] = useState(args.sortCriteria ?? DEFAULT_CITATION_SORT);
  const [expanded, setExpanded] = useState(args.expanded ?? false);
  return <CitationSort {...args} sortCriteria={sortCriteria} onChange={setSortCriteria} expanded={expanded} onExpandedChange={setExpanded} />;
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`args => {
  const [sortCriteria, setSortCriteria] = useState(args.sortCriteria ?? DEFAULT_CITATION_SORT);
  const [expanded, setExpanded] = useState(args.expanded ?? false);
  return <CitationSort {...args} sortCriteria={sortCriteria} onChange={setSortCriteria} expanded={expanded} onExpandedChange={setExpanded} />;
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`args => {
  const [sortCriteria, setSortCriteria] = useState(args.sortCriteria ?? DEFAULT_CITATION_SORT);
  const [expanded, setExpanded] = useState(args.expanded ?? false);
  return <CitationSort {...args} sortCriteria={sortCriteria} onChange={setSortCriteria} expanded={expanded} onExpandedChange={setExpanded} />;
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`args => {
  const [sortCriteria, setSortCriteria] = useState(args.sortCriteria ?? DEFAULT_CITATION_SORT);
  const [expanded, setExpanded] = useState(args.expanded ?? false);
  return <CitationSort {...args} sortCriteria={sortCriteria} onChange={setSortCriteria} expanded={expanded} onExpandedChange={setExpanded} />;
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`args => {
  const [sortCriteria, setSortCriteria] = useState(args.sortCriteria ?? DEFAULT_CITATION_SORT);
  const [expanded, setExpanded] = useState(args.expanded ?? false);
  return <CitationSort {...args} sortCriteria={sortCriteria} onChange={setSortCriteria} expanded={expanded} onExpandedChange={setExpanded} />;
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as AllCriteriaSelected,p as ClosedByDefault,h as MultipleCriteriaSelected,f as NoSortSelected,m as OneCriterionSelected,_ as __namedExportsOrder,u as default};