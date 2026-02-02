export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow alert() usage',
    },
    schema: [],
  },
  create(context) {
    return {
      CallExpression(node) {
        if (node.callee.name === 'alert') {
          context.report({
            node,
            message: 'Do not use alert()',
          })
        }
      },
    }
  },
}
