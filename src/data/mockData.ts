import {
  Product,
  MenuCategory,
  Review,
  GalleryItem,
  ProcessStep,
  BakingScheduleItem,
  FarmPartner,
  TeamMember,
  FaqItem,
  PressFeature
} from '../types';

export const SIGNATURE_PRODUCTS: Product[] = [
  {
    id: 'shahi-tukda-brioche',
    name: 'Shahi Tukda Brioche French Toast',
    frenchName: 'Pain Perdu au Safran & Rabri Royale',
    category: 'Indian Creations',
    price: '₹390',
    description: 'Caramelized thick-cut brioche infused with slow-simmered saffron rabri, roasted almond & pistachio slivers, and edible silver vark.',
    notes: ['Kashmiri Mongra Saffron', 'Slow-Simmered Rabri', 'Crisp Brioche Crust'],
    pairing: 'Pairs sublimely with South Indian Filter Kaapi',
    image: 'https://images.unsplash.com/photo-1584776296944-ab6fb57b0bdd?q=80&w=1000&auto=format&fit=crop',
    badge: 'Chef Special',
    calories: '380 kcal'
  },
  {
    id: 'kashmiri-saffron-escargot',
    name: 'Kashmiri Saffron & Pistachio Escargot',
    frenchName: 'Roulé au Safran de Pampore & Pistaches',
    category: 'Indian Creations',
    price: '₹340',
    description: 'Crisp spiral pastry laminated with pure churned butter, layered with green cardamom cremeux, roasted pistachio paste, and wild Pampore saffron.',
    notes: ['Pampore Saffron Infusion', 'Crushed Pistachio Frangipane', 'Flaky Crisp Spiral'],
    pairing: 'Kashmiri Kahwa Latte or Flat White',
    image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?q=80&w=1000&auto=format&fit=crop',
    badge: 'House Signature',
    calories: '320 kcal'
  },
  {
    id: 'filter-coffee-tres-leches',
    name: 'Filter Coffee Tres Leches Cake',
    frenchName: 'Gâteau aux Trois Laits au Café de Filtre',
    category: 'Indian Creations',
    price: '₹340',
    description: 'Light cardamom sponge soaked in a rich three-milk reduction infused with Chikmagalur roasted chicory filter kaapi, topped with whipped malai mascarpone.',
    notes: ['Chikmagalur Kaapi Soak', 'Whipped Malai Mascarpone', 'Roasted Cacao Nibs'],
    pairing: 'Single Origin Espresso or Nitro Cold Brew',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1000&auto=format&fit=crop',
    badge: 'Guest Favorite',
    calories: '360 kcal'
  },
  {
    id: 'butter-croissant',
    name: 'Artisan Butter Croissant',
    frenchName: 'Croissant au Beurre d’Isigny',
    category: 'Viennoiserie',
    price: '₹240',
    description: 'Laminated with 84% Normandy AOP churned butter. 72-hour cold fermentation yields 27 gossamer crisp layers and an airy honeycomb interior.',
    notes: ['Salted Normandy Butter', 'Caramelized Crust', 'Silky Honeycomb Crumb'],
    pairing: 'Pairs sublimely with our Single-Origin Ethiopian Pour-over',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1000&auto=format&fit=crop',
    badge: 'Iconic Classic',
    calories: '280 kcal'
  },
  {
    id: 'rasmalai-rose-choux',
    name: 'Rasmalai Rose Petal Choux',
    frenchName: 'Choux Craquelin à la Rose & Rasmalai',
    category: 'Indian Creations',
    price: '₹310',
    description: 'Crisp craquelin choux shell filled with saffron rasmalai pastry cream, damask rose water syrup, crushed pistachios, and dried rose petals.',
    notes: ['Saffron Rasmalai Cream', 'Damask Rose Glaze', 'Crisp Craquelin Shell'],
    pairing: 'Maison Gold Velvet Cappuccino',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=1000&auto=format&fit=crop',
    badge: 'Haute Creation',
    calories: '290 kcal'
  },
  {
    id: 'pain-chocolat',
    name: 'Valrhona Chocolate Croissant',
    frenchName: 'Pain au Chocolat Guanaja',
    category: 'Viennoiserie',
    price: '₹290',
    description: 'Double baton of 70% Valrhona Guanaja dark chocolate folded into crisp, golden caramelized puff pastry with subtle floral vanilla bean.',
    notes: ['70% Dark Valrhona', 'Flaky Crispness', 'Bourbon Vanilla Infusion'],
    pairing: 'Cortado or Double Espresso',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=1000&auto=format&fit=crop',
    badge: 'Guest Favorite',
    calories: '340 kcal'
  },
  {
    id: 'basque-cheesecake',
    name: 'San Sebastián Burnt Cheesecake',
    frenchName: 'Gâteau Basque à la Vanille de Madagascar',
    category: 'Pâtisserie',
    price: '₹380',
    description: 'Caramelized mahogany top with an unctuously molten, silky center infused with fresh Madagascar vanilla caviar and sea salt flakes.',
    notes: ['Smoked Caramel Brulee', 'Molten Custard Core', 'Maldon Flake Salt'],
    pairing: 'Cold Brew on Nitro or Americano',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=1000&auto=format&fit=crop',
    badge: 'Chef Creation',
    calories: '420 kcal'
  },
  {
    id: 'velvet-cappuccino',
    name: 'Maison Gold Velvet Cappuccino',
    frenchName: 'Cappuccino Signature & Micro-Mousse',
    category: 'Specialty Coffee',
    price: '₹260',
    description: 'Double shot of our washed Yirgacheffe espresso married with micro-textured whole milk and a dusting of organic roasted cacao nibs.',
    notes: ['Jasmine & Stone Fruit', 'Silky Microfoam', 'Cacao Dust'],
    pairing: 'Fresh Morning Sourdough or Croissant',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=1000&auto=format&fit=crop',
    badge: 'Barista Reserve',
    calories: '150 kcal'
  }
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'indian-creations',
    name: 'Indian Desserts & Creations',
    description: 'Innovative artisanal confectionery celebrating the royal heritage of Indian spices, Kashmiri saffron, rabri, malai, and classic French pâtisserie techniques.',
    items: [
      {
        id: 'ic1',
        name: 'Shahi Tukda Brioche French Toast',
        frenchName: 'Pain Perdu au Safran & Rabri Royale',
        description: 'Caramelized thick-cut brioche soaked in slow-simmered saffron rabri, roasted almond & pistachio slivers, and edible silver vark.',
        price: '₹390',
        tags: ['Signature'],
        originOrRoast: 'Kashmiri Mongra Saffron & Desi Rabri'
      },
      {
        id: 'ic2',
        name: 'Filter Coffee Tres Leches Cake',
        frenchName: 'Gâteau aux Trois Laits au Café Kaapi',
        description: 'Light sponge soaked in South Indian chicory filter kaapi three-milk reduction, whipped malai mascarpone, and roasted cacao nibs.',
        price: '₹340',
        tags: ['Signature'],
        originOrRoast: 'Chikmagalur Single Estate Kaapi'
      },
      {
        id: 'ic3',
        name: 'Rasmalai Rose Petal Choux',
        frenchName: 'Choux Craquelin Rasmalai & Rose',
        description: 'Crisp craquelin choux filled with saffron rasmalai diplomat cream, damask rose water syrup, and dried rose petals.',
        price: '₹310',
        tags: ['Signature'],
        originOrRoast: 'Damask Rose & Saffron'
      },
      {
        id: 'ic4',
        name: 'Mysore Pak Praliné Mille-Feuille',
        frenchName: 'Mille-Feuille Croustillant au Mysore Pak',
        description: 'Caramelized inverted puff pastry layered with melted ghee-roasted gram flour diplomat cream and crushed cardamom praline.',
        price: '₹380',
        tags: ['Signature'],
        originOrRoast: 'Pure Gir Cow Desi Ghee'
      },
      {
        id: 'ic5',
        name: 'Gulab Jamun Brioche Doughnut',
        frenchName: 'Brioche Fourrée au Gulab Jamun',
        description: 'Fluffy 72-hour fermented brioche bun stuffed with warm cardamom-infused baby gulab jamun core and rose glaze.',
        price: '₹260',
        tags: ['Seasonal'],
        originOrRoast: 'Green Cardamom & Rose Water'
      },
      {
        id: 'ic6',
        name: 'Alphonso Mango & Saffron Entremet',
        frenchName: 'Entremet Mangue Alphonso & Safran',
        description: 'Ratnagiri Alphonso mango compote, saffron sponge, white chocolate velvet mousse dome, and delicate 24k gold leaf.',
        price: '₹420',
        tags: ['Signature', 'Seasonal'],
        originOrRoast: 'Ratnagiri Alphonso GI'
      },
      {
        id: 'ic7',
        name: 'Kaju Katli Dark Chocolate Tart',
        frenchName: 'Tarte Chocolat Noir & Pâte de Cajou',
        description: 'Delicate cashew marzipan base filled with 70% dark Valrhona ganache and dusted with edible silver leaf.',
        price: '₹360',
        tags: ['Signature', 'GF'],
        originOrRoast: '70% Valrhona & Goa Cashews'
      },
      {
        id: 'ic8',
        name: 'Malai Kulfi Affogato',
        frenchName: 'Affogato au Kulfi & Espresso Chaud',
        description: 'Traditional slow-churned cardamom pistachio kulfi drowned in a double shot of hot single-origin Ethiopian espresso.',
        price: '₹290',
        tags: ['Signature'],
        originOrRoast: 'Slow-Cooked Pistachio Kulfi'
      }
    ]
  },
  {
    id: 'coffee',
    name: 'Specialty Coffee',
    description: 'Ethically sourced single-origin coffees roasted in micro-batches to highlight terroir, sweetness, and floral aromas.',
    items: [
      {
        id: 'c1',
        name: 'Single Origin Espresso',
        frenchName: 'Espresso Terroir',
        description: 'Rotating micro-lot from Guji, Ethiopia. Bright notes of bergamot, apricot jam, and candied lemon peel.',
        price: '₹210',
        tags: ['Signature', 'Organic'],
        originOrRoast: 'Guji Highlands • Washed Process'
      },
      {
        id: 'c2',
        name: 'Velvet Flat White',
        frenchName: 'Flat White Soyeux',
        description: 'Double ristretto blended with steamed silky microfoam at 62°C for natural caramel sweetness.',
        price: '₹260',
        tags: ['Signature'],
        originOrRoast: 'Antioquia, Colombia • Medium Light'
      },
      {
        id: 'c3',
        name: 'South Indian Single-Estate Filter Kaapi',
        frenchName: 'Café Filtre Traditionnel du Sud',
        description: 'Chikmagalur dark roast slow-dripped through traditional brass filter, served with frothed A2 whole milk.',
        price: '₹220',
        tags: ['Signature'],
        originOrRoast: 'Chikmagalur Peaberry & Chicory'
      },
      {
        id: 'c4',
        name: 'Slow Drip V60 Pour-Over',
        frenchName: 'Filtration Douce V60',
        description: 'Hand-brewed with calibrated mineral water to reveal delicate floral tea-like clarity and peach sweetness.',
        price: '₹290',
        tags: ['Signature', 'Organic'],
        originOrRoast: 'Geisha Lot #14 • Panama'
      },
      {
        id: 'c5',
        name: 'Spanish Cortado',
        frenchName: 'Cortado au Lait Doux',
        description: 'Equal parts dense espresso and warm textured milk served in custom fluted tempered glassware.',
        price: '₹230',
        originOrRoast: 'Maison House Blend'
      },
      {
        id: 'c6',
        name: 'Kyoto-Style 12hr Cold Drip',
        frenchName: 'Café Goutte-à-Goutte 12H',
        description: 'Extracted drop by drop over 12 hours through glass towers. Rich notes of dark cherry, cacao, and cognac.',
        price: '₹310',
        tags: ['Seasonal'],
        originOrRoast: 'Sumatra Kerinci'
      },
      {
        id: 'c7',
        name: 'Kashmiri Saffron Almond Kahwa Latte',
        frenchName: 'Latte Kahwa au Safran du Cachemire',
        description: 'Steamed oat or whole milk infused with green tea, crushed almonds, cinnamon bark, cloves, and wild Pampore saffron.',
        price: '₹290',
        tags: ['Signature', 'Organic'],
        originOrRoast: 'Wild Pampore Saffron & Green Tea'
      },
      {
        id: 'c8',
        name: 'Ceremonial Matcha Latte',
        frenchName: 'Matcha Cérémonial Uji',
        description: 'First-harvest stone-ground matcha from Uji, Kyoto whisked with choice of oat or fresh dairy milk.',
        price: '₹320',
        tags: ['Organic', 'Vegan'],
        originOrRoast: 'Uji, Kyoto • First Flush'
      }
    ]
  },
  {
    id: 'pastries',
    name: 'Artisan Pastries',
    description: 'Slow-fermented viennoiserie laminated daily at 4:00 AM using certified Normandy butter and French T55 Label Rouge flour.',
    items: [
      {
        id: 'p1',
        name: 'Traditional Butter Croissant',
        frenchName: 'Croissant Pur Beurre',
        description: 'Golden, flaky exterior with an airy, aromatic honeycomb interior. Laminated over 72 hours.',
        price: '₹240',
        tags: ['Signature'],
        originOrRoast: 'Normandy AOP Butter'
      },
      {
        id: 'p2',
        name: 'Pain au Chocolat Guanaja',
        frenchName: 'Pain au Chocolat',
        description: 'Two bars of 70% dark Valrhona chocolate enveloped in crisp, caramelized laminated pastry.',
        price: '₹290',
        tags: ['Signature'],
        originOrRoast: '70% Valrhona Dark'
      },
      {
        id: 'p3',
        name: 'Kashmiri Saffron & Pistachio Escargot',
        frenchName: 'Roulé au Safran & Pistaches',
        description: 'Spiral pastry filled with pistachio pastry cream, green cardamom, and aromatic wild saffron syrup.',
        price: '₹340',
        tags: ['Signature'],
        originOrRoast: 'Bronte Pistachio & Saffron'
      },
      {
        id: 'p4',
        name: 'Masala Chai Spiced Kouign-Amann',
        frenchName: 'Kouign-Amann aux Épices Chai',
        description: 'Caramelized Breton butter cake with layers of salted butter, ginger, cardamom, cinnamon, and crunchy sugar crust.',
        price: '₹280',
        tags: ['Signature'],
        originOrRoast: 'Assam Spices & Salted Butter'
      },
      {
        id: 'p5',
        name: 'Almond Frangipane Croissant',
        frenchName: 'Croissant aux Amandes',
        description: 'Twice-baked butter croissant soaked in vanilla syrup, filled with rich almond cream and toasted slices.',
        price: '₹310',
        tags: ['Signature'],
        originOrRoast: 'Provence Almonds'
      },
      {
        id: 'p6',
        name: 'Cardamom Brown Butter Knot',
        frenchName: 'Nœud à la Cardamome & Sucre Perlé',
        description: 'Brioche knot laced with freshly cracked green cardamom, roasted noisette butter, and pearl sugar crystals.',
        price: '₹280',
        tags: ['Signature'],
        originOrRoast: 'Cracked Green Cardamom'
      },
      {
        id: 'p7',
        name: 'Pain aux Raisins & Vanilla',
        frenchName: 'Pain aux Raisins Dorés',
        description: 'Flaky spiral filled with Tahitian vanilla pastry cream and rum-plumped golden sultanas.',
        price: '₹270',
        originOrRoast: 'Tahitian Vanilla'
      }
    ]
  },
  {
    id: 'cakes',
    name: 'Fine Cakes & Tarts',
    description: 'Haute pâtisserie created by our master pastry chefs using seasonal fruits, grand cru chocolates, and delicate textures.',
    items: [
      {
        id: 'k1',
        name: 'San Sebastián Basque Cheesecake',
        frenchName: 'Cheesecake Basque Brûlé',
        description: 'Rich, creamy Basque cheesecake baked at high temperature for a smoky caramelized crust and molten center.',
        price: '₹380',
        tags: ['Signature', 'GF'],
        originOrRoast: 'Madagascar Vanilla Bean'
      },
      {
        id: 'k2',
        name: 'Parisian Opéra Cake',
        frenchName: 'Gâteau Opéra Tradition',
        description: 'Almond biscuit layered with espresso syrup, dark ganache, and coffee buttercream topped with gold leaf.',
        price: '₹410',
        tags: ['Signature'],
        originOrRoast: 'Single Origin Arabica'
      },
      {
        id: 'k3',
        name: 'Tarte au Citron Meringuée',
        frenchName: 'Tarte Citron de Menton',
        description: 'Crisp sweet shortcrust filled with tart Menton lemon curd, crowned with torched French meringue peaks.',
        price: '₹360',
        tags: ['Signature'],
        originOrRoast: 'Menton Lemon IGP'
      },
      {
        id: 'k4',
        name: 'Mille-Feuille Caramel Vanille',
        frenchName: 'Mille-Feuille Croustillant',
        description: 'Three layers of caramelized puff pastry alternating with light Tahitian vanilla diplomat cream.',
        price: '₹390',
        tags: ['Seasonal'],
        originOrRoast: 'Fleur de Sel Caramel'
      },
      {
        id: 'k5',
        name: 'Dark Chocolate Hazelnut Royaltine',
        frenchName: 'Le Royal Chocolat Noisette',
        description: 'Almond dacquoise base, crunchy praline feuilletine, and velvety 64% chocolate mousse dome.',
        price: '₹420',
        tags: ['Signature'],
        originOrRoast: 'Piedmont Hazelnuts'
      }
    ]
  },
  {
    id: 'desserts',
    name: 'Confections & Sweets',
    description: 'Intimate bites, Parisian macarons, and artisanal petit fours to accompany your afternoon tea or espresso.',
    items: [
      {
        id: 'd1',
        name: 'Maison Macaron Coffret (Set of 6)',
        frenchName: 'Coffret de Macarons Assortis',
        description: 'Pistachio, Saffron Cardamom, Salted Caramel, Dark Chocolate, Rose Petal, and Passion Fruit.',
        price: '₹850',
        tags: ['Signature', 'GF'],
        originOrRoast: 'Almond Flour & Ganache'
      },
      {
        id: 'd2',
        name: 'Bordeaux Canelé de Cuivre',
        frenchName: 'Canelé Bordelais au Rhum',
        description: 'Baked in traditional beeswax-lined copper molds for a thick caramelized crust and custardy rum heart.',
        price: '₹190',
        tags: ['Signature'],
        originOrRoast: 'Aged Caribbean Rum'
      },
      {
        id: 'd3',
        name: 'Warm Madeleines with Honey & Saffron (Trio)',
        frenchName: 'Madeleines Tièdes au Miel de Fleurs & Safran',
        description: 'Baked to order with wildflower honey, lemon zest, saffron infusion, and dusted with fragrant powdered sugar.',
        price: '₹280',
        tags: ['Signature'],
        originOrRoast: 'Local Wildflower Honey'
      },
      {
        id: 'd4',
        name: 'Hazelnut Paris-Brest',
        frenchName: 'Choux Paris-Brest Praliné',
        description: 'Crisp ring of choux pastry piped with whipped roasted hazelnut mousseline and caramelized nuts.',
        price: '₹360',
        originOrRoast: 'House Praliné'
      }
    ]
  },
  {
    id: 'breakfast',
    name: 'Morning Table & Brunch',
    description: 'Wholesome morning plates featuring naturally leavened country sourdough, organic pasture eggs, and local heirloom produce.',
    items: [
      {
        id: 'b1',
        name: 'Shahi Tukda French Toast & Saffron Cream',
        frenchName: 'Pain Perdu au Safran & Rabri Royale',
        description: 'Thick-cut house brioche soaked in rich cardamom saffron cream, served with whipped mascarpone and warm rabri drizzle.',
        price: '₹390',
        tags: ['Signature'],
        originOrRoast: 'Kashmiri Saffron & Pure Ghee'
      },
      {
        id: 'b2',
        name: 'Avocado & Soft Egg on Country Sourdough',
        frenchName: 'Tartine Avocat & Œuf Mollet',
        description: 'Mashed Hass avocado, whipped herb labneh, soft-boiled organic egg, watermelon radish, and smoked sumac.',
        price: '₹440',
        tags: ['Organic'],
        originOrRoast: 'Maison 36-Hour Sourdough'
      },
      {
        id: 'b3',
        name: 'Truffled Wild Mushroom Croissant',
        frenchName: 'Croissant Chaud aux Morilles',
        description: 'Warm croissant filled with sautéed chanterelles, melted Gruyère AOP, and black summer truffle butter.',
        price: '₹480',
        tags: ['Signature'],
        originOrRoast: 'Gruyère AOP & Truffle'
      },
      {
        id: 'b4',
        name: 'Granola Maison & Greek Yogurt Parfait',
        frenchName: 'Parfait au Yaourt & Muesli Doré',
        description: 'House-toasted maple pecan granola, organic sheep milk yogurt, wild blueberries, and lavender honey.',
        price: '₹360',
        tags: ['Organic', 'GF', 'Vegan'],
        originOrRoast: 'Local Raw Honey'
      }
    ]
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Select',
    subtitle: 'Exceptional Terroirs',
    description: 'We source single-origin green coffee beans directly from high-altitude regenerative farms, paired with stone-milled French heritage wheat flours and pure churned Normandy butter.',
    highlight: 'Single-lot farm direct & 100% organic heritage grains',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800&auto=format&fit=crop'
  },
  {
    number: '02',
    title: 'Prepare',
    subtitle: 'Slow 72-Hour Fermentation',
    description: 'Time is our primary ingredient. Our sourdough cultures and laminated pastry doughs rest in temperature-controlled chambers for three days, developing complex flavor depth and digestibility.',
    highlight: 'Natural wild levain & unhurried temperature maturation',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop'
  },
  {
    number: '03',
    title: 'Bake',
    subtitle: 'Dawn Hearth Baking',
    description: 'Every morning at 4:00 AM, our stone deck ovens are fired up. Bread loaves and croissants are baked in small batches with precise steam injection for shimmering crusts and tender crumb.',
    highlight: 'Bespoke French stone hearth ovens & steam calibrated baking',
    image: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=800&auto=format&fit=crop'
  },
  {
    number: '04',
    title: 'Serve',
    subtitle: 'Sensory Perfection',
    description: 'From precision 9-bar espresso extraction to handcrafted porcelain presentation, every order is treated as a mindful ritual designed to be enjoyed slowly in our serene space.',
    highlight: 'Custom ceramic tableware & calibrated water mineralization',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800&auto=format&fit=crop'
  }
];

