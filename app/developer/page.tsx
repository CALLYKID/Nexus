
import { games } from "../../data/games";

export default function Developer() {
  const godotGames = games.filter((game) => game.engine === "Godot");
  const scratchGames = games.filter((game) => game.engine === "Scratch");

  return (
    <section className="section">
      <div className="eyebrow">MEET THE CREATOR</div>

      <h1>Leonard Daramola</h1>

      <h2>Founder &amp; Developer of NEXUS</h2>

      <p>
        I'm Leonard Daramola, a 16-year-old independent developer
        currently studying in S5 and working towards my Highers.
      </p>

      <p>
        I'm passionate about technology, programming, game development
        and creating projects that bring ideas to life.
      </p>

      <div className="stats">
        {[
          ["Total games", games.length],
          ["Godot games", godotGames.length],
          ["Scratch games", scratchGames.length],
        ].map(([label, value]) => (
          <div className="stat" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <h2>Why I created NEXUS</h2>

      <p>
        NEXUS started with a simple problem: I wanted a place where
        I could play the games I create without worrying about them
        becoming unavailable or difficult to access.
      </p>

      <p>
        I decided to build one website where all my games could live
        together, accessible through a single link and playable
        directly in a browser.
      </p>

      <h2>My development journey</h2>

      <p>
        I'm currently participating in the Terra Hack Club coding
        hackathon, having reached <strong>Week 9 of 12</strong>.
      </p>

      <p>
        Throughout this journey, I've been developing my skills and
        bringing together games made with Scratch and Godot.
      </p>

      <h2>Beyond programming</h2>

      <p>
        I'm also honoured to have been nominated as a
        <strong> Member of the Scottish Youth Parliament (MSYP) for 2026.</strong>
      </p>

      <p>
        I enjoy exploring technology, taking on new challenges and
        finding opportunities to develop my skills and contribute
        to my community.
      </p>

      <h2>My vision for NEXUS</h2>

      <p>
        I want NEXUS to become a central home for my games: one
        platform, one link and a growing collection of experiences
        that people can enjoy from anywhere.
      </p>

      <p>
        <strong>This is just the beginning. Welcome to NEXUS.</strong>
      </p>

      <h2>My projects</h2>

      <p>
        Here's a look at the games currently brought together on NEXUS.
      </p>

      <h3>Godot games</h3>

      {godotGames.map((game) => (
        <p key={game.id}>
          {game.title} · Godot
        </p>
      ))}

      <h3>Scratch games</h3>

      {scratchGames.map((game) => (
        <p key={game.id}>
          {game.title} · Scratch
        </p>
      ))}
    </section>
  );
}
