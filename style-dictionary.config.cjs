module.exports = {
  source: ["tokens/**/*.json"],

  platforms: {
    js: {
      transformGroup: "js",
      buildPath: "src/tokens/",
      files: [
        {
          destination: "tokens.generated.js",
          format: "javascript/es6"
        }
      ]
    }
  }
};
