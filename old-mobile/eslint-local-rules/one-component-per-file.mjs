/**
 * ESLint rule: each `.tsx` file may declare at most one module-level
 * React component (PascalCase function/const or class).
 */

const isTsxFile = (filename) =>
    filename.replaceAll('\\', '/').endsWith('.tsx');

const isPascalCase = (name) =>
    typeof name === 'string' && /^[A-Z][A-Za-z0-9]*$/.test(name);

const isModuleLevel = (node) => {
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

const isFunctionInit = (init) =>
    init &&
    (init.type === 'ArrowFunctionExpression' ||
        init.type === 'FunctionExpression');

const JSX_TYPES = new Set(['JSXElement', 'JSXFragment']);

const containsJsx = (node) => {
    if (!node || typeof node !== 'object') return false;
    const stack = [node];
    const visited = new Set();

    while (stack.length > 0) {
        const current = stack.pop();
        if (!current || typeof current !== 'object') continue;
        if (visited.has(current)) continue;
        visited.add(current);

        if (JSX_TYPES.has(current.type)) return true;

        for (const [key, value] of Object.entries(current)) {
            if (key === 'parent' || key === 'range' || key === 'loc') continue;
            if (Array.isArray(value)) {
                for (const item of value) {
                    if (item && typeof item === 'object' && item.type) {
                        stack.push(item);
                    }
                }
            } else if (value && typeof value === 'object' && value.type) {
                stack.push(value);
            }
        }
    }
    return false;
};

const componentName = (node) => {
    if (node.type === 'FunctionDeclaration' && node.id?.name) {
        return node.id.name;
    }
    if (node.type === 'ClassDeclaration' && node.id?.name) {
        return node.id.name;
    }
    if (
        node.type === 'VariableDeclarator' &&
        node.id?.type === 'Identifier'
    ) {
        return node.id.name;
    }
    return 'Component';
};

export default {
    meta: {
        type: 'problem',
        docs: {
            description: 'Allow at most one React component per .tsx file',
        },
        schema: [],
        messages: {
            tooMany:
                '.tsx files may declare at most one component (found extra "{{name}}"). Move it to its own file.',
        },
    },
    create(context) {
        const filename = context.filename ?? context.getFilename();
        if (!isTsxFile(filename)) return {};

        const seen = [];

        const visitComponent = (node) => {
            if (!isModuleLevel(node)) return;
            seen.push(node);
            if (seen.length > 1) {
                context.report({
                    node,
                    messageId: 'tooMany',
                    data: { name: componentName(node) },
                });
            }
        };

        return {
            FunctionDeclaration(node) {
                const name = node.id?.name;
                if (isPascalCase(name) || containsJsx(node.body)) {
                    visitComponent(node);
                }
            },
            VariableDeclarator(node) {
                if (!isFunctionInit(node.init)) return;
                const name =
                    node.id?.type === 'Identifier' ? node.id.name : undefined;
                if (isPascalCase(name) || containsJsx(node.init.body)) {
                    visitComponent(node);
                }
            },
            ClassDeclaration(node) {
                if (isPascalCase(node.id?.name) || containsJsx(node.body)) {
                    visitComponent(node);
                }
            },
        };
    },
};
