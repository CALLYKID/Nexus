# NEXUS Game Studio — Phase 1
Next.js static-export foundation with three Godot web builds, a registry, library, developer statistics and an embedded player. No external game hosting.

## Run in Termux
Install Node.js (20.9+): pkg install nodejs
Extract the archive in your home directory. Enter nexus-phase1, then run:
npm install
npm run dev -- --hostname 0.0.0.0
Open http://localhost:3000 in your browser. Stop with Ctrl+C.
Build: npm run build
Deploy to Vercel: import the repository, select Next.js, build command npm run build, output directory out (or Next.js default). Static export requires no server.
## Configuration
Edit data/games.ts. Place complete Godot web exports in public/games/godot/<id>/ and set gamePath to the corresponding /games/godot/<id>/index.html. Keep all filenames unchanged. Set featured on one game. Dates and weeks are intentionally unknown.
Web Builds (1).zip was not added separately because it duplicates the supplied Web Builds.zip. Scratch runtime, procedural art, favourites and advanced effects are later phases. Only add Scratch entries once a compatible runtime or self-contained HTML export exists.
Godot exports have threading disabled in their launcher. Browser and device gameplay has not been tested. WebGL/WebAssembly support is required. School network policy may still restrict access. Touch support depends on each game.

## Scratch projects

The six supplied Scratch `.sb3` files are preserved byte-for-byte in `public/games/scratch/`. Each has an individual NEXUS page and uses the TurboWarp embed player with the local project file URL. The cover artwork is a preview composition made from the projects' own scene and character assets; it is not a captured live gameplay frame. For a true best-moment screenshot, launch each project and capture a frame from a real play session, then replace the matching file in `public/images/covers/`.
