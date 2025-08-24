const report = require('multiple-cucumber-html-reporter');

report.generate({
  jsonDir: 'cypress/cucumber-json/',
  reportPath: 'cypress/reports/html/',
  metadata: {
    browser: {
      name: 'chrome',
      version: 'latest',
    },
    device: 'Local test machine',
    platform: {
      name: 'windows',
      version: '22.04',
    },
  },
  customData: {
    title: 'Run info',
    data: [
      {
        label: 'Project',
        value: 'Cypress Cucumber TypeScript Framework',
      },
      {
        label: 'Release',
        value: '1.0.0',
      },
      {
        label: 'Cycle',
        value: 'B-001',
      },
    ],
  },
});
