# Graph Report - boom.me  (2026-12-23)

## Corpus Check
- 55 files · ~30,883 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .ico 1, .css 1)

## Summary
- 340 nodes · 611 edges · 18 communities (14 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `794f7114`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- engine.ts
- page.tsx
- seafloor.ts
- package.json
- school.ts
- layout.tsx
- compilerOptions
- scripts
- Open Water design spec
- .prettierrc.json
- postcss.config.mjs
- CLAUDE.md
- Progress
- Personal portfolio plan
- Memory
- .claude/CLAUDE.md
- README.md

## God Nodes (most connected - your core abstractions)
1. `createEngine()` - 21 edges
2. `compilerOptions` - 17 edges
3. `drawSprite()` - 16 edges
4. `drawSeafloor()` - 12 edges
5. `frame()` - 11 edges
6. `Page()` - 11 edges
7. `join()` - 11 edges
8. `setter()` - 11 edges
9. `grid()` - 10 edges
10. `World` - 9 edges

## Surprising Connections (you probably didn't know these)
- `createEngine()` --calls--> `drawSeafloor()`  [EXTRACTED]
  src/ocean/engine.ts → src/ocean/entities/seafloor.ts
- `Ocean()` --calls--> `createEngine()`  [EXTRACTED]
  src/ocean/Ocean.tsx → src/ocean/engine.ts
- `frame()` --calls--> `drawSeafloor()`  [EXTRACTED]
  src/ocean/engine.ts → src/ocean/entities/seafloor.ts
- `drawSeafloor()` --calls--> `drawSprite()`  [EXTRACTED]
  src/ocean/entities/seafloor.ts → src/ocean/entities/pixels.ts
- `drawSignDiver()` --calls--> `drawSprite()`  [EXTRACTED]
  src/ocean/entities/signdiver.ts → src/ocean/entities/pixels.ts

## Import Cycles
- None detected.

## Communities (18 total, 4 thin omitted)

### Community 0 - "engine.ts"
Cohesion: 0.07
Nodes (48): Bubble, createEngine(), frame(), loop(), measure(), resize(), BOAT, COLORS (+40 more)

### Community 1 - "page.tsx"
Cohesion: 0.10
Nodes (32): Page(), About(), Contact(), Footer(), Hero(), Card(), Item, Projects() (+24 more)

### Community 2 - "seafloor.ts"
Cohesion: 0.07
Nodes (53): G, poseidon(), POSEIDON, POSEIDON_PAL, rng(), STATUE_H, STATUE_W, tools() (+45 more)

### Community 3 - "package.json"
Cohesion: 0.07
Nodes (34): compat, config, devDependencies, eslint@^9.39.5, eslint-config-next@^15.5.29, eslint-config-prettier@^10.1.8, @eslint/eslintrc@^3.3.7, @playwright/test@^1.65.1 (+26 more)

### Community 4 - "school.ts"
Cohesion: 0.10
Nodes (30): ANGEL, Band, BARRACUDA, bend(), BLUETANG, CLOWN, Creature, diver() (+22 more)

### Community 5 - "layout.tsx"
Cohesion: 0.11
Nodes (16): config, dependencies, next@^15.5.29, react@^19.3.1, react-dom@^19.3.1, next, react, react-dom (+8 more)

### Community 6 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 7 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, dev, format, format:check, lint, start, test (+1 more)

### Community 8 - "Open Water design spec"
Cohesion: 0.20
Nodes (9): Build checklist, Color tokens, Motion and interactions, Open Water design spec, Overview, Sections, Shape, texture and spacing, The diving fish (+1 more)

### Community 9 - ".prettierrc.json"
Cohesion: 0.50
Nodes (3): plugins, printWidth, tailwindStylesheet

### Community 11 - "CLAUDE.md"
Cohesion: 0.29
Nodes (6): Architecture (Next.js + TypeScript + Tailwind 4), Code hygiene (default), Design (always), graphify, Memory (Obsidian vault + graphify), Project

### Community 12 - "Progress"
Cohesion: 0.29
Nodes (6): Direction (agreed with the user), Done, In progress, Last session, Next, Progress

### Community 13 - "Personal portfolio plan"
Cohesion: 0.33
Nodes (5): Personal portfolio plan, Step 1: Set up the page sections (current step), Step 2: Fill in content, Step 3: Push to GitHub and deploy on Vercel, Step 4: Polish (optional)

### Community 14 - "Memory"
Cohesion: 0.40
Nodes (4): Conventions, Decisions, Gotchas, Memory

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `layout.tsx` to `engine.ts`, `page.tsx`, `package.json`?**
  _High betweenness centrality (0.209) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `createEngine()` (e.g. with `loop()` and `measure()`) actually correct?**
  _`createEngine()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `engine.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07213114754098361 - nodes in this community are weakly interconnected._
- **Why does `next` connect `layout.tsx` to `package.json`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09795918367346938 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `seafloor.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07017543859649122 - nodes in this community are weakly interconnected._