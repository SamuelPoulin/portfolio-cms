# Portfolio CMS

Payload CMS (Postgres, S3 storage) serving content to my portfolio. The admin panel is mounted at `/`.

- Use `bun` for scripts.
- After schema changes, run `bun run generate:types`.
- After adding or changing admin components, run `bun run generate:importmap`.
- Validate with `tsc --noEmit`.
- When passing `user` to the Local API, set `overrideAccess: false`.
- In hooks, pass `req` to nested Payload operations.

Docs: https://payloadcms.com/docs (LLM-friendly: https://payloadcms.com/llms-full.txt)
