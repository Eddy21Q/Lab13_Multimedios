import { readFileSync, writeFileSync } from "node:fs";
import { argv, exit } from "node:process";
import { parseArgs, styleText } from "node:util";

const showHelp = () => {
  console.log(`Uso:
  node analizar.js --file <texto.txt>
  node analizar.js -f <texto.txt> -o <resumen.txt>

Opciones:
  -f, --file     Ruta del archivo de texto a analizar. Obligatorio.
  -o, --output   Ruta del archivo donde guardar el resumen. Opcional.
  -h, --help     Muestra esta ayuda.`);
};

const countLines = (text) => {
  if (text.length === 0) return 0;
  return text.split(/\r\n|\r|\n/).length;
};

const countWords = (text) => {
  const words = text.trim().match(/\S+/g);
  return words ? words.length : 0;
};

const args = argv.slice(2);

const options = {
  file: { type: "string", short: "f" },
  output: { type: "string", short: "o" },
  help: { type: "boolean", short: "h" },
};

let values;

try {
  ({ values } = parseArgs({ args, options, strict: true }));
} catch (error) {
  console.error(styleText("red", `Error en los parametros: ${error.message}`));
  showHelp();
  exit(1);
}

if (values.help || !values.file) {
  showHelp();
  exit(0);
}

try {
  const contents = readFileSync(values.file, { encoding: "utf8" });

  const lines = countLines(contents);
  const words = countWords(contents);
  const characters = contents.length;

  const summary = [
    `Archivo: ${values.file}`,
    `Lineas: ${lines}`,
    `Palabras: ${words}`,
    `Caracteres: ${characters}`,
  ].join("\n");

  console.log(styleText("cyan", "Analisis del fichero"));
  console.log(styleText("magenta", "Archivo:"), values.file);
  console.log(styleText("green", "Lineas:"), lines);
  console.log(styleText("green", "Palabras:"), words);
  console.log(styleText("green", "Caracteres:"), characters);

  if (values.output) {
    writeFileSync(values.output, `${summary}\n`, { encoding: "utf8" });
    console.log(styleText("blue", `Resumen guardado en ${values.output}`));
  }
} catch (error) {
  console.error(styleText("red", `Error: ${error.message}`));
  exit(1);
}
