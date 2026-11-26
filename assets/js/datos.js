/* Los datos (croquetas, bases, salsas, toppings, precios, alérgenos) vienen de PHP:
   edita data/carta.php y config.php. Aquí solo se define el ORDEN y las reglas de cada paso.
   tipo: "base" cubre el plato · "suelto" piezas grandes · "salsa" (con modos) · "topping" esparcido · "extras" repite otros pasos
   min / max: unidades mínimas y máximas · repetir: se puede elegir la misma opción varias veces */
const MODOS = { encima: "Por encima", aparte: "En cacharro" };

const PASOS = [
  { id: "base", tipo: "base", titulo: "Elige tu base", ayuda: "Una opción. Cubre el plato.",
    min: 1, max: 1, repetir: false, opciones: CARTA.bases },
  { id: "croquetas", tipo: "suelto", titulo: "Elige tus croquetas", ayuda: "Entre 4 y 6 unidades. Toca para añadir.",
    min: 4, max: 6, repetir: true, opciones: CARTA.croquetas.filter((c) => c.disponible) },
  { id: "salsas", tipo: "salsa", modos: ["encima", "aparte"], titulo: "Elige tu salsa", ayuda: "Hasta 2. Elige si va por encima o en cacharro.",
    min: 0, max: 2, repetir: false, opciones: CARTA.salsas },
  { id: "toppings", tipo: "topping", titulo: "Añade toppings", ayuda: "Hasta 2. Se esparcen por encima.",
    min: 0, max: 2, repetir: false, opciones: CARTA.toppings },
  { id: "extras", tipo: "extras", desde: ["croquetas", "salsas", "toppings"], titulo: "¿Algo más?", ayuda: "Hasta 6 extras: más croquetas, salsas o toppings.",
    min: 0, max: 6, repetir: true, opciones: [] },
];
