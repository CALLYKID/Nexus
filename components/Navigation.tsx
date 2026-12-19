"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState} from "react";
const links=[["/","Home"],["/library/","Library"],["/developer/","Developer"]];
export default function Navigation(){const path=usePathname();const [open,setOpen]=useState(false);return <header className="nav"><Link href="/" className="brand" onClick={()=>setOpen(false)}><span className="mark">N</span><span>NEXUS <small>GAME STUDIO</small></span></Link><button className="menu" aria-expanded={open} aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>☰</button><nav className={open?"links open":"links"}>{links.map(([href,label])=><Link key={href} href={href} className={path===href||path===href.slice(0,-1)?"active":""} onClick={()=>setOpen(false)}>{label}</Link>)}</nav></header>}
