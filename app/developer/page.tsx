
import { games } from "../../data/games";

export default function Developer() {
  const godotGames = games.filter(
    (game) => game.engine === "Godot"
  );

  const scratchGames = games.filter(
    (game) => game.engine === "Scratch"
  );

  return (
    <section className="section developer-page">

      <div className="developer-intro">
        <div className="eyebrow">MEET THE CREATOR · NEXUS</div>

        <h1>
          Leonard <span>Daramola.</span>
        </h1>

        <div className="developer-role">
          Founder & Developer of NEXUS
        </div>

        <p className="developer-lead">
          I'm Leonard Daramola, a 16-year-old independent
          developer currently studying in S5 and working
          towards my Highers.
        </p>

        <p>
          I'm passionate about technology, programming,
          game development and creating projects that
          bring ideas to life.
        </p>
      </div>

      <div className="stats">
        <div className="stat">
          <strong>{games.length}</strong>
          <span>Total games</span>
        </div>

        <div className="stat">
          <strong>{godotGames.length}</strong>
          <span>Godot games</span>
        </div>

        <div className="stat">
          <strong>{scratchGames.length}</strong>
          <span>Scratch games</span>
        </div>
      </div>

      <div className="developer-content">

        <section className="developer-block">
          <div className="eyebrow">THE BEGINNING</div>
          <h2>Why I created NEXUS</h2>

          <p>
            NEXUS started with a simple problem: I wanted
            a place where I could play the games I create
            without worrying about them becoming unavailable
            or difficult to access.
          </p>

          <p>
            I decided to build one website where all my
            games could live together, accessible through
            a single link and playable directly in a browser.
          </p>
        </section>

        <section className="developer-block">
          <div className="eyebrow">THE PROCESS</div>
          <h2>My development journey</h2>

          <div className="journey-card">
            <div className="journey-number">09 / 12</div>

            <div>
              <h3>Terra Hack Club</h3>
              <p>
                I'm currently participating in the Terra
                Hack Club coding hackathon, having reached
                Week 9 of 12.
              </p>
            </div>

            <div className="journey-progress">
              <div />
            </div>

            <span className="note">Week 9 of 12</span>
          </div>

          <p>
            Throughout this journey, I've been developing
            my skills and bringing together games made
            with Scratch and Godot.
          </p>
        </section>

        <section className="developer-block">
          <div className="eyebrow">BEYOND CODE</div>
          <h2>Beyond programming</h2>

          <div className="achievement-card">
            <div className="achievement-icon">✦</div>

            <div>
              <h3>Scottish Youth Parliament</h3>
              <p>
                I'm also honoured to have been nominated
                as a Member of the Scottish Youth Parliament
                (MSYP) for 2026.
              </p>
            </div>
          </div>

          <p>
            I enjoy exploring technology, taking on new
            challenges and finding opportunities to develop
            my skills and contribute to my community.
          </p>
        </section>

        <section className="developer-block">
          <div className="eyebrow">LOOKING AHEAD</div>
          <h2>My vision for NEXUS</h2>

          <div className="vision-card">
            <h3>One platform. One link. Endless possibilities.</h3>

            <p>
              I want NEXUS to become a central home for my
              games: one platform, one link and a growing
              collection of experiences that people can
              enjoy from anywhere.
            </p>
          </div>

          <p className="developer-welcome">
            This is just the beginning. Welcome to NEXUS.
          </p>
        </section>

      </div>

      <section className="developer-block developer-projects">
        <div className="eyebrow">WHAT I'VE BUILT</div>
        <h2>My projects</h2>

        <p>
          A growing collection of games created with
          different tools and technologies.
        </p>

        <h3>Godot games</h3>

        <div className="developer-project-list">
          {godotGames.map((game) => (
            <div className="developer-project" key={game.id}>
              <span className="project-engine">GODOT</span>
              <strong>{game.title}</strong>
            </div>
          ))}
        </div>

        <h3>Scratch games</h3>

        <div className="developer-project-list">
          {scratchGames.map((game) => (
            <div className="developer-project" key={game.id}>
              <span className="project-engine">SCRATCH</span>
              <strong>{game.title}</strong>
            </div>
          ))}
        </div>
      </section>

    </section>
  );
}