export const ATMOSPHERE_GALLERY = [
  {
    title: 'The Sunlight Atrium',
    description: 'Floor-to-ceiling glass catching morning golden hour over honed limestone tables.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop',
    tag: 'Daylight Architecture'
  },
  {
    title: 'Artisan Espresso Bar',
    description: 'Custom matte bronze Synesso machine pulling single-origin shots amidst warm walnut woodwork.',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=1200&auto=format&fit=crop',
    tag: 'Barista Craft'
  },
  {
    title: 'The Pâtisserie Glass Showcase',
    description: 'Curated morning pastries and afternoon entremets displayed like jewelry under soft ambient lighting.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
    tag: 'Morning Freshness'
  },
  {
    title: 'The Reading & Conversation Nook',
    description: 'Loomed linen banquettes, curated design volumes, and soft acoustic jazz playlist.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    tag: 'Slow Living'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Golden Honeycomb Lamination',
    category: 'Viennoiserie',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1000&auto=format&fit=crop',
    caption: 'Cross-section of our 72-hour cold-fermented croissant displaying perfect air cell distribution.',
    aspect: 'wide'
  },
  {
    id: 'g2',
    title: 'Precision Espresso Extraction',
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1000&auto=format&fit=crop',
    caption: 'Single origin Guji espresso pulling at 9 bars with rich tiger-stripe crema.',
    aspect: 'tall'
  },
  {
    id: 'g3',
    title: 'San Sebastián Basque Cheesecake',
    category: 'Pâtisserie',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=1000&auto=format&fit=crop',
    caption: 'Caramelized to a deep mahogany with a velvety molten interior.',
    aspect: 'square'
  },
  {
    id: 'g4',
    title: 'Morning Golden Hour at the Bar',
    category: 'Atmosphere',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop',
    caption: 'Natural sunlight filtering through linen curtains onto our carved travertine counter.',
    aspect: 'tall'
  },
  {
    id: 'g5',
    title: 'Pain au Chocolat Guanaja',
    category: 'Viennoiserie',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=1000&auto=format&fit=crop',
    caption: 'Hand-rolled with 70% dark Valrhona chocolate batons.',
    aspect: 'square'
  },
  {
    id: 'g6',
    title: 'Handcrafted Latte Art & Ceramic Ware',
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=1000&auto=format&fit=crop',
    caption: 'Served in bespoke sand-glazed stoneware crafted by local ceramicists.',
    aspect: 'wide'
  },
  {
    id: 'g7',
    title: 'Hand-Shaped Sourdough Batards',
    category: 'Viennoiserie',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1000&auto=format&fit=crop',
    caption: 'Naturally leavened with wild starter passed down since 2014.',
    aspect: 'square'
  },
  {
    id: 'g8',
    title: 'The Evening Lounge Glow',
    category: 'Atmosphere',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop',
    caption: 'Intimate evening warmth with warm amber lights and low-tempo vinyl records.',
    aspect: 'wide'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Aarav Sundaram',
    role: 'Culinary Editor & Food Critic, Bangalore Food Guide',
    quote: 'The Shahi Tukda Brioche French Toast infused with slow-simmered Kashmiri saffron rabri is pure poetry on a plate. The 27-layer butter croissant with their Chikmagalur single-estate filter kaapi has quickly become my non-negotiable morning ritual in Indiranagar.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    date: 'February 2026',
    source: 'Bangalore Culinary Chronicle'
  },
  {
    id: 'r2',
    name: 'Priya Nambiar',
    role: 'Principal Architect, Studio Vayu & Indiranagar Resident',
    quote: 'Maison Dorée is an oasis of calm on 12th Main. The honed travertine, warm teak accents, and sun-dappled courtyard make it the dreamiest spot in Bengaluru for thoughtful conversations or an unhurried book reading.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    date: 'January 2026',
    source: 'Design & Living India'
  },
  {
    id: 'r3',
    name: 'Rohan Deshmukh',
    role: 'Certified Coffee Q-Grader & Coffee Guild Member',
    quote: 'The roasting calibration on their Ethiopian micro-lot and Chikmagalur estates is spotless. Their Filter Coffee Tres Leches Cake and Rasmalai Rose Choux demonstrate world-class French technique seamlessly marrying Indian flavors.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    date: 'March 2026',
    source: 'Indian Specialty Coffee Journal'
  },
  {
    id: 'r4',
    name: 'Ananya Sen Sharma',
    role: 'Creative Director & Daily Regular',
    quote: 'From the delicate butter croissants to the Kashmiri saffron escargot fresh out of the morning stone hearths at 7 AM, every creation is executed with genuine love and precision. Indiranagar finally has a truly world-class patisserie.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
    date: 'January 2026',
    source: 'Verified Patron'
  },
  {
    id: 'r5',
    name: 'Vikramaditya Rao',
    role: 'Gastronomy Columnist & Author',
    quote: 'The Mysore Pak Praliné Mille-Feuille is a stroke of culinary genius. Crisp inverted puff pastry meeting rich Gir cow ghee diplomat cream—it honors our heritage with Michelin-level finesse.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop',
    date: 'February 2026',
    source: 'The Hindu MetroPlus'
  },
  {
    id: 'r6',
    name: 'Meera Krishnan',
    role: 'Botanist & Organic Tea Enthusiast',
    quote: 'The Kashmiri Saffron Almond Kahwa Latte paired with warm madeleines on a rainy Bangalore morning is unmatched bliss. The acoustic calm here is unlike any other café in the city.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop',
    date: 'March 2026',
    source: 'Verified Patron'
  }
];

