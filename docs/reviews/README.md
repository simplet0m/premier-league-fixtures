# Weekly Technical Reviews

This directory holds the permanent record of the weekly technical reviews of the Premier League application.

## Weekly review procedure

1. **Project management review:** ChatGPT prepares the weekly project management review.
2. **Independent repository inspection:** Claude independently inspects the repository and runs the existing verification commands (tests, linting, production builds and dependency audit). The inspection is read-only: it doesn't change source code, configuration, dependencies or documentation.
3. **Technical review:** Claude produces an evidence-based technical review. It references file paths and commit hashes and keeps verified results separate from assumptions.
4. **Assessment and prioritisation:** The product owner and ChatGPT assess the findings and agree priorities.
5. **Record:** The approved review is stored as `docs/reviews/YYYY-MM-DD.md`, using the review date.
6. **Status update:** `docs/PROJECT_STATUS.md` is updated separately after approval. It is not updated as part of storing the review.
7. **History:** Earlier reviews are kept as historical snapshots. They aren't edited after approval, so each one reflects the repository as it was on its review date.
8. **Authorisation:** Review findings and recommendations don't automatically authorise implementation changes. Any change still needs product owner approval through the normal development process.

## Review index

| Date | Reviewed commit | Notes |
|---|---|---|
| 2026-11-29 | `b403210` | [Review](2026-11-29.md). Initial technical baseline. |
| 2026-12-06 | `cbed0f5` | [Review](2026-12-06.md). Second weekly technical review. |
| 2026-12-13 | `e8cab60` | [Review](2026-12-13.md). Third weekly review. Codex static inspection and manual runtime verification. |
| 2026-12-20 | `584cf33` | [Review](2026-12-20.md). Fourth weekly review. Codex static inspection and manual runtime verification. |
| 2026-12-27 | `e8bf3f7` | [Review](2026-12-27.md). Fifth weekly review. Claude technical inspection and runtime verification using the approved NVM runtime. |

## Historical note

The first weekly technical review took place on 29 November 2026. Its original text was recovered from the local Claude conversation history on 8 December 2026 and verified against the original extracted text.

The 6 December 2026 review refers to the initial baseline's numbered issues (#1–#13).
