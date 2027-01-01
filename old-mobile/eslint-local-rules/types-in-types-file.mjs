/**
 * ESLint rule: exported types/interfaces/enums only from `*.types.ts`
 * (except `contracts/**`, which is the public type surface).
 */
const isAllowedFile = (filename) => {
    const normalized = filename.replaceAll('\\', '/');
    if (normalized.includes('/contracts/')) return true;
    return /\.types\.ts$/.test(normalized);
};

const TYPE_EXPORT_KINDS = new Set([
    'TSInterfaceDeclaration',
    'TSTypeAliasDeclaration',
    'TSEnumDeclaration',
]);

export default {
    meta: {
        type: 'problem',
        docs: {
            description:
                'Allow exported types/interfaces/enums only from *.types.ts files',
        },
        schema: [],
        messages: {
            typesFileOnly:
                'Export "{{name}}" from a *.types.ts file (not {{file}}).',
        },
    },
    create(context) {
        const filename = context.filename ?? context.getFilename();
        if (isAllowedFile(filename)) return {};

        const reportExport = (node, name) => {
            context.report({
                node,
                messageId: 'typesFileOnly',
                data: {
                    name: name ?? 'type',
                    file: filename.split('/').pop() ?? filename,
                },
            });
        };

        return {
            ExportNamedDeclaration(node) {
                if (node.declaration && TYPE_EXPORT_KINDS.has(node.declaration.type)) {
                    const decl = node.declaration;
                    const name =
                        'id' in decl && decl.id && 'name' in decl.id
                            ? decl.id.name
                            : undefined;
                    reportExport(node, name);
                    return;
                }

                if (node.exportKind === 'type' && node.specifiers?.length) {
                    for (const specifier of node.specifiers) {
                        reportExport(
                            specifier,
                            specifier.exported?.name ?? specifier.local?.name
                        );
                    }
                }
            },
            ExportDefaultDeclaration(node) {
                if (TYPE_EXPORT_KINDS.has(node.declaration?.type)) {
                    reportExport(node, 'default');
                }
            },
        };
    },
};
