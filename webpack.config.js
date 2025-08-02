const {merge} = require("webpack-merge");
const singleSpaDefaults = require("webpack-config-single-spa-react-ts");
const Dotenv = require("dotenv-webpack");
const path = require("node:path");

module.exports = (webpackConfigEnv, argv) => {
   const defaultConfig = singleSpaDefaults({
      orgName: "central",
      projectName: "userlist",
      webpackConfigEnv,
      argv,
   });

   return merge(defaultConfig, {
      resolve: {
         alias: {
            '@components': path.resolve(__dirname, "src/components"),
            '@utils': path.resolve(__dirname, "src/utils"),
            '@interfaces': path.resolve(__dirname, "src/interfaces"),
            '@services': path.resolve(__dirname, "src/services"),
            '@store': path.resolve(__dirname, "src/store")
         }
      },
      plugins: [
         argv.mode === "production"
            ? new Dotenv({path: "./.env"})
            : new Dotenv({path: "./.env.dev"}),
      ],
      performance: {
         hints: false,
         maxEntrypointSize: 512000,
         maxAssetSize: 512000
      }
   });
};
