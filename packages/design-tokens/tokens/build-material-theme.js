import { promises as fs } from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const materialThemePath = path.join(__dirname, "material-theme.json")
const baseTokensPath = path.join(__dirname, "tokens.json")

const toKebabCase = (value) =>
  value
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase()

const readJson = async (filePath) =>
  JSON.parse(await fs.readFile(filePath, "utf8"))

const buildTheme = (baseTokens, scheme) => {
  const theme = structuredClone(baseTokens)

  theme.alias.color = { ...theme.alias.color }
  theme.alias.m3 = Object.fromEntries(
    Object.entries(scheme).map(([name, value]) => [
      toKebabCase(name),
      { $type: "color", $value: value },
    ]),
  )

  theme.alias.shape = {
    "extra-small": { $type: "dimension", $value: "4px" },
    small: { $type: "dimension", $value: "8px" },
    medium: { $type: "dimension", $value: "12px" },
    large: { $type: "dimension", $value: "16px" },
    "extra-large": { $type: "dimension", $value: "28px" },
    full: {
      $type: "dimension",
      $value: "9999px",
      disablePxToRem: true,
    },
  }

  theme.alias.typography = {
    "label-large": {
      "font-size": { $type: "dimension", $value: "14px" },
      "line-height": { $type: "dimension", $value: "20px" },
      "font-weight": { $type: "number", $value: 500 },
    },
    "body-medium": {
      "font-size": { $type: "dimension", $value: "14px" },
      "line-height": { $type: "dimension", $value: "20px" },
      "font-weight": { $type: "number", $value: 400 },
    },
    "headline-medium": {
      "font-size": { $type: "dimension", $value: "28px" },
      "line-height": { $type: "dimension", $value: "36px" },
      "font-weight": { $type: "number", $value: 400 },
    },
  }

  theme.alias.color.primary = {
    $type: "color",
    $value: scheme.primary,
  }
  theme.alias.color["text-on-primary"] = {
    $type: "color",
    $value: scheme.onPrimary,
  }
  theme.alias.color["primary-hover"] = {
    $type: "color",
    $value: scheme.primaryContainer,
  }
  theme.alias.color["text-on-primary-hover"] = {
    $type: "color",
    $value: scheme.onPrimaryContainer,
  }
  theme.alias.color["body-background"] = {
    $type: "color",
    $value: scheme.background,
  }
  theme.alias.color["body-text"] = {
    $type: "color",
    $value: scheme.onBackground,
  }

  return theme
}

const materialTheme = await readJson(materialThemePath)
const baseTokens = await readJson(baseTokensPath)

for (const themeName of ["light", "dark"]) {
  const scheme = materialTheme.schemes[themeName]
  const outputPath = path.join(__dirname, `gen-material.${themeName}.json5`)
  const theme = buildTheme(baseTokens, scheme)

  await fs.writeFile(outputPath, `${JSON.stringify(theme, null, 2)}\n`)
  console.log(`Generated ${outputPath}`)
}
