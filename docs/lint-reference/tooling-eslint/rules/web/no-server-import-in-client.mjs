/**
 * ESLint rule: a file with the "use client" directive must never import a
 * server-only module — anything matching `*.server` (this repo's naming
 * convention for server-only modules) or the `server-only` package itself.
 * Catches the boundary violation at lint time instead of relying solely on
 * the `server-only` package's build-time throw.
 */
const rule = {
    meta: {
        type: 'problem',
        docs: {
            description: 'Disallow importing server-only modules from a Client Component',
        },
        schema: [],
        messages: {
            noServerImportInClient:
                "'{{source}}' is a server-only module and can't be imported from a Client Component (\"use client\").",
        },
    },
    create(context) {
        let isClientComponent = false;

        return {
            Program(node) {
                const first = node.body[0];
                isClientComponent =
                    first?.type === 'ExpressionStatement' &&
                    first.expression.type === 'Literal' &&
                    first.expression.value === 'use client';
            },
            ImportDeclaration(node) {
                if (!isClientComponent) return;
                const source = node.source.value;
                if (typeof source !== 'string') return;
                if (source === 'server-only' || /\.server$/.test(source)) {
                    context.report({
                        node,
                        messageId: 'noServerImportInClient',
                        data: { source },
                    });
                }
            },
        };
    },
};

export default rule;
