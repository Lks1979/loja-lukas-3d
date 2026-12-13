export type ProductCategory =
  | 'Natal'
  | 'Religiosos'
  | 'Personagens'
  | 'Acessórios'
  | 'Decoração';

export interface Product {
  readonly id: number;
  readonly name: string;
  readonly category: ProductCategory;
  readonly description: string;
  readonly image: string;
  readonly price: number | null;
  readonly featured?: boolean;
}

export const PRODUCTS = [
  {
    id: 1,
    name: 'Presépio na árvore com vela LED',
    category: 'Natal',
    description: 'Cena natalina em árvore decorativa, acompanhada de espaço para vela LED.',
    image: 'produtos/produto-01.webp',
    price: 40,
    featured: true,
  },
  {
    id: 2,
    name: 'Presépio com vela LED',
    category: 'Natal',
    description: 'Conjunto decorativo de presépio com base e vela LED.',
    image: 'produtos/produto-02.webp',
    price: 30,
  },
  {
    id: 3,
    name: 'Sagrada Família com luminária espiral',
    category: 'Religiosos',
    description: 'Composição decorativa com Sagrada Família e luminária em espiral.',
    image: 'produtos/produto-03.webp',
    price: 35,
    featured: true,
  },
  {
    id: 4,
    name: 'Presépio com árvore de Natal',
    category: 'Natal',
    description: 'Presépio, árvore verde e vela LED sobre base vermelha.',
    image: 'produtos/produto-04.webp',
    price: 40,
    featured: true,
  },
  {
    id: 5,
    name: 'Mini presépio com vela LED',
    category: 'Natal',
    description: 'Presépio compacto com vela LED e base vermelha.',
    image: 'produtos/produto-05.png',
    price: 30,
  },
  {
    id: 6,
    name: 'Personagem verde decorativo',
    category: 'Personagens',
    description: 'Figura decorativa verde com braços cruzados.',
    image: 'produtos/produto-06.jpg',
    price: 25,
  },
  {
    id: 7,
    name: 'Anjo Miguel com vela LED',
    category: 'Religiosos',
    description: 'Estátua de anjo sobre base decorativa com vela LED.',
    image: 'produtos/produto-07.png',
    price: 45,
    featured: true,
  },
  {
    id: 8,
    name: 'Altar Azul de São Francisco',
    category: 'Religiosos',
    description: 'Imagem de São Francisco de Assis com animais e vela LED em bandeja azul.',
    image: 'produtos/Altar Azul de São Francisco.png',
    price: 30,
  },
  {
    id: 9,
    name: 'Devocional São Bento com Vela LED',
    category: 'Religiosos',
    description: 'Imagem de São Bento com vela LED em bandeja decorativa com oração.',
    image: 'produtos/Devocional São Bento com Vela LED.png',
    price: 30,
  },
  {
    id: 10,
    name: 'Nossa Senhora do Rosário na Bandeja Vermelha',
    category: 'Religiosos',
    description: 'Imagem de Nossa Senhora do Rosário com vela LED em bandeja vermelha.',
    image: 'produtos/Nossa Senhora do Rosário na Bandeja Vermelha.png',
    price: 30,
  },
  {
    id: 11,
    name: 'Oratório Azul de São Bento',
    category: 'Religiosos',
    description: 'Oratório decorativo azul e branco com a medalha de São Bento.',
    image: 'produtos/Oratório Azul de São Bento.png',
    price: 30,
  },
  {
    id: 12,
    name: 'Porta-vela espiral com vela de led',
    category: 'Decoração',
    description: 'Porta-vela decorativo em espiral com vela de led.',
    image: 'produtos/Porta-vela espiral com luz acolhedora.png',
    price: 15,
  },
  {
    id: 13,
    name: 'Homem-Aranha',
    category: 'Personagens',
    description: 'Figura do Homem-Aranha impressa em 3D.',
    image: 'produtos/image_a6775e57.jpg',
    price: 50,
  },
  {
    id: 14,
    name: 'Batman',
    category: 'Personagens',
    description: 'Figura do Batman impressa em 3D.',
    image: 'produtos/image_f84aa4a6.jpg',
    price: 45,
  },
  {
    id: 15,
    name: 'Devocional com Medalha de São Bento',
    category: 'Religiosos',
    description: 'Bandeja decorativa com medalhão de São Bento e vela LED.',
    image: 'produtos/Bandeja Devocional com Medalhão e Vela.png',
    price: 35,
  },
  {
    id: 16,
    name: 'Chaveiro Anjo azul com argola dourada',
    category: 'Religiosos',
    description: 'Anjo decorativo azul com argola dourada para pendurar.',
    image: 'produtos/Anjo azul com argola dourada.png',
    price: 10,
  },
  {
    id: 18,
    name: 'Chaveiro Cruz Branca com JESUS',
    category: 'Acessórios',
    description: 'Chaveiro de cruz branca com a inscrição JESUS.',
    image: 'produtos/Chaveiro Cruz Branca com JESUS.png',
    price: 10,
  },
  {
    id: 19,
    name: 'Chaveiro de Cruz “Foi por Você!”',
    category: 'Acessórios',
    description: 'Chaveiro de cruz com a mensagem “Foi por Você!”.',
    image: 'produtos/Chaveiros de Cruz Foi por Você.png',
    price: 5,
  },
  {
    id: 20,
    name: 'Medalha de São Bento em Caixa de presente',
    category: 'Religiosos',
    description: 'Medalha de São Bento apresentada em uma caixa de madeira.',
    image: 'produtos/Medalha de São Bento em Caixa de Madeira.png',
    price: 20,
  },
  {
    id: 21,
    name: 'Presépio Elegante com Velas Douradas',
    category: 'Natal',
    description: 'Presépio da Sagrada Família em bandeja com duas velas LED douradas.',
    image: 'produtos/Presépio Elegante com Velas Douradas.png',
    price: 55,
  },
  {
    id: 22,
    name: 'Presépio Natalino com Árvore Dourada',
    category: 'Natal',
    description: 'Presépio da Sagrada Família com árvore de Natal dourada e vela LED.',
    image: 'produtos/Presépio Natalino com Árvore Dourada.png',
    price: 40,
  },
  {
    id: 23,
    name: 'Porta-vela LED da Sagrada Família',
    category: 'Religiosos',
    description: 'Porta-vela decorativo da Sagrada Família com vela LED.',
    image: 'produtos/Porta-vela led da Sagrada Família.png',
    price: 15,
  },
  {
    id: 24,
    name: 'Presépio Iluminado Ore e Confie',
    category: 'Natal',
    description: 'Presépio iluminado com vela LED e mensagem “Ore e Confie”.',
    image: 'produtos/Presépio Iluminado Ore e Confie.png',
    price: 65,
  },
  {
    id: 25,
    name: 'Anjo com base personalizada',
    category: 'Religiosos',
    description: 'Anjo decorativo sobre base personalizada com vela iluminada.',
    image: 'produtos/Anjo Gael com Vela Iluminada.png',
    price: 30,
  },
  {
    id: 26,
    name: 'Anjo Rafael com vela iluminada',
    category: 'Religiosos',
    description: 'Anjo decorativo com base personalizada com o nome Rafael e vela iluminada.',
    image: 'produtos/Anjo Rafael.png',
    price: 45,
  },
  {
    id: 28,
    name: 'Estátua de Maria com Vela e Oração',
    category: 'Religiosos',
    description: 'Imagem de Maria em bandeja decorativa com vela LED e oração.',
    image: 'produtos/Estátua de Maria com Vela e Oração 40.00.png',
    price: 40,
  },
  {
    id: 29,
    name: 'Presépio Iluminado com Vela LED',
    category: 'Natal',
    description: 'Presépio decorativo com vela LED e acabamento em formato de terço.',
    image: 'produtos/Presépio Iluminado com Vela LED 35.00.png',
    price: 35,
  },
  {
    id: 30,
    name: 'Presépio com Vela e “Ore e Confie”',
    category: 'Natal',
    description: 'Presépio da Sagrada Família com vela LED e mensagem “Ore e Confie”.',
    image: 'produtos/Presépio com Vela e “Ore e Confie”30.00.png',
    price: 30,
  },
  {
    id: 31,
    name: 'Presépio de Coração em Areia',
    category: 'Natal',
    description: 'Presépio da Sagrada Família em peça decorativa de coração com vela LED.',
    image: 'produtos/Presépio de Coração em Areia 35.00.png',
    price: 35,
  },
] as const satisfies readonly Product[];

const PRODUCT_PRICE_FORMATTER = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function formatProductPrice(product: Product): string {
  if (product.price === null) {
    return 'Valor: R$ ______';
  }

  return `Valor: ${PRODUCT_PRICE_FORMATTER.format(product.price)}`;
}
