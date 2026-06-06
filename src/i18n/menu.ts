import type { Locale } from "./config";

export type MenuItem = { name: string; desc: string; featured?: boolean };
export type MenuCategory = { id: string; title: string; items: MenuItem[] };

/**
 * Marketing menu — descriptions based on real, frequently-praised dishes.
 * Prices intentionally omitted; confirm current values at the venue.
 * Replace / extend with the official menu when available.
 */
const menu: Record<Locale, { intro: string; note: string; categories: MenuCategory[] }> = {
  pt: {
    intro:
      "Frutos do mar fresquinhos, pratos generosos para dividir e drinks que combinam com a hora dourada. Tudo com a vista do rio Vaza Barris.",
    note: "Cardápio ilustrativo. Pratos e valores podem variar — confirme no local.",
    categories: [
      {
        id: "entradas",
        title: "Para começar",
        items: [
          { name: "Camarão crocante", desc: "Empanado na crocância perfeita, molho especial levemente picante.", featured: true },
          { name: "Bolinho de peixe", desc: "Douradinhos por fora, macios por dentro, com molho da casa." },
          { name: "Isca de peixe", desc: "Tiras de peixe fresco fritas, acompanhadas de limão e tártaro." },
          { name: "Tábua de frios", desc: "Queijos, frios e acompanhamentos para abrir a tarde." },
        ],
      },
      {
        id: "principais",
        title: "Do mar e do rio",
        items: [
          { name: "Moqueca da Prainha", desc: "Peixe e frutos do mar no leite de coco e dendê, com arroz e pirão.", featured: true },
          { name: "Peixe grelhado", desc: "Filé de peixe fresco grelhado, arroz, legumes e farofa." },
          { name: "Camarão ao alho e óleo", desc: "Camarões salteados no alho, servidos borbulhando." },
          { name: "Filé ao molho", desc: "Filé macio em molho cremoso, farofa e legumes salteados." },
        ],
      },
      {
        id: "compartilhar",
        title: "Para compartilhar",
        items: [
          { name: "Porção de frutos do mar", desc: "Seleção da casa para a mesa toda dividir." },
          { name: "Batata rústica", desc: "Crocante por fora, com ervas e molho." },
          { name: "Prato kids", desc: "Opção para os pequenos com acompanhamentos." },
        ],
      },
      {
        id: "drinks",
        title: "Drinks & bebidas",
        items: [
          { name: "Caipirinhas", desc: "Clássica de limão e as frutas da estação.", featured: true },
          { name: "Drinks autorais", desc: "Criações da casa para brindar o pôr do sol." },
          { name: "Cerveja gelada", desc: "Sempre estupidamente gelada." },
          { name: "Sucos & naturais", desc: "Frutas frescas e opções sem álcool." },
        ],
      },
      {
        id: "sobremesas",
        title: "Sobremesas",
        items: [
          { name: "Queijada", desc: "Doce tradicional, cremoso na medida." },
          { name: "Sobremesa do dia", desc: "Pergunte ao garçom a criação da casa." },
        ],
      },
    ],
  },
  en: {
    intro:
      "Fresh seafood, generous plates to share and drinks made for the golden hour — all with a view of the Vaza Barris river.",
    note: "Illustrative menu. Dishes and prices may vary — please confirm at the venue.",
    categories: [
      {
        id: "entradas",
        title: "To start",
        items: [
          { name: "Crispy shrimp", desc: "Breaded to the perfect crunch with a special, lightly spicy sauce.", featured: true },
          { name: "Fish croquettes", desc: "Golden outside, soft inside, with house sauce." },
          { name: "Fish strips", desc: "Fried fresh fish strips with lemon and tartar." },
          { name: "Cheese & charcuterie board", desc: "Cheeses, cold cuts and sides to open the afternoon." },
        ],
      },
      {
        id: "principais",
        title: "From the sea & the river",
        items: [
          { name: "Prainha moqueca", desc: "Fish and seafood in coconut milk and dendê, with rice and pirão.", featured: true },
          { name: "Grilled fish", desc: "Fresh grilled fish filet, rice, vegetables and farofa." },
          { name: "Garlic shrimp", desc: "Shrimp sautéed in garlic, served bubbling." },
          { name: "Filet in sauce", desc: "Tender filet in a creamy sauce, farofa and sautéed vegetables." },
        ],
      },
      {
        id: "compartilhar",
        title: "To share",
        items: [
          { name: "Seafood platter", desc: "The house selection for the whole table." },
          { name: "Rustic fries", desc: "Crispy outside, with herbs and dip." },
          { name: "Kids plate", desc: "An option for the little ones with sides." },
        ],
      },
      {
        id: "drinks",
        title: "Drinks & beverages",
        items: [
          { name: "Caipirinhas", desc: "The classic lime and seasonal fruits.", featured: true },
          { name: "Signature cocktails", desc: "House creations to toast the sunset." },
          { name: "Ice-cold beer", desc: "Always ridiculously cold." },
          { name: "Juices & non-alcoholic", desc: "Fresh fruit and alcohol-free options." },
        ],
      },
      {
        id: "sobremesas",
        title: "Desserts",
        items: [
          { name: "Queijada", desc: "Traditional creamy custard tart." },
          { name: "Dessert of the day", desc: "Ask your server about the house creation." },
        ],
      },
    ],
  },
};

export function getMenu(lang: Locale) {
  return menu[lang] ?? menu.pt;
}
