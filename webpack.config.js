import path from "node:path";
import HtmlWebpackPlugin from "html-webpack-plugin";

export default {
    mode: "development",
    entry: "./src/index.js",
    output: {
        filename: "main.js",
        path: path.resolve(import.meta.dirname, "dist"),
        clean: true,
    },

    watchOptions: {
        poll: 1000,
        ignored: /node_modules/,
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: "./src/template.html",
            scriptLoading: 'defer'
        }),
    ],
};