export const BAKING_SCHEDULE: BakingScheduleItem[] = [
  {
    time: '07:00 AM',
    name: 'Dawn Viennoiserie & Sourdough',
    frenchName: 'La Première Fournée de l’Aube',
    description: 'Hot out of the stone deck hearths: 27-layer butter croissants, chocolate guanaja batons, and crusty country sourdough boules.',
    items: ['Butter Croissant', 'Pain au Chocolat', 'Country Sourdough Batard', 'Pain aux Raisins'],
    status: 'Dawn First Bake'
  },
  {
    time: '10:30 AM',
    name: 'Mid-Morning Brioche & Spiced Bakes',
    frenchName: 'Les Brioches & Nœuds Chauds',
    description: 'Cardamom brown butter knots, kouign-amann with caramelized Breton crusts, and warm brioche buns.',
    items: ['Cardamom Knot', 'Kouign-Amann Breton', 'Pistachio Escargot', 'Brioche à Tête'],
    status: 'Mid-Morning Batch'
  },
  {
    time: '01:30 PM',
    name: 'Afternoon Pâtisserie & Tarts',
    frenchName: 'L’Atelier Pâtissier',
    description: 'Freshly assembled entremets, molten San Sebastián cheesecakes, and crisp fruit shortcrust tarts.',
    items: ['Basque Cheesecake', 'Parisian Opéra Cake', 'Tarte au Citron Meringuée', 'Mille-Feuille'],
    status: 'Afternoon Warmth'
  },
  {
    time: '04:30 PM',
    name: 'Evening Tea & Madeleines',
    frenchName: 'Le Goûter & Douceurs du Soir',
    description: 'Fresh batches of warm honey madeleines, Bordeaux copper canelés, and assortment of delicate Parisian macarons.',
    items: ['Warm Madeleines', 'Bordeaux Canelés', 'Macaron Coffret', 'Hazelnut Paris-Brest'],
    status: 'Evening Treats'
  }
];

