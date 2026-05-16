module.exports = {
  extends: ['@repo/eslint-config/base'],
  env: {
    node: true
  },
  parserOptions: {
    project: './tsconfig.json',
    tsconfigRootDir: process.cwd()
  }
};

