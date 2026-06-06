import type { Locale } from "./config";

export type MenuItem = { name: string; desc: string; featured?: boolean };
export type MenuCategory = { id: string; title: string; items: MenuItem[] };

/**
 * Cardápio real do Prainha (nomes/categorias do cardápio oficial).
 * Preços OMITIDOS de propósito — confirmar valores atuais no local.
 * Nomes dos pratos mantidos em PT (autênticos) nos dois idiomas; descrições localizadas.
 */
type Built = { intro: string; note: string; categories: MenuCategory[] };

const ITEMS: Record<string, { name: string; featured?: boolean }[]> = {
  petiscos: [
    { name: "Catado de aratu", featured: true },
    { name: "Catado de caranguejo" },
    { name: "Bolinho de bacalhau" },
    { name: "Caldinho de camarão" },
    { name: "Pastel de camarão", featured: true },
    { name: "Mix de mini pastéis" },
    { name: "Vinagrete de polvo" },
    { name: "Batata frita" },
  ],
  entradas: [
    { name: "Camarão Paris", featured: true },
    { name: "Camarão no Kokonattsu", featured: true },
    { name: "Burrata especial" },
    { name: "Ostra fresca de Santa Catarina" },
    { name: "Delícia de pitu" },
    { name: "Isca de robalo" },
  ],
  domar: [
    { name: "Camarão ao molho do chef", featured: true },
    { name: "Risoto de pitu", featured: true },
    { name: "Peixe inteiro" },
    { name: "Camarão tigre" },
    { name: "Salmão grelhado" },
    { name: "Robalo na cama de tomate" },
    { name: "Fettuccine com frutos do mar" },
    { name: "Salada de polvo" },
  ],
  moquecas: [
    { name: "Moqueca de camarão", featured: true },
    { name: "Moqueca de robalo" },
    { name: "Moqueca de camarão e lagosta" },
    { name: "Moqueca de lagosta" },
    { name: "Moqueca de pitu" },
  ],
  parrilla: [
    { name: "Picanha Angus", featured: true },
    { name: "Lagosta na parrilla", featured: true },
    { name: "Bife ancho" },
    { name: "Maminha cara preta (1kg)" },
    { name: "Robalo na parrilla" },
    { name: "Carne do sol de filé" },
    { name: "Filé Matapoã com purê leve" },
    { name: "Hambúrguer Angus" },
  ],
  drinks: [
    { name: "Prainha Sunset", featured: true },
    { name: "Aperol Prainha", featured: true },
    { name: "Caipirinhas" },
    { name: "Prainha Mule" },
    { name: "Prainha Pineapple" },
    { name: "Moscow Mule" },
    { name: "Negroni" },
    { name: "Piña colada" },
  ],
  sobremesas: [
    { name: "Petit gateau", featured: true },
    { name: "Banana flambada com sorvete" },
    { name: "Torta italiana" },
    { name: "Suspiro de Aracaju" },
    { name: "Folhado de morango" },
    { name: "Mini pudim" },
  ],
};

