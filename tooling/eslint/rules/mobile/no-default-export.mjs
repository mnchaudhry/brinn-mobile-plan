
const isToolConfigFile = (filename) => {
    const normalized = filename.replaceAll('\\', '/');
    const parts = normalized.split('/');
    const basenameWithExt = parts.pop() || '';
    const nameWithoutExt = basenameWithExt.replace(/\.(tsx|ts|jsx|js|mjs|cjs)$/, '');

    if (normalized.endsWith('.d.ts')) return true;

    // Root config files
    if (/\.(config|rc)\.(ts|js|mjs|cjs)$/.test(basenameWithExt)) {
        return true;
    }

    if (basenameWithExt.startsWith('jest.setup')) {
        return true;
    }

    return false;
};

const rule = {
    meta: {
        type: 'suggestion',
        docs: {
            description:
                'Disallow default exports',
        },
        schema: [],
        messages: {
            noDefaultExport:
                'Default exports are not allowed. Use named exports instead. Only expo-router files in app/ need a default export.',
        },
    },
    create(context) {
        const filename = context.filename ?? context.getFilename();
        if (isToolConfigFile(filename)) return {};

        return {
            ExportDefaultDeclaration(node) {
                context.report({
                    node,
                    messageId: 'noDefaultExport',
                });
            },
            ExportNamedDeclaration(node) {
                const defaultSpecifier = node.specifiers?.find(
                    (s) => s.exported?.name === 'default'
                );
                if (defaultSpecifier) {
                    context.report({
                        node: defaultSpecifier,
                        messageId: 'noDefaultExport',
                    });
                }
            },
        };
    },
};

export default rule;
