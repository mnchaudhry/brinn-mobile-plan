/**
 * ESLint rule: use semantic colour tokens (text-destructive) instead of raw
 * Tailwind shades (text-red-600) or literal colours (bg-[#fff]), and keep
 * corners on the scale: rounded-lg, rounded-xl, rounded-2xl, rounded-full.
 */

const PALETTE = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';
const COLOR_PREFIX = 'text|bg|border(?:-[trblxyse])?|ring|ring-offset|from|to|via|fill|stroke|divide|outline|decoration|shadow|accent|caret|placeholder';

const RAW_SHADE = new RegExp(`(?:^|:|!)(?:${COLOR_PREFIX})-(?:${PALETTE})-\\d{2,3}(?:/\\S+)?$`);
const RAW_COLOR = new RegExp(`(?:^|:|!)(?:${COLOR_PREFIX})-\\[(?:#|rgba?\\(|hsla?\\(|oklch\\()`);
const OFF_SCALE_CORNER = /(?:^|:|!)rounded(?:-(?:[trblse]|[tb][lr]|[se][se]))?-(?:3xl|4xl|\[(?!inherit])[^\]]+])$/;

const violationIn = (token) => {
    if (RAW_SHADE.test(token) || RAW_COLOR.test(token)) {
        return 'useColorToken';
    }
    return OFF_SCALE_CORNER.test(token) ? 'useCornerScale' : null;
};

const rule = {
    meta: {
        type: 'suggestion',
        docs: {
            description: 'Require semantic colour tokens and corners from the design scale in class names',
        },
        schema: [
            {
                type: 'object',
                properties: { allowed: { type: 'integer', minimum: 0 } },
                additionalProperties: false,
            },
        ],
        messages: {
            useColorToken:
                "Use a semantic colour token instead of '{{className}}' (e.g. text-destructive, bg-success/10).",
            useCornerScale:
                "'{{className}}' is off the corner scale. Use rounded-lg, rounded-xl, rounded-2xl or rounded-full.",
        },
    },
    create(context) {
        const allowed = context.options[0]?.allowed ?? 0;
        const violations = [];

        const collect = (node, text) => {
            if (typeof text !== 'string') {
                return;
            }
            for (const className of text.split(/\s+/)) {
                const messageId = violationIn(className);
                if (messageId) {
                    violations.push({ node, messageId, data: { className } });
                }
            }
        };

        return {
            Literal(node) {
                collect(node, node.value);
            },
            TemplateElement(node) {
                collect(node, node.value.cooked ?? node.value.raw);
            },
            'Program:exit'() {
                if (violations.length > allowed) {
                    violations.forEach((violation) => context.report(violation));
                }
            },
        };
    },
};

export default rule;
