const COLOR = /(?:^|[\s("':,])#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b|\b(?:rgba?|hsla?)\(/i;

const rule = {
    meta: {
        type: 'problem',
        docs: { description: 'Disallow raw colour values. Colours come from @brinn/tokens.' },
        schema: [],
        messages: { rawColor: "Use a colour token instead of '{{value}}'." },
    },
    create(context) {
        const check = (node, value) => {
            if (typeof value === 'string' && COLOR.test(value)) {
                context.report({ node, messageId: 'rawColor', data: { value } });
            }
        };

        return {
            Literal(node) {
                check(node, node.value);
            },
            TemplateElement(node) {
                check(node, node.value.cooked ?? node.value.raw);
            },
        };
    },
};

export default rule;
