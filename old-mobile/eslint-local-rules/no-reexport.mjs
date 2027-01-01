/**
 * ESLint rule: re-exports are prohibited
 * (`export * from '…'`, `export { … } from '…'`).
 */

export default {
    meta: {
        type: 'problem',
        docs: {
            description:
                'Disallow re-exports (export * from / export { } from)',
        },
        schema: [],
        messages: {
            noReexport:
                'Re-exports are prohibited. Import from the source module instead of re-exporting.',
        },
    },
    create(context) {
        return {
            ExportAllDeclaration(node) {
                context.report({
                    node,
                    messageId: 'noReexport',
                });
            },
            ExportNamedDeclaration(node) {
                if (!node.source) return;
                context.report({
                    node,
                    messageId: 'noReexport',
                });
            },
        };
    },
};
