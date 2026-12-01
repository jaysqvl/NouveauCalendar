# NouveauCalendar
## Technologies used
Tailwindcss, React.js, Node.js

## How to run:
1. Clone the project
2. Navigate to the project directory (via terminal e.g. `"cd calendar-website"`)
3. `npm start`

Enjoy!

## Frontend checks

Use Node.js 24.23 or newer and npm. Install the locked tree with `npm ci`.
`npm start` runs the Vite development server on port 3000. The production build
is written to `build/`, which can be served by a static web server.

```sh
npm ci
npm audit --audit-level=low
npm run test:dependencies
npm test
npm run build
npm run test:serve
```
