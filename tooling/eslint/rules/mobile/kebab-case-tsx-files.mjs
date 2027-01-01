import path from 'path';

const ALLOWED_RESERVED_NAMES = new Set(['index.tsx']);

const rule = {
    meta: {
        type: 'problem',
        docs: {
            description: 'Enforce index.tsx naming convention for all component .tsx files',
        },
        schema: [],
        messages: {
            mustBeIndexTsx:
                "Component TSX file '{{filename}}' must be named 'index.tsx' inside its own component folder.",
            kebabCaseTsx:
                "TSX filename '{{filename}}' must be kebab-case (no camelCase or PascalCase).",
        },
    },
    create(context) {
        const fullPath = context.filename ?? context.getFilename();
        if (!fullPath || !fullPath.endsWith('.tsx')) {
            return {};
        }

        const basename = path.basename(fullPath);
        const nameWithoutExt = basename.replace(/\.tsx$/, "");

        // Disallow uppercase (camelCase or PascalCase)
        if (/[A-Z]/.test(nameWithoutExt)) {
            return {
                Program(node) {
                    context.report({
                        node,
                        messageId: 'kebabCaseTsx',
                        data: {
                            filename: basename,
                        },
                    });
                },
            };
        }

        // Allow entry files
        if (ALLOWED_RESERVED_NAMES.has(basename)) {
            return {};
        }

        // Allow test files (*.test.tsx, *.spec.tsx)
        if (basename.endsWith('.test.tsx') || basename.endsWith('.spec.tsx')) {
            return {};
        }

        // All component .tsx files MUST be named index.tsx
        return {
            Program(node) {
                context.report({
                    node,
                    messageId: 'mustBeIndexTsx',
                    data: {
                        filename: basename,
                    },
                });
            },
        };
    },
};

export default rule;
