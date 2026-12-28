module.exports = function (api) {
  const isJest = api.caller((caller) =>
    Boolean(caller && caller.name === "babel-jest")
  );

  if (isJest) {
    return {
      presets: ["babel-preset-expo"],
      overrides: [
        {
          test: /node_modules[\\/]@react-native[\\/]jest-preset/,
          plugins: ["@babel/plugin-transform-typescript"],
        },
      ],
    };
  }

  return {
    presets: ["babel-preset-expo"],
  };
};