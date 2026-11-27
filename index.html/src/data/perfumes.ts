import { EXTRA_ARABE_PERFUMES } from './arabePerfumes';
import { EXTRA_ARABE_PERFUMES_2 } from './extraArabePerfumes';
import { EXTRA_BESTSELLERS_PERFUMES } from './bestsellersPerfumes';
import { EXTRA_HOMBRE_PERFUMES } from './hombrePerfumes';
import { EXTRA_HOMBRE_PERFUMES_2 } from './extraHombrePerfumes';
import { EXTRA_MUJER_PERFUMES } from './mujerPerfumes';
import { EXTRA_NICHE_PERFUMES } from './nichePerfumes';
import { EXTRA_FALABELLA_PERFUMES } from './falabellaPerfumes';

export type PerfumeCategory = 'Hombre' | 'Mujer' | 'Árabes' | 'Nicho';

export interface Perfume {
  id: string;
  name: string;
  brand: string;
  category: PerfumeCategory;
  family: string;
  price: number;
  originalPrice?: number;
  firstUnitPrice?: number;
  volume: string;
  concentration: string;
  longevity: string;
  image: string;
  description: string;
  notes: {
    top: string;
    heart: string;
    base: string;
  };
  bestseller?: boolean;
}

export const STORE_CONFIG = {
  brandName: 'Maison Élixir',
  whatsappDisplay: '317 175 7424',
  whatsappRaw: '3171757424',
  whatsappIntl: '573171757424',
  nequiDisplay: '3134290507',
  nequiRaw: '3134290507',
  bancolombiaDisplay: '29100003747',
  bancolombiaRaw: '29100003747',
  couponCode: 'ELIXIR10',
  couponDiscountRate: 0.1,
};

export const HERO_IMAGE = '/src/assets/images/hero_amber_perfume_1795617594544.jpg';
export const SOCIAL_PROOF_THUMB = '/src/assets/images/bottle_golden_vetiver_1795617596449.jpg';