export const FARM_PARTNERS: FarmPartner[] = [
  {
    id: 'fp-isigny',
    ingredient: '84% Churned Grass-Fed Butter',
    partnerName: 'Coopérative Isigny Sainte-Mère',
    region: 'Normandy Terroir',
    country: 'France',
    story: 'Centuries-old protected designation (AOP) butter from coastal Normandy pastures rich in beta-carotene and iodized sea mist, yielding peerless flakiness.',
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?q=80&w=800&auto=format&fit=crop',
    badge: 'AOP Certified'
  },
  {
    id: 'fp-viron',
    ingredient: 'Stone-Ground Heritage T55 & T65 Flour',
    partnerName: 'Moulins Viron (Est. 1920)',
    region: 'Beauce Valley',
    country: 'France',
    story: 'Label Rouge certified French heritage wheat slowly stone-milled without chemical bleaches or additives to preserve natural wheat enzymes and aroma.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop',
    badge: 'Label Rouge'
  },
  {
    id: 'fp-guji',
    ingredient: 'Single-Origin Guji Highlands Coffee',
    partnerName: 'Dambi Uddo Regenerative Lot',
    region: 'Oromia, Guji',
    country: 'Ethiopia',
    story: 'Grown at 2,150 meters altitude under indigenous acacia shade trees. Hand-picked at peak ripeness for explosive notes of jasmine, bergamot, and apricot.',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800&auto=format&fit=crop',
    badge: 'Direct Trade'
  },
  {
    id: 'fp-valrhona',
    ingredient: '70% Guanaja Grand Cru Chocolate',
    partnerName: 'Valrhona Chocolaterie',
    region: 'Tain-l’Hermitage',
    country: 'France',
    story: 'B Corp certified master chocolatiers sourcing complex Criollo and Trinitario cocoa beans with deep roasted cacao intensity and floral subtleties.',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=800&auto=format&fit=crop',
    badge: 'B-Corp Certified'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-laurent',
    name: 'Laurent Mercier',
    role: 'Head Pâtissier & Co-Founder',
    frenchTitle: 'Chef Pâtissier Exécutif',
    bio: 'Trained under Paris master bakers and Meilleur Ouvrier de France mentors. Spent 15 years perfecting slow cold fermentation and geometric lamination.',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=600&auto=format&fit=crop',
    signatureSpecialty: '72-Hour Laminated Viennoiserie & Opéra'
  },
  {
    id: 'tm-maya',
    name: 'Maya Lindqvist',
    role: 'Master Roaster & Green Coffee Director',
    frenchTitle: 'Maître Torréfactrice',
    bio: 'Certified Q-Grader and champion barista. Travels directly to origins in Ethiopia, Colombia, and Panama to establish direct ethical partnerships with smallholder farms.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop',
    signatureSpecialty: 'Light-Roast Terroir Extractions & V60 Pour-overs'
  },
  {
    id: 'tm-clara',
    name: 'Clara Sorel',
    role: 'Atelier Architect & Experience Lead',
    frenchTitle: 'Directrice de l’Expérience & Espace',
    bio: 'Architectural designer specializing in acoustic warmth, natural daylight manipulation, and tactile hospitality spaces that invite slow living.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
    signatureSpecialty: 'Sensory Acoustics & Atmospheric Curation'
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Menu & Dietary',
    question: 'Do you offer gluten-free and plant-based options?',
    answer: 'Yes. We offer our celebrated San Sebastián Basque Cheesecake (naturally gluten-free), artisanal gluten-free almond Macaron coffrets, house-toasted maple granola parfaits with coconut yogurt, and certified organic oat and almond milks for all specialty espresso drinks.'
  },
  {
    id: 'faq-2',
    category: 'Menu & Dietary',
    question: 'When is the best time to arrive for fresh, warm croissants?',
    answer: 'Our first and largest oven bake emerges fresh at 7:00 AM on weekdays and 8:00 AM on weekends. A second hot batch of spiced brioche and kouign-amann arrives at 10:30 AM.'
  },
  {
    id: 'faq-3',
    category: 'Reservations & Events',
    question: 'Do you take reservations or is it walk-in only?',
    answer: 'We maintain our café on a walk-in basis to welcome neighbors and spontaneous guests. For private gatherings, afternoon tea tastings (groups of 8+), or whole-cake pre-orders, please reach out via our contact form 48 hours in advance.'
  },
  {
    id: 'faq-4',
    category: 'Atmosphere',
    question: 'Is your café suitable for remote reading and laptop work?',
    answer: 'We provide dedicated reading banquettes with high-speed fiber Wi-Fi and discreet power ports. We encourage mindful, quiet focus and unhurried savoring of your coffee.'
  },
  {
    id: 'faq-5',
    category: 'Atmosphere',
    question: 'Are dogs allowed on the outdoor terrace?',
    answer: 'Warmly yes! Our heated outdoor courtyard and boulevard patio welcome well-behaved dogs. We even offer house-filtered water bowls upon request.'
  },
  {
    id: 'faq-6',
    category: 'General',
    question: 'Can I purchase whole-bean coffee and pastry gift boxes?',
    answer: 'Absolutely. We carry freshly roasted 250g bags of our single-origin micro-lots (roasted weekly), hand-tied macaron gift boxes, custom artisan preserves, and ceramic tableware in our retail corner.'
  }
];

