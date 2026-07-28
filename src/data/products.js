const IMAGES = {
  hero: '/images/hero_living_room_1782662898658.png',
  chair: '/images/signature_lounge_chair_1782662910253.png',
  dining: '/images/collection_dining_1782662921993.png',
  livingDetail: '/images/collection_living_1782662943637.png',
  bedroom: '/images/collection_bedroom_1782662955606.png',
  workspace: '/images/collection_workspace_1782662968170.png'
};

export const products = [
  { 
    id: 1, 
    name: 'Lumen Sofa', 
    material: 'Natural Linen', 
    collection: 'Living', 
    price: 5100,
    formattedPrice: '$5,100', 
    image: IMAGES.hero,
    designer: 'Ove Jensen',
    availability: 'Made to Order — 12 Weeks',
    images: {
      hero: IMAGES.hero,
      lifestyle: IMAGES.hero,
      detail1: IMAGES.livingDetail,
      detail2: IMAGES.chair
    }
  },
  { 
    id: 2, 
    name: 'Oblique Table', 
    material: 'Solid Oak', 
    collection: 'Dining', 
    price: 3800,
    formattedPrice: '$3,800', 
    image: IMAGES.dining,
    designer: 'Ove Jensen',
    availability: 'In Stock',
    images: {
      hero: IMAGES.dining,
      lifestyle: IMAGES.dining,
      detail1: IMAGES.hero,
      detail2: IMAGES.workspace
    }
  },
  { 
    id: 3, 
    name: 'Koto Bed', 
    material: 'Solid Oak', 
    collection: 'Bedroom', 
    price: 4200,
    formattedPrice: '$4,200', 
    image: IMAGES.bedroom,
    designer: 'Ove Jensen',
    availability: 'Made to Order — 8 Weeks',
    images: {
      hero: IMAGES.bedroom,
      lifestyle: IMAGES.bedroom,
      detail1: IMAGES.livingDetail,
      detail2: IMAGES.hero
    }
  },
  { 
    id: 4, 
    name: 'Strata Desk', 
    material: 'Walnut', 
    collection: 'Workspace', 
    price: 2900,
    formattedPrice: '$2,900', 
    image: IMAGES.workspace,
    designer: 'Ove Jensen',
    availability: 'In Stock',
    images: {
      hero: IMAGES.workspace,
      lifestyle: IMAGES.workspace,
      detail1: IMAGES.chair,
      detail2: IMAGES.dining
    }
  },
  { 
    id: 5, 
    name: 'Aero Lounge', 
    material: 'Leather', 
    collection: 'Living', 
    price: 2400,
    formattedPrice: '$2,400', 
    image: IMAGES.chair,
    designer: 'Ove Jensen',
    availability: 'Made to Order — 12 Weeks',
    images: {
      hero: IMAGES.chair,
      lifestyle: IMAGES.hero,
      detail1: IMAGES.livingDetail,
      detail2: IMAGES.workspace
    }
  },
  { 
    id: 6, 
    name: 'Forma Chair', 
    material: 'Solid Oak', 
    collection: 'Dining', 
    price: 850,
    formattedPrice: '$850', 
    image: IMAGES.livingDetail,
    designer: 'Ove Jensen',
    availability: 'In Stock',
    images: {
      hero: IMAGES.livingDetail,
      lifestyle: IMAGES.dining,
      detail1: IMAGES.chair,
      detail2: IMAGES.hero
    }
  },
  { 
    id: 7, 
    name: 'Koto Nightstand', 
    material: 'Solid Oak', 
    collection: 'Bedroom', 
    price: 1200,
    formattedPrice: '$1,200', 
    image: IMAGES.bedroom,
    designer: 'Ove Jensen',
    availability: 'In Stock',
    images: {
      hero: IMAGES.bedroom,
      lifestyle: IMAGES.bedroom,
      detail1: IMAGES.livingDetail,
      detail2: IMAGES.chair
    }
  },
  { 
    id: 8, 
    name: 'Lumen Armchair', 
    material: 'Natural Linen', 
    collection: 'Living', 
    price: 2800,
    formattedPrice: '$2,800', 
    image: IMAGES.hero,
    designer: 'Ove Jensen',
    availability: 'Made to Order — 10 Weeks',
    images: {
      hero: IMAGES.hero,
      lifestyle: IMAGES.hero,
      detail1: IMAGES.chair,
      detail2: IMAGES.livingDetail
    }
  },
  { 
    id: 9, 
    name: 'Oblique Bench', 
    material: 'Solid Oak', 
    collection: 'Dining', 
    price: 1400,
    formattedPrice: '$1,400', 
    image: IMAGES.dining,
    designer: 'Ove Jensen',
    availability: 'In Stock',
    images: {
      hero: IMAGES.dining,
      lifestyle: IMAGES.dining,
      detail1: IMAGES.livingDetail,
      detail2: IMAGES.workspace
    }
  },
  { 
    id: 10, 
    name: 'Strata Shelving', 
    material: 'Walnut', 
    collection: 'Workspace', 
    price: 3500,
    formattedPrice: '$3,500', 
    image: IMAGES.workspace,
    designer: 'Ove Jensen',
    availability: 'Made to Order — 8 Weeks',
    images: {
      hero: IMAGES.workspace,
      lifestyle: IMAGES.workspace,
      detail1: IMAGES.hero,
      detail2: IMAGES.chair
    }
  },
  { 
    id: 11, 
    name: 'Aero Ottoman', 
    material: 'Leather', 
    collection: 'Living', 
    price: 900,
    formattedPrice: '$900', 
    image: IMAGES.chair,
    designer: 'Ove Jensen',
    availability: 'In Stock',
    images: {
      hero: IMAGES.chair,
      lifestyle: IMAGES.hero,
      detail1: IMAGES.livingDetail,
      detail2: IMAGES.bedroom
    }
  },
  { 
    id: 12, 
    name: 'Forma Stool', 
    material: 'Solid Oak', 
    collection: 'Dining', 
    price: 650,
    formattedPrice: '$650', 
    image: IMAGES.livingDetail,
    designer: 'Ove Jensen',
    availability: 'In Stock',
    images: {
      hero: IMAGES.livingDetail,
      lifestyle: IMAGES.dining,
      detail1: IMAGES.workspace,
      detail2: IMAGES.chair
    }
  },
];
