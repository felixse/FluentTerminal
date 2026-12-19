const path = require('path');

module.exports = {
  mode: 'production',
  target: 'browserslist:edge 18',
  entry: './src/index.ts',
  module: {
    rules: [
      // The UWP WebView runs EdgeHTML, including for code shipped by xterm.
      {
        test: /\.m?js$/,
        include: path.resolve(__dirname, 'node_modules/@xterm'),
        use: {
          loader: 'swc-loader',
          options: { env: { targets: { edge: '18' }, mode: 'usage', coreJs: '3' } },
        },
      },
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: [ '.tsx', '.ts', '.js' ],
  },
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
  },
};
