# Commit Conventions

Rules for git commit message titles in this repository.

## 1. The "If merged, this commit will" test

Every commit title must complete the sentence:

> If merged, this commit will **\<commit title\>**.

If the resulting sentence reads as grammatical English and makes sense, the title passes. If it does not, the title is not according to our conventions and must be rewritten.

This forces titles to:

- Use imperative mood (e.g. "Add", "Fix", "Hide", "Remove", "Refactor", "Move", "Restore").
- Describe the effect of merging the commit, not the author's past action.
- Skip prefixes like `fix:`, `feat:`, `chore:`, etc. — those break the sentence.

### Examples

| Title                                                                           | Sentence                                                                                                     | Verdict                                |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | -------------------------------------- |
| `Hide characters and elements from @ mention menu when reference limit is full` | "If merged, this commit will Hide characters and elements from @ mention menu when reference limit is full." | Pass                                   |
| `fix: hide characters from menu`                                                | "If merged, this commit will fix: hide characters from menu."                                                | Fail — `fix:` breaks the sentence      |
| `Hidden references on limit`                                                    | "If merged, this commit will Hidden references on limit."                                                    | Fail — past participle, not imperative |
| `Fixing the references limit bug`                                               | "If merged, this commit will Fixing the references limit bug."                                               | Fail — gerund, not imperative          |
| `References limit fix`                                                          | "If merged, this commit will References limit fix."                                                          | Fail — noun phrase, not a verb         |
| `Move scale-factor constant from editors to core`                               | "If merged, this commit will Move scale-factor constant from editors to core."                               | Pass                                   |

## 2. Capitalization

The first character of the commit title must be a capital letter — always.

Subsequent characters follow normal English casing rules — they may be lowercase or uppercase depending on the words used (proper nouns, acronyms, file/symbol names, etc. stay as written).

### Examples

| Title                                                        | First char | Verdict                                                                                   |
| ------------------------------------------------------------ | ---------- | ----------------------------------------------------------------------------------------- |
| `Hide characters from @ mention menu when limit reached`     | `H`        | Pass                                                                                      |
| `Restore imperative router push in edit mode select handler` | `R`        | Pass                                                                                      |
| `hide characters from @ mention menu when limit reached`     | `h`        | Fail — first character not capitalized                                                    |
| `Add useHandleImageItemUpscale hook to core`                 | `A`        | Pass — `useHandleImageItemUpscale` keeps its camelCase casing because it is a symbol name |

## 3. Multi-line commits (rare, opt-in only)

Single-line commit titles are the default and the strong preference for this repository. Multi-line commit messages exist but are used sparingly — significantly less often than single-line commits.

**Always generate a single-line commit title unless the user explicitly asks for a multi-line commit message.** Do not auto-promote a commit to multi-line based on your own judgement (e.g. "this touches multiple files" or "these changes feel unrelated"). Wait for the user to ask.

When the user does ask for a multi-line commit — for example because the commit genuinely entails multiple unrelated tasks — follow this format:

1. Line 1: a single-line title that still passes the "If merged, this commit will" test and starts with a capital character (rules 1 and 2 still apply).
2. Blank line.
3. Body opens with the literal phrase: `This commit entails the following changes`
4. Body continues with an unordered list (`-` bullets) where each item describes one change.

### Example

```markdown
Refresh references workflow

This commit entails the following changes

- Hide characters and elements from @ mention menu when reference limit is full
- Add commit-conventions rule under .claude/rules/
```

## 4. No `Co-Authored-By` trailer

Never append a `Co-Authored-By:` trailer (or any other "generated by Claude" attribution) to commit messages in this repository. Commit messages should be only the title (and, when explicitly requested, the multi-line body from rule 3) — nothing else.

This applies to every commit, regardless of who or what produced the change.

## 5. How to check before committing

Before proposing or running a commit:

1. **Typecheck Verification**: Run `npm run typecheck` (`tsc --noEmit`) in the active project directory (`brinn-client`, `brinn-server`, etc.) to guarantee zero TypeScript compilation errors.
2. Read the title aloud after `If merged, this commit will`.
3. Verify the first character is uppercase.
4. Confirm the commit is single-line unless the user explicitly asked for a multi-line message.
5. If any check fails, rewrite the message, resolve type errors, and re-check.

## 6. Mandatory Pre-Commit Typecheck & Contract Verification

Never propose or run `git commit` without running `npm run typecheck` first.

- husky pre-commit hooks may only execute linters (`eslint`). TypeScript type safety must be verified explicitly via `tsc --noEmit`.
- Verify all mapped object shapes (e.g. mapping internal items to `IMedia` or domain models) fulfill all required interface fields without missing properties.

