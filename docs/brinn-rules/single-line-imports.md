# Single-line imports

Named imports from one module stay on **one line**. Do not expand the brace list across multiple lines.

```ts
import { ISkillRegistry, ParsedSkillDocument, SkillIndexEntry } from './skill.types';
```

Not:

```ts
import {
    ISkillRegistry,
    ParsedSkillDocument,
    SkillIndexEntry,
} from './skill.types';
```

## Enforcement

- Cursor: `.cursor/rules/single-line-imports.mdc`
- ESLint (agent-core): `brinn/single-line-imports` in `brinn-server/eslint.config.mjs`