// Descrições por idioma, por item (chave = nome).
const DESC: Record<Locale, Record<string, string>> = {
  pt: {
    "Catado de aratu": "Aratu do mangue catado na hora — o petisco mais sergipano da casa.",
    "Catado de caranguejo": "Carne de caranguejo soltinha, no capricho.",
    "Bolinho de bacalhau": "Crocante por fora, macio e cremoso por dentro.",
    "Caldinho de camarão": "Quentinho e encorpado, pra abrir o apetite.",
    "Pastel de camarão": "Massa fininha e crocante, recheio generoso.",
    "Mix de mini pastéis": "Uma seleção pra dividir na mesa.",
    "Vinagrete de polvo": "Fresco, cítrico e leve.",
    "Batata frita": "Porção crocante pra acompanhar.",
    "Camarão Paris": "Especialidade da casa, cremoso e marcante.",
    "Camarão no Kokonattsu": "Camarão servido no coco, doce e salgado na medida.",
    "Burrata especial": "Burrata cremosa com toques da estação.",
    "Ostra fresca de Santa Catarina": "Direto da maré, fresquíssima.",
    "Delícia de pitu": "Pitu graúdo preparado com esmero.",
    "Isca de robalo": "Iscas douradas de robalo fresco.",
    "Camarão ao molho do chef": "Camarões no molho assinatura do chef.",
    "Risoto de pitu": "Risoto cremoso com pitu — pedida de quem entende.",
    "Peixe inteiro": "Peixe fresco grelhado, perfeito pra dividir.",
    "Camarão tigre": "Camarões tigre grelhados, suculentos.",
    "Salmão grelhado": "Salmão no ponto, com acompanhamento.",
    "Robalo na cama de tomate": "Robalo sobre tomates confitados.",
    "Fettuccine com frutos do mar": "Massa fresca com o melhor do mar.",
    "Salada de polvo": "Polvo macio, refrescante e leve.",
    "Moqueca de camarão": "No leite de coco e dendê, servida borbulhando (1 ou 2 pessoas).",
    "Moqueca de robalo": "Robalo na moqueca tradicional (1 ou 2 pessoas).",
    "Moqueca de camarão e lagosta": "O encontro perfeito do mar (1 ou 2 pessoas).",
    "Moqueca de lagosta": "Lagosta na moqueca, pra celebrar (1 ou 2 pessoas).",
    "Moqueca de pitu": "Pitu graúdo na moqueca da casa (1 ou 2 pessoas).",
    "Picanha Angus": "Picanha Angus na brasa, no ponto que você pedir.",
    "Lagosta na parrilla": "Lagosta grelhada na parrilla — pura indulgência.",
    "Bife ancho": "Corte suculento e marcante.",
    "Maminha cara preta (1kg)": "Maminha premium pra mesa toda.",
    "Robalo na parrilla": "Robalo inteiro grelhado na brasa.",
    "Carne do sol de filé": "Carne do sol de filé com os acompanhamentos da casa.",
    "Filé Matapoã com purê leve": "Filé macio com purê aveludado.",
    "Hambúrguer Angus": "Hambúrguer artesanal de Angus.",
    "Prainha Sunset": "Nosso drink assinatura — feito pra brindar o pôr do sol.",
    "Aperol Prainha": "Releitura da casa, cítrica e refrescante.",
    Caipirinhas: "Clássica de limão e as frutas da estação.",
    "Prainha Mule": "Versão da casa do mule, gelada e picantinha.",
    "Prainha Pineapple": "Tropical, com abacaxi.",
    "Moscow Mule": "Vodka, gengibre e limão na caneca gelada.",
    Negroni: "Amargo equilibrado, clássico atemporal.",
    "Piña colada": "Cremoso, com coco e abacaxi.",
    "Petit gateau": "Bolo quente com centro derretido e sorvete.",
    "Banana flambada com sorvete": "Banana flambada na hora com sorvete de creme.",
    "Torta italiana": "Camadas cremosas e geladas.",
    "Suspiro de Aracaju": "Doce típico, leve e açucarado.",
    "Folhado de morango": "Massa folhada com morangos.",
    "Mini pudim": "Pudim cremoso na medida certa.",
  },
  en: {
    "Catado de aratu": "Fresh mangrove aratu crab, hand-picked — the most Sergipe bite on the menu.",
    "Catado de caranguejo": "Tender hand-picked crab meat.",
    "Bolinho de bacalhau": "Crispy outside, soft and creamy inside cod fritters.",
    "Caldinho de camarão": "A warm, rich shrimp broth to start.",
    "Pastel de camarão": "Thin, crispy pastry with a generous shrimp filling.",
    "Mix de mini pastéis": "A selection of mini pastéis to share.",
    "Vinagrete de polvo": "Fresh, citrusy octopus vinaigrette.",
    "Batata frita": "A crispy portion of fries.",
    "Camarão Paris": "House specialty — creamy and bold.",
    "Camarão no Kokonattsu": "Shrimp served in coconut, sweet and savory.",
    "Burrata especial": "Creamy burrata with seasonal touches.",
    "Ostra fresca de Santa Catarina": "Straight from the tide, ultra fresh.",
    "Delícia de pitu": "Large river prawn, lovingly prepared.",
    "Isca de robalo": "Golden strips of fresh sea bass.",
    "Camarão ao molho do chef": "Shrimp in the chef's signature sauce.",
    "Risoto de pitu": "Creamy risotto with river prawn — for connoisseurs.",
    "Peixe inteiro": "Fresh grilled whole fish, perfect to share.",
    "Camarão tigre": "Juicy grilled tiger shrimp.",
    "Salmão grelhado": "Grilled salmon cooked to the point, with sides.",
    "Robalo na cama de tomate": "Sea bass over confit tomatoes.",
    "Fettuccine com frutos do mar": "Fresh pasta with the best of the sea.",
    "Salada de polvo": "Tender octopus, fresh and light.",
    "Moqueca de camarão": "In coconut milk and dendê, served bubbling (serves 1 or 2).",
    "Moqueca de robalo": "Sea bass in the traditional moqueca (serves 1 or 2).",
    "Moqueca de camarão e lagosta": "The perfect surf-and-surf (serves 1 or 2).",
    "Moqueca de lagosta": "Lobster moqueca, for celebrating (serves 1 or 2).",
    "Moqueca de pitu": "Large river prawn in the house moqueca (serves 1 or 2).",
    "Picanha Angus": "Angus picanha over the coals, cooked your way.",
    "Lagosta na parrilla": "Grilled lobster on the parrilla — pure indulgence.",
    "Bife ancho": "A juicy, bold cut.",
    "Maminha cara preta (1kg)": "Premium tri-tip for the whole table.",
    "Robalo na parrilla": "Whole sea bass grilled over the coals.",
    "Carne do sol de filé": "Sun-dried filet beef with house sides.",
    "Filé Matapoã com purê leve": "Tender filet with velvety mash.",
    "Hambúrguer Angus": "Handcrafted Angus burger.",
    "Prainha Sunset": "Our signature drink — made to toast the sunset.",
    "Aperol Prainha": "The house take, citrusy and refreshing.",
    Caipirinhas: "The classic lime and seasonal fruits.",
    "Prainha Mule": "House version of the mule, ice-cold and gingery.",
    "Prainha Pineapple": "Tropical, with pineapple.",
    "Moscow Mule": "Vodka, ginger and lime in a frosty mug.",
    Negroni: "Balanced bitter, a timeless classic.",
    "Piña colada": "Creamy, with coconut and pineapple.",
    "Petit gateau": "Warm cake with a molten center and ice cream.",
    "Banana flambada com sorvete": "Banana flambéed to order with vanilla ice cream.",
    "Torta italiana": "Creamy, chilled layers.",
    "Suspiro de Aracaju": "A light, sweet local classic.",
    "Folhado de morango": "Puff pastry with strawberries.",
    "Mini pudim": "Creamy flan, just the right size.",
  },
};

