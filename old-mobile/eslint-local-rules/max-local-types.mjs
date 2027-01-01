/**
 * ESLint rule: non-*.types.ts files may have at most 2 module-level
 * interface / type / enum declarations. Nested decls do not count.
 */
const isTypesFile = (filename) => {
    const normalized = filename.replaceAll('\\', '/');
    if (normalized.includes('/contracts/')) return true;
    return /\.types\.ts$/.test(normalized);
};

const isModuleLevel = (node) => {
    let current = node.parent;
    while (current) {
        if (current.type === 'Program') return true;
        if (current.type === 'ExportNamedDeclaration' || current.type === 'ExportDefaultDeclaration') {
            current = current.parent;
            continue;
        }
        return false;
    }
    return false;
};

const declarationName = (node) => {
    if (node.id && node.id.name) return node.id.name;
    return 'type';
};

export default {
    meta: {
        type: 'problem',
        docs: {
            description:
                'Limit module-level type declarations in non-*.types.ts files to 2',
        },
        schema: [],
        messages: {
            tooMany:
                'Non-*.types.ts files may declare at most 2 module-level types (found {{count}} including "{{name}}"). Move excess to a colocated *.types.ts file.',
        },
    },
    create(context) {
        const filename = context.filename ?? context.getFilename();
        if (isTypesFile(filename)) return {};

        const seen = [];

        const visit = (node) => {
            if (!isModuleLevel(node)) return;
            seen.push(node);
            if (seen.length > 2) {
                context.report({
                    node,
                    messageId: 'tooMany',
                    data: {
                        count: String(seen.length),
                        name: declarationName(node),
                    },
                });
            }
        };

        return {
            TSInterfaceDeclaration: visit,
            TSTypeAliasDeclaration: visit,
            TSEnumDeclaration: visit,
        };
    },
};
