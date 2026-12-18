module.exports = {
  testEnvironment: 'node',
  collectCoverageFrom: ['src/js/**/*.js'],
  coverageThreshold: {
    global: {
      lines: 70,
    },
  },
};
