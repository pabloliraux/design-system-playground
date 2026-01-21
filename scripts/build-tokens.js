import fs from "fs";
import path from "path";

// caminhos
const inputPath = path.resolve("tokens/figma.tokens.json");
const outputPath = path.resolve("src/tokens/tokens.generated.js");

// lê o JSON do Figma
const raw = JSON.parse(fs.readFileSync(inputPath, "utf-8"));

// gera um objeto JS simples
const tokens = {
  colors: {
    neutral: {
      black: raw.neutral.black.value,
      white: raw.neutral.white.value,
    },
  },
};

// escreve o arquivo final
fs.mkdirSync("src/tokens", { recursive: true });

fs.writeFileSync(
  outputPath,
  `export const tokens = ${JSON.stringify(tokens, null, 2)};`
);

console.log("✅ Tokens gerados com sucesso");
