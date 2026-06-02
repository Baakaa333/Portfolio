# Interactive Code Playground

`CodePlayground.jsx` showcases real engineering snippets from `PROFILE.codeSnippets` using **CodeMirror 6** (`@codemirror/view`, `@codemirror/theme-one-dark`).

## Adding a New Snippet

1. Append an entry to `PROFILE.codeSnippets` in `frontend/src/data/profile.js` with `id`, `title`, `language` (`python` | `dart` | `javascript`), `description`, and `code`.
2. `resolvePlaygroundLanguage` (`frontend/src/utils/playgroundTemplates.js`) maps the language key to display badges and file extensions automatically.