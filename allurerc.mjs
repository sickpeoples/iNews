export default ({
  name: 'Portal Automation',
  output: './allure-report',
  historyPath: './allure-history/history.jsonl',
  appendHistory: true,
  historyLimit: 30,
  plugins: {
    allure2: {
      options: {
        reportName: 'Portal Automation',
        reportLanguage: 'en',
        singleFile: false,
      },
    },
  },
});
