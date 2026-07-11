// Catálogo de productos de Princy Store
// Imágenes de stock (Pexels) — decoración y arreglos para ocasiones especiales

export const CATEGORIES = [
  { slug: "todos", name: "Todos", emoji: "✨" },
  { slug: "peluches", name: "Peluches", emoji: "🧸" },
  { slug: "dulces", name: "Dulces", emoji: "🍬" },
  { slug: "juguetes", name: "Juguetes", emoji: "🧩" },
  { slug: "tazas", name: "Tazas", emoji: "☕" },
  { slug: "alfombras", name: "Alfombras", emoji: "🪄" },
  { slug: "lamparas", name: "Lámparas", emoji: "💡" },
  { slug: "relojes", name: "Relojes", emoji: "⏰" },
  { slug: "pinatas", name: "Piñatas", emoji: "🎉" },
];

export const PRODUCTS = [
  {
    id: 1,
    name: "Peluche Osito Corazón",
    category: "peluches",
    price: 200,
    popular: true,
    disney: "Estilo Winnie Pooh",
    image:
      "https://images.pexels.com/photos/35579568/pexels-photo-35579568.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Suave osito de peluche con detalles de corazón, ideal para regalar amor.",
  },
  {
    id: 2,
    name: "Osito con Chocolates",
    category: "peluches",
    price: 349,
    popular: true,
    disney: "Colección Amor",
    image:
      "https://images.pexels.com/photos/35579570/pexels-photo-35579570.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Tierno peluche rodeado de chocolatines en forma de corazón.",
  },
  {
    id: 3,
    name: "Peluche Nube Blanca",
    category: "peluches",
    price: 259,
    popular: false,
    disney: "Estilo Frozen",
    image:
      "https://images.pexels.com/photos/8125846/pexels-photo-8125846.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Peluche blanco decorado con corona festiva, súper esponjoso.",
  },
  {
    id: 4,
    name: "Caja de Chocolates Deluxe",
    category: "dulces",
    price: 189,
    popular: true,
    disney: "Edición Princesas",
    image:
      "https://images.pexels.com/photos/37857736/pexels-photo-37857736.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Surtido de chocolates finos en presentación de regalo.",
  },
  {
    id: 5,
    name: "Canasta de Dulces",
    category: "dulces",
    price: 259,
    popular: false,
    disney: "Fiesta Mágica",
    image:
      "https://images.pexels.com/photos/38083041/pexels-photo-38083041.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Canasta llena de chocolates y golosinas para toda ocasión.",
  },
  {
    id: 6,
    name: "Set de Juguetes Coloridos",
    category: "juguetes",
    price: 219,
    popular: true,
    disney: "Toy Story",
    image:
      "https://images.pexels.com/photos/12442773/pexels-photo-12442773.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Divertidos juguetes de colores para los más pequeños.",
  },
  {
    id: 7,
    name: "Taza Rosa con Flores",
    category: "tazas",
    price: 149,
    popular: true,
    disney: "Marie Aristogatos",
    image:
      "https://images.pexels.com/photos/24743539/pexels-photo-24743539.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Taza rosa de cerámica, perfecta para un desayuno especial.",
  },
  {
    id: 8,
    name: "Taza Café Latte",
    category: "tazas",
    price: 139,
    popular: false,
    disney: "Colección Daisy",
    image:
      "https://images.pexels.com/photos/24743540/pexels-photo-24743540.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Taza rosa con acabado cozy, ideal para regalar con dulces.",
  },
  {
    id: 9,
    name: "Alfombra Decorativa Suave",
    category: "alfombras",
    price: 499,
    popular: false,
    disney: "Home Disney",
    image:
      "https://images.pexels.com/photos/22696775/pexels-photo-22696775.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Alfombra elegante en tonos claros para embellecer tu hogar.",
  },
  {
    id: 10,
    name: "Lámpara de Círculos",
    category: "lamparas",
    price: 399,
    popular: true,
    disney: "Noche Estrellada",
    image:
      "https://images.pexels.com/photos/15352967/pexels-photo-15352967.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Lámpara minimalista que crea un ambiente cálido y mágico.",
  },
  {
    id: 11,
    name: "Lámpara Ambiental Cozy",
    category: "lamparas",
    price: 429,
    popular: false,
    disney: "Cuarto Princesa",
    image:
      "https://images.pexels.com/photos/21345931/pexels-photo-21345931.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Iluminación suave para decorar cuartos con estilo Disney.",
  },
  {
    id: 12,
    name: "Reloj Despertador Rosa",
    category: "relojes",
    price: 179,
    popular: true,
    disney: "Buenos Días Marie",
    image:
      "https://images.pexels.com/photos/29765808/pexels-photo-29765808.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Reloj despertador vintage rosa, adorable y funcional.",
  },
  {
    id: 13,
    name: "Reloj Good Morning",
    category: "relojes",
    price: 169,
    popular: false,
    disney: "Colección Vintage",
    image:
      "https://images.pexels.com/photos/14682727/pexels-photo-14682727.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Reloj clásico para decorar tu buró con toque retro.",
  },
  {
    id: 14,
    name: "Piñata de Fiesta",
    category: "pinatas",
    price: 289,
    popular: true,
    disney: "Cumpleaños Mágico",
    image:
      "https://images.pexels.com/photos/14211426/pexels-photo-14211426.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Piñata colorida para celebrar cumpleaños inolvidables.",
  },
  {
    id: 15,
    name: "Piñata Temática Colorida",
    category: "pinatas",
    price: 319,
    popular: false,
    disney: "Party Disney",
    image:
      "https://images.pexels.com/photos/37159684/pexels-photo-37159684.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Piñata festiva ideal para fiestas infantiles temáticas.",
  },
  {
    id: 16,
    name: "Arreglo Rosas & Regalo",
    category: "dulces",
    price: 549,
    popular: true,
    disney: "Edición Especial",
    image:
      "https://images.pexels.com/photos/30399680/pexels-photo-30399680.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Arreglo de rosas con caja de regalo y moño dorado.",
  },
];

// Imágenes destacadas para el carrusel principal
export const HERO_SLIDES = [
  {
    image:
      "https://images.pexels.com/photos/38132275/pexels-photo-38132275.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    title: "Arreglos que enamoran",
    subtitle: "Detalles mágicos para cada ocasión especial",
  },
  {
    image:
      "https://images.pexels.com/photos/30399680/pexels-photo-30399680.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    title: "Rosas & Regalos Deluxe",
    subtitle: "Sorprende con nuestros arreglos más populares",
  },
  {
    image:
      "https://images.pexels.com/photos/18057437/pexels-photo-18057437.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    title: "Bouquets de temporada",
    subtitle: "El toque perfecto con la magia de Disney",
  },
  {
    image:
      "https://images.pexels.com/photos/35579570/pexels-photo-35579570.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    title: "Peluches con dulces",
    subtitle: "Combos tiernos listos para regalar",
  },
];

export function getProducts() {
  return PRODUCTS;
}
