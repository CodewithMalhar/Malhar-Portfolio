<h1 align="center">Malhar Kulkarni</h1>

<p align="center">Personal portfolio built with SvelteKit, TypeScript, and Tailwind CSS.</p>

<p align="center">
  <strong><a href="https://codewithmalhar.github.io/Malhar-Portfolio/">View the live portfolio</a></strong>
</p>

<p align="center">
  <a href="https://codewithmalhar.github.io/Malhar-Portfolio/">
    <img src="./images/hero.png" alt="Portfolio homepage with Malhar Kulkarni’s name and MK logo" width="720">
  </a>
</p>

## Featured projects

- [Codedeck](./static/readmes/codedeck.md) · DSA and aptitude practice with AI hints.
- [AI Yoga Trainer](./static/readmes/ai-yoga-trainer.md) · Real-time pose detection and form feedback.
- [Collision Predictor](./static/readmes/collision-prediction.md) · Trajectory analysis and time-to-collision estimates.
- [Library Management System](./static/readmes/library-management-system.md) · Books, members, and authentication in Core Java.

## Run locally

```bash
bun install
bun run dev
```

Run `bun run build` to generate the static site in `build/`.

## Edit the portfolio

| What | File |
| --- | --- |
| Name and description | `src/lib/config.ts` |
| About text and photo cards | `src/lib/api/about/about.ts` |
| Projects | `src/lib/api/projects/projects.js`, `static/readmes/` |
| Achievements | `src/lib/api/achievements/achievements.ts` |
| Skills | `src/lib/api/tools/tools.ts` |
| Social and contact links | `src/lib/api/socials/socials.ts`, `src/lib/api/contact/contacts.ts` |

## License

Modified by Malhar Kulkarni on 14 December 2026. Changes include personal content, the logo,
project data, images, and related tests. Released under the GNU GPL v3.0. See [LICENSE](./LICENSE).

<details>
<summary>Credits</summary>

Original design and code structure by [Ikhsan Satriadi](https://github.com/ikhsan3adi/ikhsan3adi.github.io).

</details>
