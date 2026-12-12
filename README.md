# User Directory

A simple web app that shows a list of users. You can search users by name, email or city, and sort them by name (A-Z / Z-A).

## Live Demo

https://fatmaxanim2006.github.io/user-directory/

## Features

- Search by name, email or city (case-insensitive)
- Sort by name (A-Z and Z-A)
- Search and sorting work together

## Tech Stack

- HTML, CSS, vanilla JavaScript (ES modules)
- Tests: `node:test`
- Code quality: ESLint and Prettier
- CI: GitHub Actions
- Hosting: GitHub Pages

## Run Locally

```bash
npm install
npx serve .
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm test` | Runs the unit tests |
| `npm run lint` | Checks the code with ESLint |
| `npm run format` | Formats the code with Prettier |

## SDLC Summary

1. **Planning / Requirements:** 3 user stories with acceptance criteria were written as GitHub Issues.
2. **Design:** a simple one-page layout with a search box, a sort dropdown and a user list.
3. **Implementation:** the app was built with Git branches, a pull request for the sorting feature, and clear commit messages (feat:, fix:, docs:).
4. **Testing:** the filter logic was moved to `js/filter.js` and covered by 4 tests.
5. **Deployment:** GitHub Actions runs lint and tests, and the site is deployed to GitHub Pages.

## Reflection

**Which SDLC phase was the hardest for you, and why?**

The hardest phase for me was Implementation, especially working with Git and GitHub for the first time. At the beginning I made small mistakes, such as joining two terminal commands into one and pasting JavaScript code into the CSS file. These mistakes broke the page and I had to find the problem and fix it with a separate `fix:` commit. This showed me why small commits, tests and a CI pipeline are useful: they help to find problems early. Because of this experience, I now check my files and the git status before every commit.