/**
 * ESLint rule: import declarations must be contiguous and sorted
 * alphabetically by the full module path string.
 */

const compareSources = (a, b) => {
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
};

const importKindRank = (node) => (node.importKind === 'type' ? 1 : 0);

const compareImports = (a, b) => {
    const bySource = compareSources(a.source.value, b.source.value);
    if (bySource !== 0) return bySource;
    return importKindRank(a) - importKindRank(b);
};

const isSorted = (imports) => {
    for (let i = 1; i < imports.length; i += 1) {
        if (compareImports(imports[i - 1], imports[i]) > 0) return false;
    }
    return true;
};

export default {
    meta: {
        type: 'layout',
        docs: {
            description:
                'Require imports to be contiguous and sorted alphabetically by full module path',
        },
        fixable: 'code',
        schema: [],
        messages: {
            unordered:
                'Imports must be ordered alphabetically by module path (compare full source strings).',
            interleaved:
                'Keep all imports together; do not interleave imports with other declarations.',
        },
    },
    create(context) {
        const sourceCode = context.sourceCode ?? context.getSourceCode();

        return {
            Program(program) {
                const body = program.body;
                const importNodes = body.filter(
                    (node) => node.type === 'ImportDeclaration'
                );
                if (importNodes.length < 1) return;

                const firstIndex = body.indexOf(importNodes[0]);
                const lastIndex = body.indexOf(
                    importNodes[importNodes.length - 1]
                );

                let interleaved = false;
                for (let i = firstIndex; i <= lastIndex; i += 1) {
                    if (body[i].type !== 'ImportDeclaration') {
                        interleaved = true;
                        break;
                    }
                }

                const unordered = !isSorted(importNodes);
                if (!interleaved && !unordered) return;

                context.report({
                    node: importNodes[0],
                    messageId: interleaved ? 'interleaved' : 'unordered',
                    fix(fixer) {
                        const sortedImports = [...importNodes].sort(compareImports);
                        const parts = sortedImports.map((node) =>
                            sourceCode.getText(node)
                        );

                        if (interleaved) {
                            for (let i = firstIndex; i <= lastIndex; i += 1) {
                                if (body[i].type !== 'ImportDeclaration') {
                                    parts.push(sourceCode.getText(body[i]));
                                }
                            }
                        }

                        return fixer.replaceTextRange(
                            [
                                body[firstIndex].range[0],
                                body[lastIndex].range[1],
                            ],
                            parts.join('\n')
                        );
                    },
                });
            },
        };
    },
};
