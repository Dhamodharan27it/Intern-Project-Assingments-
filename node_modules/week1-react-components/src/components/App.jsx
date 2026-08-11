import { useState } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Card from './Card.jsx';
import Button from './Button.jsx';
import Form from './Form.jsx';

export default function App(){
  const [selected, setSelected] = useState('No card selected');
  const projects = [
    {title:'AI Career Co-pilot', text:'Resume, GitHub and AI chat practice project.', tag:'React'},
    {title:'ModGuard AI', text:'AI-assisted moderation dashboard concept.', tag:'TypeScript'},
    {title:'OracleX AI', text:'Slack-focused AI assistant concept.', tag:'AI'}
  ];
  const handleSubmit = (name) => setSelected(`Hello, ${name}! Form submitted.`);
  return <div className="app"><Header name="Dhamodharan" />
    <main className="container"><section className="intro"><p className="label">Week 1</p><h1>React Components Practice</h1><p>This page demonstrates five reusable components, props, state, events and a controlled form.</p></section>
    <section className="panel"><h2>Reusable Cards</h2><div className="cards">{projects.map((project)=><Card key={project.title} {...project} onSelect={setSelected}/>)}</div><p className="status">Selected: {selected}</p></section>
    <section className="panel"><h2>Button with props</h2><Button label="Show a message" onClick={()=>setSelected('Button clicked successfully!')} /></section>
    <section className="panel"><Form onSubmit={handleSubmit}/></section></main>
    <Footer /></div>
}
