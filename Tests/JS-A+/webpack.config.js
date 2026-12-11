var webpack = require('webpack');

module.exports = {
  mode: 'development',
  context: __dirname,
  entry: './index.js',
  output: {
    path: __dirname + '/build',
    filename: 'build.js',
    library: 'runTests'
  },
  stats: {
    warnings: false
  },
  plugins: [
    // webpack 5 stopped shimming Node globals. `assert` pulls in `util`, which
    // reads `process.env`, and JavaScriptCore has no `process`.
    new webpack.ProvidePlugin({ process: 'process/browser.js' })
  ],
};
