
const rule = {
    meta: {
        type: 'suggestion',
        docs: {
            description:
                'Restrict relative imports to a maximum depth of 2 levels (../../). Use alias (@/...) for deeper paths.',
        },
        schema: [],
        messages: {
            tooDeep:
                'Relative import depth cannot exceed 2 levels ("../../"). Use the "@/" path alias instead of "{{source}}".',
        },
    },
    create(context) {
        const checkSource = (node) => {
            const source = node.source?.value;
            if (typeof source === 'string' && (source.startsWith('../../../'))) {
                context.report({
                    node: node.source,
                    messageId: 'tooDeep',
                    data: {
                        source,
                    },
                });
            }
        };

        return {
            ImportDeclaration: checkSource,
            ExportNamedDeclaration: checkSource,
            ExportAllDeclaration: checkSource,
            ImportExpression(node) {
                if (node.source?.type === 'Literal' && typeof node.source.value === 'string') {
                    const source = node.source.value;
                    if (source.startsWith('../../../')) {
                        context.report({
                            node: node.source,
                            messageId: 'tooDeep',
                            data: {
                                source,
                            },
                        });
                    }
                }
            },
        };
    },
};

export default rule;
