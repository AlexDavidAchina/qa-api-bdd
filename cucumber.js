export default {
  default: {
    paths: ['features/**/*.feature'],
    import: [
      'src/support/**/*.ts',
      'src/steps/**/*.ts',
    ],
    loader: ['tsx'],
    format: [
      'progress-bar',
      'html:reports/cucumber-report.html',
    ],
    formatOptions: {
      snippetInterface: 'async-await',
    },
  },
};