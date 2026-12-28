import localFont from "next/font/local";

// Fuentes alojadas en el repositorio (src/fonts, licencia SIL OFL): la compilación no
// depende de Google Fonts. Son los archivos variables del subconjunto latino que servía
// Google; next/font exige valores literales, por eso el rango Unicode se repite.
// Las fuentes provisionales ("… Fallback") están en globals.css: las medidas que calcula
// next/font/local son otras y provocarían saltos al cargar. Sus nombres no pueden llevar
// números sueltos: next/font los escribe sin comillas y la variable dejaría de ser válida.

// Fraunces → titulares (variable --font-heading). Serif óptica, cálida y
// confiable: da una identidad editorial distinta a la familia.
// Fuente variable de 100 a 900 con solo el eje óptico (opsz): el navegador lo
// aplica solo a los titulares. SOFT no se usa en el CSS y duplicaba el peso del
// archivo (118 → 66 KB).
export const fraunces = localFont({
  src: "../fonts/fraunces-latin-variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-fraunces",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Fraunces Fallback"],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

// Plus Jakarta Sans → cuerpo (variable --font-sans). Humanista moderna,
// muy legible y amable para una clínica. Pesos de 300 a 800.
export const jakarta = localFont({
  src: "../fonts/plus-jakarta-sans-latin-variable.woff2",
  weight: "300 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Plus Jakarta Sans Fallback"],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

// Clase combinada para aplicar en <html>
export const fontVariables = `${fraunces.variable} ${jakarta.variable}`;
