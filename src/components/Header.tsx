"use client";
import Link from "next/link";
import {useState} from "react";
import {site} from "@/data/site";
export default function Header(){const [open,setOpen]=useState(false);return <header className="site-header"><div className="container nav-wrap"><Link className="brand" href="/">JWS WEDDING</Link><nav className="nav">{site.nav.map(([label,href])=><Link key={label} href={href}>{label}</Link>)}</nav><Link className="nav-cta" href="/#contact">Konsultasi Gratis</Link><button className="menu-toggle" aria-label="Buka menu" onClick={()=>setOpen(!open)}>{open?"×":"☰"}</button>{open&&<nav className="mobile-menu">{site.nav.map(([label,href])=><Link key={label} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}<Link href="/#contact" onClick={()=>setOpen(false)}>Konsultasi Gratis</Link></nav>}</div></header>}
