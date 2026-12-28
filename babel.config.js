module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    overrides: [
      {
        test: /node_modules[\\/]@react-native[\\/]jest-preset/,
        plugins: ["@babel/plugin-transform-typescript"],
      },
    ],
  };
};