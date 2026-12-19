"use client";
import {useState} from "react";
import {games} from "../../data/games";
import GameCard from "../../components/GameCard";
export default function Library(){const [query,setQuery]=useState("");const [engine,setEngine]=useState("All");const filtered=games.filter(g=>(engine==="All"||g.engine===engine)&&[g.title,g.genre,g.engine].join(" ").toLowerCase().includes(query.toLowerCase()));return <section className="section"><div className="eyebrow">NEXUS COLLECTION</div><h1>Game library</h1><div className="filters"><label>Search<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search games"/></label><label>Engine<select value={engine} onChange={e=>setEngine(e.target.value)}>{["All","Scratch","Godot"].map(v=><option key={v}>{v}</option>)}</select></label></div><div className="grid">{filtered.map(g=><GameCard key={g.id} game={g}/>)}</div>{!filtered.length&&<p>No games found.</p>}</section>}
