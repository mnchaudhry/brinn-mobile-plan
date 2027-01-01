/**
 * ESLint rule: function parameters (including destructured patterns and type annotations)
 * must be closed on a single compressed line.
 *
 * Example allowed:
 *   export const GoogleIcon = ({ className }: PropsWithClassName) => {
 *
 * Example disallowed:
 *   export const GoogleIcon = ({
 *     className
 *   }: PropsWithClassName) => {
 */

const isIgnoredFile = (filename) => {
    const normalized = filename.replaceAll('\\', '/');
    if (normalized.includes('/src/components/ui/')) return true;
    if (/\.(test|spec)\.(ts|tsx|js|jsx)$/.test(normalized)) return true;
    return false;
};

const compressParamText = (text) => {
    return text
        .replace(/\s*\n\s*/g, ' ')
        .replace(/\s+/g, ' ')
        .replace(/\{\s+/g, '{ ')
        .replace(/\s+\}/g, ' }')
        .replace(/,\s*\}/g, ' }')
        .replace(/\s*,\s*/g, ', ')
        .replace(/,\s*$/, '')
        .trim();
};

const rule = {
    meta: {
        type: 'layout',
        docs: {
            description: 'Require function parameters to be closed on a single compressed line',
        },
        fixable: 'whitespace',
        schema: [],
        messages: {
            singleLine: 'Function parameters must be closed on a single compressed line.',
        },
    },
    create(context) {
        const filename = context.filename ?? context.getFilename();
        if (isIgnoredFile(filename)) return {};

        const sourceCode = context.sourceCode ?? context.getSourceCode();

        const checkFunction = (node) => {
            if (!node.params || node.params.length === 0) return;

            const firstParam = node.params[0];
            const lastParam = node.params[node.params.length - 1];

            // Find the opening parenthesis before or at the first param
            const openParen = sourceCode.getTokenBefore(firstParam, (token) => token.value === '(');
            // Find the closing parenthesis after or at the last param
            const closeParen = sourceCode.getTokenAfter(lastParam, (token) => token.value === ')');

            // If paren-enclosed param list spans multiple lines
            if (openParen && closeParen && openParen.loc.start.line !== closeParen.loc.end.line) {
                context.report({
                    node,
                    loc: {
                        start: openParen.loc.start,
                        end: closeParen.loc.end,
                    },
                    messageId: 'singleLine',
                    fix(fixer) {
                        const inner = sourceCode.text
                            .slice(openParen.range[1], closeParen.range[0]);
                        const compressed = compressParamText(inner);

                        return fixer.replaceTextRange(
                            [openParen.range[0], closeParen.range[1]],
                            `(${compressed})`
                        );
                    },
                });
                return;
            }

            // Check individual params (e.g. multi-line pattern if not caught by parens)
            for (const param of node.params) {
                if (param.loc.start.line !== param.loc.end.line) {
                    context.report({
                        node: param,
                        messageId: 'singleLine',
                        fix(fixer) {
                            const original = sourceCode.text.slice(param.range[0], param.range[1]);
                            const compressed = compressParamText(original);

                            return fixer.replaceTextRange(
                                [param.range[0], param.range[1]],
                                compressed
                            );
                        },
                    });
                }
            }
        };

        return {
            FunctionDeclaration: checkFunction,
            FunctionExpression: checkFunction,
            ArrowFunctionExpression: checkFunction,
        };
    },
};

export default rule;
