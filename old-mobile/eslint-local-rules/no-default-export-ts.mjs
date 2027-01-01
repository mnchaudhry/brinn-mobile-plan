/**
 * ESLint rule: default exports are prohibited in `.ts` files
 * (`.tsx` is allowed for Expo Router screens/layouts).
 */

const isPlainTsFile = (filename) => {
    const normalized = filename.replaceAll('\\', '/');
    return normalized.endsWith('.ts') && !normalized.endsWith('.d.ts');
};

export default {
    meta: {
        type: 'problem',
        docs: {
            description: 'Disallow default exports in .ts files',
        },
        schema: [],
        messages: {
            noDefault:
                'Default exports are prohibited in .ts files. Use a named export instead.',
        },
    },
    create(context) {
        const filename = context.filename ?? context.getFilename();
        if (!isPlainTsFile(filename)) return {};

        return {
            ExportDefaultDeclaration(node) {
                context.report({
                    node,
                    messageId: 'noDefault',
                });
            },
        };
    },
};