export const PERFUMES: Perfume[] = [
  {
    id: 'sauvage-dior',
    name: 'Sauvage Dior',
    brand: 'Christian Dior · Calidad 1.1',
    category: 'Hombre',
    family: 'Aromático Fougère',
    price: 125000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 10-12 hrs',
    image: '/src/assets/images/ing_sauvage_dior_1795622051989.jpg',
    description:
      'Frescura salvaje y magnética. Bergamota vibrante de Calabria sobre pimienta de Sichuan y un fondo intenso de ambroxan.',
    notes: {
      top: 'Bergamota de Calabria, Pimienta',
      heart: 'Pimienta de Sichuan, Lavanda, Vetiver',
      base: 'Ambroxan, Cedro, Ládano',
    },
    bestseller: true,
  },
  {
    id: 'baccarat-rouge-540',
    name: 'Baccarat Rouge 540',
    brand: 'Maison Francis Kurkdjian · Calidad 1.1',
    category: 'Nicho',
    family: 'Ámbar Floral Amaderado',
    price: 145000,
    volume: '70 ml',
    concentration: 'Eau de Parfum 1.1',
    longevity: 'Duración: 12-14 hrs',
    image: '/src/assets/images/ing_baccarat_rouge_540_1795701341062.jpg',
    description:
      'Estela luminosa e inconfundible donde el azafrán dorado y el jazmín egipcio se funden con ámbar gris y madera de cedro.',
    notes: {
      top: 'Azafrán, Jazmín de Egipto',
      heart: 'Ámbar gris, Madera de ámbar',
      base: 'Resina de abeto, Cedro',
    },
    bestseller: true,
  },
  {
    id: 'yara-lattafa',
    name: 'Yara Lattafa',
    brand: 'Lattafa Perfumes · Calidad 1.1',
    category: 'Árabes',
    family: 'Ámbar Vainilla Gourmand',
    price: 115000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 10-12 hrs',
    image: '/src/assets/images/ing_yara_lattafa_1795622325979.jpg',
    description:
      'Dulzura cremosa y sofisticada. Heliotropo y orquídea aterciopelada envueltos en frutas tropicales, vainilla y almizcle suave.',
    notes: {
      top: 'Orquídea, Heliotropo, Mandarina',
      heart: 'Acorde gourmand, Frutas tropicales',
      base: 'Vainilla, Almizcle, Sándalo',
    },
    bestseller: true,
  },
  {
    id: 'bleu-de-chanel',
    name: 'Bleu de Chanel',
    brand: 'Chanel · Calidad 1.1',
    category: 'Hombre',
    family: 'Amaderado Aromático',
    price: 129000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 10-12 hrs',
    image: '/src/assets/images/ing_bleu_chanel_1795622053030.jpg',
    description:
      'Elegancia atemporal para cualquier ocasión. Cítricos nítidos combinados con jengibre, incienso cálido y sándalo noble.',
    notes: {
      top: 'Pomelo, Limón, Menta, Pimienta rosa',
      heart: 'Jengibre, Nuez moscada, Jazmín',
      base: 'Incienso, Vetiver, Cedro, Sándalo',
    },
    bestseller: true,
  },
  {
    id: 'good-girl-ch',
    name: 'Good Girl Carolina Herrera',
    brand: 'Carolina Herrera · Calidad 1.1',
    category: 'Mujer',
    family: 'Ámbar Floral',
    price: 125000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 10-12 hrs',
    image: '/src/assets/images/ing_good_girl_ch_1795622324900.jpg',
    description:
      'Contraste sensual entre la luminosidad del nardo y el jazmín sambac con la intensidad adictiva del cacao tostado y haba tonka.',
    notes: {
      top: 'Almendra, Café, Bergamota',
      heart: 'Nardo, Jazmín sambac, Flor de azahar',
      base: 'Haba tonka, Cacao, Vainilla, Praliné',
    },
    bestseller: true,
  },
  {
    id: 'creed-aventus',
    name: 'Creed Aventus',
    brand: 'Creed · Calidad 1.1',
    category: 'Nicho',
    family: 'Chipre Frutal Ahumado',
    price: 139000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 11-13 hrs',
    image: '/src/assets/images/ing_creed_aventus_1795622059984.jpg',
    description:
      'Símbolo de distinción y éxito. Piña dorada y grosella negra en apertura brillante sobre abedul ahumado y musgo de roble.',
    notes: {
      top: 'Piña, Bergamota, Grosella negra, Manzana',
      heart: 'Abedul, Pachulí, Jazmín de Marruecos',
      base: 'Almizcle, Musgo de roble, Ámbar gris',
    },
  },
  {
    id: 'khamrah-lattafa',
    name: 'Khamrah Lattafa',
    brand: 'Lattafa Perfumes · Calidad 1.1',
    category: 'Árabes',
    family: 'Especiado Dulce Ámbar',
    price: 120000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 12-14 hrs',
    image: '/src/assets/images/ing_khamrah_lattafa_1795622733692.jpg',
    description:
      'Aroma oriental opulento y envolvente. Canela cálida y nuez moscada fundidas con dátiles, praliné, vainilla y mirra.',
    notes: {
      top: 'Canela, Nuez moscada, Bergamota',
      heart: 'Dátiles, Praliné, Nardo',
      base: 'Vainilla, Haba tonka, Benjuí, Mirra',
    },
  },
  {
    id: 'one-million',
    name: 'One Million',
    brand: 'Paco Rabanne · Calidad 1.1',
    category: 'Hombre',
    family: 'Amaderado Especiado',
    price: 118000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 10-12 hrs',
    image: '/src/assets/images/ing_one_million_1795622057027.jpg',
    description:
      'Carisma nocturno audaz. Mandarina roja chispeante y menta fresca sobre canela especiada, cuero suave y ámbar dorado.',
    notes: {
      top: 'Mandarina roja, Pomelo, Menta',
      heart: 'Canela, Notas especiadas, Rosa',
      base: 'Ámbar, Cuero, Notas amaderadas, Pachulí',
    },
  },
  {
    id: 'stronger-with-you-intensely',
    name: 'Stronger With You Intensely',
    brand: 'Giorgio Armani · Calidad 1.1',
    category: 'Hombre',
    family: 'Oriental Especiado',
    price: 129000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 11-13 hrs',
    image: '/src/assets/images/ing_swy_intensely_1795622055068.jpg',
    description:
      'Seducción cálida y envolvente para la noche. Pimienta rosa y enebro sobre toffee cremoso, vainilla, haba tonka y gamuza.',
    notes: {
      top: 'Pimienta rosa, Enebro, Violeta',
      heart: 'Canela, Toffee, Lavanda, Salvia',
      base: 'Vainilla, Haba tonka, Ámbar, Gamuza',
    },
    bestseller: true,
  },
  {
    id: 'valentino-born-in-roma-intense',
    name: 'Valentino Born In Roma Intense',
    brand: 'Valentino · Calidad 1.1',
    category: 'Hombre',
    family: 'Amaderado Ámbar',
    price: 132000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 10-12 hrs',
    image: '/src/assets/images/ing_valentino_intense_1795622055297.jpg',
    description:
      'Elegancia romana con estela magnética. Vainilla bourbon especiada con jengibre sobre lavanda de Provenza y vetiver ahumado.',
    notes: {
      top: 'Vainilla, Jengibre',
      heart: 'Lavanda de Provenza, Nuez moscada',
      base: 'Vetiver de Haití',
    },
    bestseller: true,
  },
  {
    id: 'acqua-di-gio',
    name: 'Acqua di Giò',
    brand: 'Giorgio Armani · Calidad 1.1',
    category: 'Hombre',
    family: 'Acuático Aromático',
    price: 119000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 10-11 hrs',
    image: '/src/assets/images/ing_acqua_di_gio_1795622056323.jpg',
    description:
      'Clásico luminoso de brisa marina y cítricos mediterráneos. Bergamota fresca y romero sobre cedro blanco y almizcle limpio.',
    notes: {
      top: 'Bergamota, Lima, Limón, Notas marinas',
      heart: 'Romero, Jazmín, Cilantro, Fresia',
      base: 'Cedro, Almizcle blanco, Pachulí, Ámbar',
    },
  },
  {
    id: 'club-de-nuit-intense',
    name: 'Club de Nuit Intense',
    brand: 'Armaf · Calidad 1.1',
    category: 'Árabes',
    family: 'Amaderado Especiado',
    price: 124000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 12-14 hrs',
    image: '/src/assets/images/ing_club_de_nuit_1795622056955.jpg',
    description:
      'Proyección imponente de alta duración. Limón chispeante, piña y grosella negra sobre abedul ahumado, almizcle y ámbar gris.',
    notes: {
      top: 'Limón, Piña, Bergamota, Grosella negra',
      heart: 'Abedul, Jazmín, Rosa',
      base: 'Almizcle, Ámbar gris, Pachulí, Vainilla',
    },
    bestseller: true,
  },
  {
    id: 'le-male-elixir',
    name: 'Le Male Elixir',
    brand: 'Jean Paul Gaultier · Calidad 1.1',
    category: 'Hombre',
    family: 'Gourmand Aromático',
    price: 134000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 12-14 hrs',
    image: '/src/assets/images/ing_le_male_elixir_1795622057519.jpg',
    description:
      'Elixir dorado intenso y adictivo. Lavanda aromática y menta fresca fundidas con miel dorada, benjuí, vainilla y tabaco suave.',
    notes: {
      top: 'Lavanda, Menta',
      heart: 'Vainilla, Benjuí',
      base: 'Miel, Haba tonka, Tabaco',
    },
  },
  {
    id: 'azzaro-most-wanted',
    name: 'Azzaro The Most Wanted',
    brand: 'Azzaro · Calidad 1.1',
    category: 'Hombre',
    family: 'Amaderado Gourmand',
    price: 128000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 10-12 hrs',
    image: '/src/assets/images/ing_azzaro_most_wanted_1795622057576.jpg',
    description:
      'Carisma nocturno irresistible. Apertura especiada de cardamomo sobre un corazón dulce de caramelo toffee y fondo de amberwood.',
    notes: {
      top: 'Cardamomo',
      heart: 'Caramelo toffee',
      base: 'Amberwood',
    },
  },
  {
    id: 'hawas-ice',
    name: 'Hawas Ice',
    brand: 'Rasasi · Calidad 1.1',
    category: 'Árabes',
    family: 'Acuático Frutal',
    price: 122000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 10-12 hrs',
    image: '/src/assets/images/ing_hawas_ice_1795622058643.jpg',
    description:
      'Frescura cristalina de larga duración. Manzana helada, limón italiano y anís estrellado sobre cardamomo, ámbar y maderas claras.',
    notes: {
      top: 'Manzana congelada, Limón italiano, Anís estrellado',
      heart: 'Ciruela, Flor de azahar, Cardamomo',
      base: 'Almizcle, Ámbar, Musgo, Madera flotante',
    },
  },
  {
    id: 'asad-elixir-lattafa',
    name: 'Asad Elixir Lattafa',
    brand: 'Lattafa Perfumes · Calidad 1.1',
    category: 'Árabes',
    family: 'Oriental Especiado',
    price: 126000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 12-14 hrs',
    image: '/src/assets/images/ing_asad_elixir_1795622109109.jpg',
    description:
      'Carácter masculino profundo e intenso. Especias oscuras y pimienta negra sobre tabaco, vainilla cálida, incienso y pachulí.',
    notes: {
      top: 'Pimienta negra, Cardamomo, Piña',
      heart: 'Tabaco, Cedro, Vainilla, Café',
      base: 'Incienso, Ámbar, Pachulí, Cashmeran',
    },
  },
  {
    id: '212-vip-rose',
    name: '212 VIP Rosé',
    brand: 'Carolina Herrera · Calidad 1.1',
    category: 'Mujer',
    family: 'Floral Frutal',
    price: 124000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 10-12 hrs',
    image: '/src/assets/images/ing_212_vip_rose_1795622326547.jpg',
    description:
      'Elegancia festiva y femenina. Champán rosado chispeante y pimienta rosa sobre flor de durazno aterciopelada, rosa y almizcle blanco.',
    notes: {
      top: 'Champán rosado, Pimienta rosa',
      heart: 'Flor de durazno, Rosa',
      base: 'Almizcle blanco, Notas amaderadas',
    },
    bestseller: true,
  },
  {
    id: 'miss-dior',
    name: 'Miss Dior',
    brand: 'Christian Dior · Calidad 1.1',
    category: 'Mujer',
    family: 'Floral Romántico',
    price: 129000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 10-12 hrs',
    image: '/src/assets/images/ing_miss_dior_1795622328138.jpg',
    description:
      'Ramo floral delicado y luminoso. Peonía fresca e iris empolvado sobre rosa centifolia, vainilla suave y sándalo cremoso.',
    notes: {
      top: 'Iris, Peonía, Muguete',
      heart: 'Rosa centifolia, Albaricoque, Melocotón',
      base: 'Vainilla, Almizcle, Haba tonka, Sándalo',
    },
    bestseller: true,
  },
  {
    id: 'la-vie-est-belle',
    name: 'La Vie Est Belle',
    brand: 'Lancôme · Calidad 1.1',
    category: 'Mujer',
    family: 'Floral Gourmand',
    price: 126000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 12-14 hrs',
    image: '/src/assets/images/ing_la_vie_est_belle_1795622341007.jpg',
    description:
      'Icónica estela dulce y radiante. Pera jugosa y grosella negra sobre iris noble, jazmín, praliné dorado y vainilla envolvente.',
    notes: {
      top: 'Grosella negra, Pera',
      heart: 'Iris, Jazmín, Flor de azahar',
      base: 'Praliné, Vainilla, Haba tonka, Pachulí',
    },
    bestseller: true,
  },
  {
    id: 'prada-paradoxe',
    name: 'Prada Paradoxe',
    brand: 'Prada · Calidad 1.1',
    category: 'Mujer',
    family: 'Ámbar Floral',
    price: 132000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 10-12 hrs',
    image: '/src/assets/images/ing_prada_paradoxe_1795622328958.jpg',
    description:
      'Sofisticación moderna de flores blancas y ámbar cálido. Neroli luminoso y pera fresca sobre vainilla bourbon y almizcle blanco.',
    notes: {
      top: 'Pera, Mandarina, Bergamota',
      heart: 'Azahar, Neroli, Jazmín sambac',
      base: 'Vainilla bourbon, Ámbar, Almizcle blanco, Benjuí',
    },
  },
  {
    id: 'cloud-ariana-grande',
    name: 'Cloud Ariana Grande',
    brand: 'Ariana Grande · Calidad 1.1',
    category: 'Mujer',
    family: 'Gourmand Cremoso',
    price: 118000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 10-12 hrs',
    image: '/src/assets/images/ing_cloud_ariana_1795622329143.jpg',
    description:
      'Aroma etéreo, dulce y adictivo. Lavanda y pera suave sobre crema de coco, praliné, orquídea de vainilla y maderas suaves.',
    notes: {
      top: 'Lavanda, Pera, Bergamota',
      heart: 'Crema de coco, Praliné, Orquídea vainilla',
      base: 'Almizcle, Notas amaderadas',
    },
  },
  {
    id: 'libre-ysl',
    name: 'Libre YSL',
    brand: 'Yves Saint Laurent · Calidad 1.1',
    category: 'Mujer',
    family: 'Floral Aromático',
    price: 131000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 11-13 hrs',
    image: '/src/assets/images/ing_libre_ysl_1795622329802.jpg',
    description:
      'Libertad dorada de alto impacto. Lavanda francesa y mandarina chispeante fusionadas con flor de azahar, jazmín y vainilla de Madagascar.',
    notes: {
      top: 'Mandarina, Casis, Lavanda',
      heart: 'Lavanda, Flor de azahar, Jazmín',
      base: 'Vainilla, Almizcle, Cedro',
    },
  },
  {
    id: 'scandal-jpg',
    name: 'Scandal Jean Paul Gaultier',
    brand: 'Jean Paul Gaultier · Calidad 1.1',
    category: 'Mujer',
    family: 'Chipre Gourmand Miel',
    price: 127000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 12-14 hrs',
    image: '/src/assets/images/ing_scandal_jpg_1795622331084.jpg',
    description:
      'Estela sensual y audaz de miel dorada. Naranja sanguina y gardenia cremosa asentadas sobre cera de abeja, caramelo y pachulí.',
    notes: {
      top: 'Naranja sanguina, Mandarina',
      heart: 'Miel, Gardenia, Flor de azahar, Jazmín',
      base: 'Cera de abeja, Caramelo, Pachulí, Regaliz',
    },
  },
  {
    id: 'delina-marly',
    name: 'Delina Parfums de Marly',
    brand: 'Parfums de Marly · Calidad 1.1',
    category: 'Nicho',
    family: 'Floral Frutal Exclusivo',
    price: 145000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 12-14 hrs',
    image: '/src/assets/images/ing_delina_marly_1795622339325.jpg',
    description:
      'Joya olfativa de alta perfumería nicho. Lichi jugoso y ruibarbo sobre rosa turca aterciopelada, madera de cachemira y almizcle.',
    notes: {
      top: 'Lichi, Ruibarbo, Bergamota, Nuez moscada',
      heart: 'Rosa turca, Rosa damascena',
      base: 'Madera de cachemira, Almizcle',
    },
  },
  {
    id: 'khamrah-qahwa',
    name: 'Khamrah Qahwa Lattafa',
    brand: 'Lattafa Perfumes · Calidad 1.1',
    category: 'Árabes',
    family: 'Oriental Especiado Café',
    price: 124000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 12-14 hrs',
    image: '/src/assets/images/ing_khamrah_qahwa_1795622739406.jpg',
    description:
      'Versión más profunda e intensa del icónico Khamrah. Café árabe tostado y cardamomo verde sobre praliné, canela cálida y vainilla.',
    notes: {
      top: 'Canela, Cardamomo, Jengibre',
      heart: 'Praliné, Frutas confitadas, Flores blancas',
      base: 'Vainilla, Café árabe, Haba tonka, Benjuí, Almizcle',
    },
    bestseller: true,
  },
  {
    id: 'odyssey-mandarin-sky',
    name: 'Odyssey Mandarin Sky',
    brand: 'Armaf · Calidad 1.1',
    category: 'Árabes',
    family: 'Cítrico Ámbar Caramelo',
    price: 122000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 10-12 hrs',
    image: '/src/assets/images/ing_odyssey_mandarin_1795622738179.jpg',
    description:
      'Contraste vibrante entre mandarina jugosa y azafrán especiado sobre un corazón adictivo de caramelo, haba tonka y ambroxan.',
    notes: {
      top: 'Mandarina, Naranja, Salvia, Azafrán',
      heart: 'Caramelo, Tagetes, Haba tonka',
      base: 'Ambroxan, Cedro, Vetiver',
    },
  },
  {
    id: '9-pm-afnan',
    name: '9 PM Afnan',
    brand: 'Afnan · Calidad 1.1',
    category: 'Árabes',
    family: 'Ámbar Vainilla Nocturno',
    price: 119000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 11-13 hrs',
    image: '/src/assets/images/ing_9pm_afnan_1795622726900.jpg',
    description:
      'Rey indiscutible de la noche. Manzana roja y canela especiada sobre lavanda salvaje, flor de azahar, vainilla cremosa y ámbar.',
    notes: {
      top: 'Manzana, Canela, Lavanda salvaje, Bergamota',
      heart: 'Flor de azahar, Muguete',
      base: 'Vainilla, Haba tonka, Ámbar, Pachulí',
    },
    bestseller: true,
  },
  {
    id: 'badee-al-oud-for-glory',
    name: "Bade'e Al Oud For Glory",
    brand: 'Lattafa Perfumes · Calidad 1.1',
    category: 'Árabes',
    family: 'Amaderado Oud Especiado',
    price: 128000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 12-14 hrs',
    image: '/src/assets/images/ing_oud_for_glory_1795622742669.jpg',
    description:
      'Majestuosidad oriental oscura y opulenta. Azafrán dorado y nuez moscada fundidos con madera de oud noble, pachulí y almizcle.',
    notes: {
      top: 'Azafrán, Nuez moscada, Lavanda',
      heart: 'Oud, Pachulí',
      base: 'Oud, Pachulí, Almizcle',
    },
  },
  {
    id: 'erba-pura-xerjoff',
    name: 'Erba Pura Xerjoff',
    brand: 'Xerjoff · Calidad 1.1',
    category: 'Nicho',
    family: 'Frutal Ámbar Exclusivo',
    price: 142000,
    volume: '100 ml',
    concentration: 'Extrait 1.1',
    longevity: 'Duración: 12-14 hrs',
    image: '/src/assets/images/ing_erba_pura_1795622742126.jpg',
    description:
      'Explosión mediterránea de proyección infinita. Naranja siciliana y bergamota luminosa sobre frutas vibrantes, vainilla de Madagascar y ámbar.',
    notes: {
      top: 'Naranja siciliana, Bergamota de Calabria, Limón siciliano',
      heart: 'Frutas mediterráneas',
      base: 'Almizcle blanco, Vainilla de Madagascar, Ámbar',
    },
    bestseller: true,
  },
  ...EXTRA_BESTSELLERS_PERFUMES,
  ...EXTRA_ARABE_PERFUMES,
  ...EXTRA_ARABE_PERFUMES_2,
  ...EXTRA_NICHE_PERFUMES,
  ...EXTRA_HOMBRE_PERFUMES,
  ...EXTRA_HOMBRE_PERFUMES_2,
  ...EXTRA_MUJER_PERFUMES,
  ...EXTRA_FALABELLA_PERFUMES,
];

export function formatCOP(amount: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(amount);
}
