import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";
import stylistic from "@stylistic/eslint-plugin";
import eslintConfigPrettier from "eslint-config-prettier";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const serverOnly = 'ImportDeclaration[source.value="server-only"]';
const moduleDirective =
  "Program > ExpressionStatement[expression.value=/^use (client|server|cache)$/]";
const declarations = [
  "function",
  "class",
  "type",
  "interface",
  "enum",
  {
    selector:
      ":matches(ExportNamedDeclaration, ExportDefaultDeclaration)[declaration.type=/^(FunctionDeclaration|ClassDeclaration|TSTypeAliasDeclaration|TSInterfaceDeclaration|TSEnumDeclaration)$/]",
  },
];

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  eslintConfigPrettier,
  {
    files: ["src/**/*.{js,jsx,ts,tsx,mjs,cjs,mts,cts}"],
    ignores: ["src/lib/database.types.ts", "src/shared/components/ui/**"],
    plugins: { "@stylistic": stylistic },
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: `${moduleDirective}[loc.start.line>1], ${serverOnly}[loc.start.line>1]`,
          message:
            "Place the module directive or server-only marker on the first line.",
        },
      ],
      "@stylistic/padding-line-between-statements": [
        "error",
        { blankLine: "always", prev: "import", next: "*" },
        { blankLine: "any", prev: "import", next: "import" },
        {
          blankLine: "always",
          prev: [{ selector: moduleDirective }, { selector: serverOnly }],
          next: "*",
        },
        { blankLine: "always", prev: "*", next: declarations },
        { blankLine: "always", prev: declarations, next: "*" },
        {
          blankLine: "always",
          prev: "*",
          next: ["try", "switch", "for", "while", "return"],
        },
        {
          blankLine: "always",
          prev: ["try", "switch", "for", "while", "if"],
          next: "*",
        },
        { blankLine: "any", prev: "if", next: "if" },
      ],
    },
  },
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "dist/**",
      "next-env.d.ts",
    ],
  },
];

export default eslintConfig;
