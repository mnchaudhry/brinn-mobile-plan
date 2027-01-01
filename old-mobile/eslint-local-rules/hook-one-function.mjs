/**
 * ESLint rule: hook files (basename starting with `use`) may declare
 * only one module-level function — the hook itself. Move helpers inside
 * the hook or into a colocated `*.utils.ts` file.
 */

const fileBasename = (filename) => {
    const normalized = filename.replaceAll('\\', '/');
    const parts = normalized.split('/');
    return parts[parts.length - 1] ?? normalized;
};

const isHookFile = (filename) => /^use/.test(fileBasename(filename));

const isHookName = (name) => typeof name === 'string' && /^use/.test(name);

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

const functionName = (node) => {
    if (node.type === 'FunctionDeclaration' && node.id?.name) {
        return node.id.name;
    }
    if (
        node.type === 'VariableDeclarator' &&
        node.id?.type === 'Identifier'
    ) {
        return node.id.name;
    }
    return 'function';
};

export default {
    meta: {
        type: 'problem',
        docs: {
            description:
                'Allow only one module-level function in hook files (the hook itself)',
        },
        schema: [],
        messages: {
            onlyOne:
                'Hook files may declare only one module-level function (the hook). Move "{{name}}" inside the hook or into a *.utils.ts file.',
        },
    },
    create(context) {
        const filename = context.filename ?? context.getFilename();
        if (!isHookFile(filename)) return {};

        const seen = [];

        const visitFunction = (node) => {
            if (!isModuleLevel(node)) return;
            seen.push(node);
        };

        return {
            FunctionDeclaration(node) {
                visitFunction(node);
            },
            VariableDeclarator(node) {
                if (!isFunctionInit(node.init)) return;
                visitFunction(node);
            },
            'Program:exit'() {
                if (seen.length <= 1) return;

                const hooks = seen.filter((node) =>
                    isHookName(functionName(node))
                );
                const helpers = seen.filter(
                    (node) => !isHookName(functionName(node))
                );

                for (const node of helpers) {
                    context.report({
                        node,
                        messageId: 'onlyOne',
                        data: { name: functionName(node) },
                    });
                }

                if (hooks.length > 1) {
                    for (const node of hooks.slice(1)) {
                        context.report({
                            node,
                            messageId: 'onlyOne',
                            data: { name: functionName(node) },
                        });
                    }
                }
            },
        };
    },
};
