# Lorne Cadence 2.5

Public naming approved on December 2, 2026:

- **Lorne** is the assistant name.
- **Cadence 2.5** is the model's public label.

This is a frontend branding change, not a new checkpoint, architecture or
capability release. The chat retains its `SAGA` key and `saga-0.7b` API ID.
Existing routes, storage keys, saved personalities and generation prompts are
unchanged. Old names in historical posts, technical identifiers and prompts are
intentional; generated replies may still use those names until a separate
identity/prompt migration is approved.

Landing-page film assets and the standalone Liquid Design library are unchanged.
The site-wide flat redesign and homepage prototype are not part of this commit.

The December 3 direct upload targets the existing `chore/repo-cleanup` branch.
That branch has an older carousel landing page and no thinking-words module;
the naming change preserves those differences rather than uploading unrelated
local commits. Branding checks cover both known landing layouts.

The live-site merge into `main` retains its newer film-led landing and existing
thinking-words module. Conflict resolution applies the same public labels
without reverting those features or changing media, styles or generation prompts.

Run the dependency-free branding checks with:

```bash
node --test test-lorne-branding.cjs
```

The local chat-personality harness, when available, remains a separate check:

```bash
npm test
AION_PERSONALITY_SITE_URL=http://127.0.0.1:8771 npm run test:chat-personality
```

The site check compares served frontend files; it does not test live inference.
