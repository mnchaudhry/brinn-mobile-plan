import path from 'path';

/**
 * ESLint rule: every `*.server.ts` / `*.server.tsx` file must import the
 * `server-only` package, so an accidental import from a Client Component
 * fails the build instead of silently shipping server-only code (auth
 * sessions, DB access, internal-auth secrets, ...) to the browser.
 */
const rule = {
    meta: {
        type: 'problem',
        docs: {
            description: 'Require *.server.ts(x) files to import "server-only"',
        },
        schema: [],
        messages: {
            missingServerOnlyGuard:
                "'{{filename}}' is a *.server file but doesn't `import \"server-only\";`. Add it so this file can't accidentally be bundled into a Client Component.",
        },
    },
    create(context) {
        const fullPath = context.filename ?? context.getFilename();
        const basename = path.basename(fullPath);

        if (!/\.server\.tsx?$/.test(basename)) {
            return {};
        }
        if (basename.endsWith('.test.ts') || basename.endsWith('.test.tsx')) {
            return {};
        }

        return {
            Program(node) {
                const hasGuard = node.body.some(
                    (statement) =>
                        statement.type === 'ImportDeclaration' &&
                        statement.source.value === 'server-only',
                );
                if (!hasGuard) {
                    context.report({
                        node,
                        messageId: 'missingServerOnlyGuard',
                        data: { filename: basename },
                    });
                }
            },
        };
    },
};

export default rule;
