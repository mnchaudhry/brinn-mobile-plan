/**
 * ESLint rule: agent-core constant conventions.
 *
 * - `as const` variables must be SCREAMING_SNAKE_CASE
 * - SCREAMING_SNAKE_CASE may use `as const` but is not required to
 * - Constants only at module scope
 * - Non-*.constants.ts files: at most one constant
 * - Object property `as const` is exempt from naming
 * - Do not use `as const` on non-constant (non-screaming) variables
 * - Do not use `as const` when TypeScript rejects it (TS1355)
 */

const SCREAMING_SNAKE = /^[A-Z][A-Z0-9]*(_[A-Z0-9]+)*$/;

const isConstantsFile = (filename) => /\.constants\.ts$/.test(filename.replaceAll('\\', '/'));

const isScreamingSnake = (name) => typeof name === 'string' && SCREAMING_SNAKE.test(name);

const isConstKeywordAnnotation = (typeAnnotation) => {
    if (!typeAnnotation) return false;
    if (typeAnnotation.type === 'TSTypeReference') {
        const name = typeAnnotation.typeName;
        return name?.type === 'Identifier' && name.name === 'const';
    }
    return typeAnnotation.type === 'TSConstKeyword';
};

const isAsConstExpression = (node) => {
    if (!node) return false;
    if (node.type === 'TSAsExpression' || node.type === 'TSTypeAssertion') {
        return isConstKeywordAnnotation(node.typeAnnotation);
    }
    return false;
};

/**
 * True when the initializer contains an `as const` assertion after unwrapping
 * TSSatisfiesExpression / parentheses.
 */
const initializerHasAsConstAssertion = (node) => {
    let current = node;
    while (current) {
        if (isAsConstExpression(current)) return true;

        if (current.type === 'TSSatisfiesExpression') {
            current = current.expression;
            continue;
        }

        if (current.type === 'ParenthesizedExpression') {
            current = current.expression;
            continue;
        }

        return false;
    }
    return false;
};

const unwrapSatisfiesAndParens = (node) => {
    let current = node;
    while (current) {
        if (
            current.type === 'TSSatisfiesExpression' ||
            current.type === 'ParenthesizedExpression'
        ) {
            current = current.expression;
            continue;
        }
        break;
    }
    return current;
};

const getConstAssertionOperand = (init) => {
    const unwrapped = unwrapSatisfiesAndParens(init);
    if (isAsConstExpression(unwrapped)) {
        return unwrapped.expression;
    }
    return unwrapped;
};

/**
 * Mirrors TypeScript TS1355: const assertions are only valid on enum member
 * references, or string / number / boolean / array / object literals
 * (plus unary +/- on numeric literals and template literals).
 */
const isValidConstAssertionTarget = (node) => {
    if (!node) return false;

    let current = node;
    while (current?.type === 'ParenthesizedExpression') {
        current = current.expression;
    }
    if (!current) return false;

    switch (current.type) {
        case 'Literal': {
            if (current.regex) return false;
            return true;
        }
        case 'TemplateLiteral':
        case 'ArrayExpression':
        case 'ObjectExpression':
            return true;
        case 'UnaryExpression':
            return (
                (current.operator === '-' || current.operator === '+' || current.operator === '~') &&
                isValidConstAssertionTarget(current.argument)
            );
        case 'MemberExpression':
            return (
                !current.computed &&
                current.property?.type === 'Identifier' &&
                (current.object?.type === 'Identifier' || current.object?.type === 'MemberExpression')
            );
        default:
            return false;
    }
};

const functionLike = new Set([
    'FunctionDeclaration',
    'FunctionExpression',
    'ArrowFunctionExpression',
    'MethodDefinition',
    'ClassMethod',
]);

const isInsideFunction = (node) => {
    let current = node.parent;
    while (current) {
        if (functionLike.has(current.type)) return true;
        if (current.type === 'Program') return false;
        current = current.parent;
    }
    return false;
};

const isModuleScope = (node) => {
    let current = node.parent;
    while (current) {
        if (current.type === 'Program') return true;
        if (
            current.type === 'ExportNamedDeclaration' ||
            current.type === 'ExportDefaultDeclaration' ||
            current.type === 'VariableDeclaration'
        ) {
            current = current.parent;
            continue;
        }
        return false;
    }
    return false;
};

export default {
    meta: {
        type: 'problem',
        docs: {
            description: 'Enforce SCREAMING_SNAKE constant conventions (as const optional)',
        },
        schema: [],
        messages: {
            asConstNeedsScreaming:
                'Variables using `as const` must be SCREAMING_SNAKE_CASE (found "{{name}}").',
            asConstInvalidTarget:
                '`as const` is not valid for this initializer under TypeScript (found "{{name}}").',
            constantsModuleScopeOnly:
                'Constants must be declared at module scope (found "{{name}}").',
            tooManyConstants:
                'Non-*.constants.ts files may contain at most one constant (found {{count}} including "{{name}}"). Move extras to a colocated *.constants.ts file.',
            asConstOnNonConstant:
                'Do not use `as const` on non-constant variables (found "{{name}}").',
        },
    },
    create(context) {
        const filename = context.filename ?? context.getFilename();
        const constantsFile = isConstantsFile(filename);
        const moduleConstants = [];

        const recordModuleConstant = (node, name) => {
            if (!isModuleScope(node)) return;
            moduleConstants.push({ node, name });
            if (!constantsFile && moduleConstants.length > 1) {
                context.report({
                    node,
                    messageId: 'tooManyConstants',
                    data: { count: String(moduleConstants.length), name },
                });
            }
        };

        return {
            VariableDeclarator(node) {
                if (node.id?.type !== 'Identifier') return;
                const name = node.id.name;
                const screaming = isScreamingSnake(name);
                const hasAsConst = initializerHasAsConstAssertion(node.init);
                const operand = getConstAssertionOperand(node.init);
                const asConstAllowed = isValidConstAssertionTarget(operand);
                const isConstant = screaming || hasAsConst;

                if (!isConstant) return;

                if (isInsideFunction(node)) {
                    context.report({
                        node,
                        messageId: 'constantsModuleScopeOnly',
                        data: { name },
                    });
                    return;
                }

                if (hasAsConst && !asConstAllowed) {
                    context.report({
                        node: node.id,
                        messageId: 'asConstInvalidTarget',
                        data: { name },
                    });
                }

                if (hasAsConst && !screaming) {
                    context.report({
                        node: node.id,
                        messageId: 'asConstOnNonConstant',
                        data: { name },
                    });
                    context.report({
                        node: node.id,
                        messageId: 'asConstNeedsScreaming',
                        data: { name },
                    });
                    return;
                }

                // SCREAMING_SNAKE may omit as const; still counts as a constant.
                if (screaming) {
                    recordModuleConstant(node, name);
                }
            },
        };
    },
};
