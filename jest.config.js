module.exports = {
  testEnvironment: "node",
  testMatch: [
    "**/tests/unit/**/*.test.js",
    "**/tests/integration/**/*.test.js",
    "**/tests/load/**/*.test.js",
  ],
  collectCoverage: true,
  coverageDirectory: "coverage",
};
