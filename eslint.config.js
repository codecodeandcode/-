// eslint.config.js
import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";

export default [
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globals.browser,
    },
    plugins: {
      react: pluginReact,
    },
    settings: {
      react: {
        version: "detect",
      },
    },
    extends: [
      js.configs.recommended,
      pluginReact.configs.flat.recommended,
      pluginReact.configs.flat["jsx-runtime"], // 🔥 避免 React must be in scope
    ],
    rules: {
      "react/react-in-jsx-scope": "off", // 🔥 避免必须 import React
      "react/jsx-no-target-blank": "off", // 继续提示 target="_blank" 安全问题（你也可以关）
    },
  },
];