export const PRESS_FEATURES: PressFeature[] = [
  {
    id: 'pf-1',
    publication: 'The Hindu MetroPlus',
    headline: '“The gold standard of French-Indian artisanal viennoiserie in Bengaluru.”',
    excerpt: 'Maison Dorée has quietly set a benchmark on Indiranagar’s 12th Main, marrying authentic 72-hour cold fermented laminations with royal Kashmiri saffron and Chikmagalur estates.',
    date: 'February 2026',
    linkText: 'Read Full Feature'
  },
  {
    id: 'pf-2',
    publication: 'Architectural Digest India',
    headline: '“A temple of travertine stone, courtyard greenery, and acoustic serenity.”',
    excerpt: 'Rarely does an atelier café balance world-class confectionery and specialty coffee with an interior space so deeply meditative and unhurried.',
    date: 'January 2026',
    linkText: 'Explore Design Essay'
  },
  {
    id: 'pf-3',
    publication: 'Indian Specialty Coffee Review',
    headline: '“Precision micro-lot roasting meets uncompromised terroir clarity.”',
    excerpt: 'From high-altitude Chikmagalur peaberry to Ethiopian Guji lots, every extraction is dialed to reveal unmatched floral sweetness.',
    date: 'November 2025',
    linkText: 'Review Extraction Notes'
  }
];
