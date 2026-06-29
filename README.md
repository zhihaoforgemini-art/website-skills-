# advanced-dynamic-rendering-skill (demo)

This is a minimal agent skill that generates advanced dynamic page templates (SSR / Edge) for Next.js and returns files + metadata to the caller.

Quick start
1. npm install
2. npm start
3. Skill runs at: POST http://localhost:3000/invoke

Example request payload (JSON):
{
  "action": "generatePage",
  "payload": {
    "framework": "next",
    "pageType": "ssr",
    "route": "/dashboard",
    "personalization": true
  }
}

Response:
{
  "files": [
    { "path": "app/dashboard/page.tsx", "content": "...source..." }
  ],
  "metadata": { "recommendedDeploy": "vercel", "caching": "..." }
}

Security & notes
- This demo generates source text only. The agent that uses it must sanitize filenames and manage where files are written.
- Extend the templates folder to add Nuxt/SvelteKit/Astro templates.
- Add authentication checks before generating files in a repository (signed requests / OIDC).

Next steps I can do for you
- Expand templates to support Next.js ISR, Streaming SSR, and React Server Components examples.
- Add Nuxt3/SvelteKit implementations.
- Create a VS Code command to apply generated files into a workspace.
- Publish to a GitHub repo or pack into a tarball/zip.
