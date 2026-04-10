import globals from "globals";
import pluginJs from "@eslint/js";

export default [
  { languageOptions: { globals: globals.node } },
  pluginJs.configs.recommended,
  {
    rules: {
      "no-unused-vars": "off",
      "no-undef": "error",
      "no-console": "off",
      "no-multiple-empty-lines": ["error", { max: 1 }],
      "semi": ["warn", "always"],
      "quotes": ["warn", "double"],
      "@typescript-eslint/no-explicit-any": "off"
    }
  }
];