const CAT_TITLES: Record<Locale, Record<string, string>> = {
  pt: {
    petiscos: "Petiscos",
    entradas: "Entradas",
    domar: "Do mar",
    moquecas: "Moquecas",
    parrilla: "Carnes & Parrilla",
    drinks: "Drinks autorais",
    sobremesas: "Sobremesas",
  },
  en: {
    petiscos: "Starters & bites",
    entradas: "To begin",
    domar: "From the sea",
    moquecas: "Moquecas",
    parrilla: "Meats & grill",
    drinks: "Signature drinks",
    sobremesas: "Desserts",
  },
};

const COPY: Record<Locale, { intro: string; note: string }> = {
  pt: {
    intro:
      "Frutos do mar fresquinhos, moquecas, carnes na parrilla e drinks autorais — tudo com a vista do rio Vaza Barris.",
    note: "Esta é uma seleção do nosso cardápio. Veja todos os pratos e os preços atualizados no nosso cardápio online.",
  },
  en: {
    intro:
      "Fresh seafood, moquecas, grilled meats and signature drinks — all with a view of the Vaza Barris river.",
    note: "This is a selection from our menu. See all dishes and up-to-date prices on our online menu.",
  },
};

function build(lang: Locale): Built {
  const order = ["petiscos", "entradas", "domar", "moquecas", "parrilla", "drinks", "sobremesas"] as const;
  const categories: MenuCategory[] = order.map((id) => ({
    id,
    title: CAT_TITLES[lang][id],
    items: ITEMS[id].map((it) => ({
      name: it.name,
      featured: it.featured,
      desc: DESC[lang][it.name] ?? "",
    })),
  }));
  return { ...COPY[lang], categories };
}

const menus: Record<Locale, Built> = { pt: build("pt"), en: build("en") };

export function getMenu(lang: Locale) {
  return menus[lang] ?? menus.pt;
}
