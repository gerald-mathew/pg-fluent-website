# Contributing

Thanks for your interest in improving the pg-fluent website.

## Before You Start

- For bugs or feature requests in the **pg-fluent library** itself, use the main repository: [gerald-mathew/pg-fluent](https://github.com/gerald-mathew/pg-fluent).
- For website issues (content, layout, broken links, typos, accessibility, or docs presentation), open an issue or pull request in this repository.

## Local Development

This site is a static HTML/CSS/JS project with no build step.

1. Clone the repository.
2. Serve the `client/` directory with any static file server:

   ```bash
   npx serve client
   ```

3. Open the printed local URL in your browser.

## Making Changes

- Keep changes focused and consistent with the existing site style.
- Prefer clear, factual documentation. When updating docs, verify content against the [pg-fluent repository](https://github.com/gerald-mathew/pg-fluent).
- Test pages locally in both desktop and mobile layouts when changing UI or styles.
- Check links and paths (especially absolute paths under `client/`) before opening a pull request.

## Pull Requests

1. Create a branch for your change.
2. Make your edits.
3. Describe what changed and why in the pull request.
4. Include screenshots for visible UI changes when practical.

## Reporting Issues

When reporting a website issue, please include:

- The page URL or file path
- What you expected
- What actually happened
- Browser/device details (if relevant)
- A screenshot or reproduction steps when helpful
