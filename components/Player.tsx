
"use client";

import {useSearchParams} from "next/navigation";
import Link from "next/link";
import {useRef,useState} from "react";
import {games} from "../data/games";

export default function Player(){
 const params=useSearchParams();
 const game=games.find(g=>g.id===params.get("id"));

 const [run,setRun]=useState(false);
 const [version,setVersion]=useState(0);
 const frame=useRef<HTMLDivElement>(null);

 if(!game){
  return (
   <section className="section">
    <h1>Game not found</h1>
    <Link href="/library/" className="secondary">
     Back to library
    </Link>
   </section>
  );
 }

 const scratch=game.engine==="Scratch";

 return (
  <section className="section">

   <Link href="/library/" className="secondary">
    ← Library
   </Link>

   <div className="eyebrow playerlabel">
    {game.engine} · {game.genre}
    {game.part?` · PART ${game.part}`:""}
   </div>

   <h1>{game.title}</h1>
   <p>{game.description}</p>

   {game.thumbnail&&(
    <div className="player-cover">
     <img
      src={game.thumbnail}
      alt={`${game.title} gameplay-inspired cover artwork`}
     />
     <span>PROJECT PREVIEW</span>
    </div>
   )}

   <div className="viewport" ref={frame}>
    {run?(
     <iframe
      key={version}
      src={game.gamePath}
      title={game.title}
      allow="autoplay; fullscreen; gamepad"
      allowFullScreen
     />
    ):(
     <button
      className="primary"
      onClick={()=>setRun(true)}
     >
      Launch game
     </button>
    )}
   </div>

   <div className="actions">
    {run&&(
     <>
      <button
       className="secondary"
       onClick={()=>setVersion(v=>v+1)}
      >
       Restart
      </button>

      <button
       className="secondary"
       onClick={()=>setRun(false)}
      >
       Stop
      </button>

      <button
       className="secondary"
       onClick={()=>
        frame.current?.requestFullscreen?.().catch(()=>{})
       }
      >
       Fullscreen
      </button>
     </>
    )}

    {scratch&&game.projectFile&&(
     <a className="secondary" href={game.projectFile} download>
      Download original .sb3
     </a>
    )}
   </div>

   <p>{game.controls}</p>

   {scratch&&(
    <p className="note">
     This Scratch game is powered by its standalone HTML package.
     The original .sb3 project is kept unchanged.
    </p>
   )}

  </section>
 );
}
