# Habit Tracker

Track daily habits with streaks, built by **Rishi Singh (RAZY)**.

![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-f7df1e)
![Tests](https://img.shields.io/badge/tests-node%3Atest-43853d)
![License](https://img.shields.io/badge/license-MIT-blue)

## Features

- Add unlimited habits; tap any of the last 14 days to mark it done or undo it
- Current streak that stays alive until the day ends, plus best streak ever
- 30-day completion percentage and total days done, per habit
- One-tap "Mark today done" button on every habit
- Saved in `localStorage` only — no account, nothing uploaded, no dependencies

## Run locally

```bash
npm start        # serves the folder at http://localhost:3000
```

Or open `index.html` through any static file server. No build step required.

## Test

```bash
npm test         # node --test
```

Streak and date maths live in `src/habits.js` as pure functions with unit tests.

## Project structure

```text
index.html          Page markup
styles.css          Responsive deep-teal UI
src/habits.js       Date keys, streaks, completion rate (pure, tested)
src/app.js          Rendering, localStorage, add/toggle/delete
tests/              node:test unit tests
```

## Author

Rishi Singh — Full Stack Developer | Product & Brand Designer, Ranchi, Jharkhand, India.
GitHub: [@itsmerishisingh](https://github.com/itsmerishisingh)

## License

MIT — see [LICENSE](LICENSE).
