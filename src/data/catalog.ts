export interface Category {
  id: number;
  slug: string;
  name: { mn: string; en: string };
  image: string;
}

export interface Product {
  id: string;
  sku: string;
  name: { mn: string; en: string };
  category: string;
  categories: string[];
  priceMnt: number;
  originalPriceMnt?: number;
  image: string;
  gallery: string[];
  bestseller: boolean;
  inStock: boolean;
  description: { mn: string; en: string };
  highlights: { mn: string[]; en: string[] };
}

export function getDiscountPercent(product: Product): number | null {
  if (!product.originalPriceMnt || product.originalPriceMnt <= product.priceMnt) {
    return null;
  }
  return Math.round(
    ((product.originalPriceMnt - product.priceMnt) / product.originalPriceMnt) * 100,
  );
}

export const CATEGORIES: Category[] = [
  {
    "id": 204234,
    "slug": "newborn",
    "name": {
      "mn": "Нярай үе",
      "en": "Newborn (0–6m)"
    },
    "image": "https://cdn.zochil.shop/6c20f876-fe41-46ac-a0be-f3ca10d5737d_t500.png"
  },
  {
    "id": 204344,
    "slug": "teething",
    "name": {
      "mn": "Шүд ургалтын үе",
      "en": "Teething Stage"
    },
    "image": "https://cdn.zochil.shop/cb7cc83a-6d96-4aa9-b96b-813579078b79_t500.png"
  },
  {
    "id": 204343,
    "slug": "first-solids",
    "name": {
      "mn": "Бор хоолны эхлэл",
      "en": "First Solids"
    },
    "image": "https://cdn.zochil.shop/199593fc-4021-41ce-8337-ae178f117e7a_t500.png"
  },
  {
    "id": 204342,
    "slug": "self-feeding",
    "name": {
      "mn": "Өөрөө хооллож сурах",
      "en": "Self-Feeding"
    },
    "image": "https://cdn.zochil.shop/834e3d60-f3a8-42dc-925b-dd3eb1120a43_t500.png"
  },
  {
    "id": 204345,
    "slug": "toys",
    "name": {
      "mn": "Тоглоом",
      "en": "Toys & Teethers"
    },
    "image": "https://cdn.zochil.shop/fedc9a48-d926-4243-b6b1-dbbd12af93ee_t500.png"
  },
  {
    "id": 204346,
    "slug": "accessories",
    "name": {
      "mn": "Дагалдах хэрэгсэл",
      "en": "Accessories"
    },
    "image": "https://cdn.zochil.shop/5b645be9-facf-4a44-a5d5-63360464212d_t500.png"
  },
  {
    "id": 204347,
    "slug": "high-chairs",
    "name": {
      "mn": "Хоолны сандал",
      "en": "High Chairs"
    },
    "image": "https://cdn.zochil.shop/773f042a-971a-4943-b544-430f2299a383.jpg"
  }
];

export const PRODUCTS: Product[] = [
  {
    "id": "hs-631698",
    "sku": "HS-631698",
    "name": {
      "mn": "Бяцхан халбага сэрээний иж бүрдэл",
      "en": "Baby Spoon & Fork Starter Set"
    },
    "category": "first-solids",
    "categories": [
      "first-solids"
    ],
    "priceMnt": 50000,
    "originalPriceMnt": 59000,
    "image": "https://cdn.zochil.shop/c59bb9c5-0703-4154-afd2-8b1f2eda8436.jpg",
    "gallery": [
      "https://cdn.zochil.shop/c59bb9c5-0703-4154-afd2-8b1f2eda8436.jpg",
      "https://cdn.zochil.shop/45a64e08-b086-411a-b1cc-b21e203772dc.jpg",
      "https://cdn.zochil.shop/4ac71007-f664-4e81-a47b-1e12db451704.jpg",
      "https://cdn.zochil.shop/ef4c8c70-354d-49b6-8f2e-d0dd9307ab7a.jpg",
      "https://cdn.zochil.shop/7a83b702-139b-4aac-b6e9-e38205e2426b.jpg",
      "https://cdn.zochil.shop/68912920-5728-43ee-9cde-109a656ce864.jpg"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Бяцхан халбага сэрээний иж бүрдэл. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Baby Spoon & Fork Starter Set crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-533521",
    "sku": "HS-533521",
    "name": {
      "mn": "Угж",
      "en": "Anti-Colic Silicone Baby Bottle"
    },
    "category": "newborn",
    "categories": [
      "newborn"
    ],
    "priceMnt": 82000,
    "originalPriceMnt": 95000,
    "image": "https://cdn.zochil.shop/8c0544c2-4f94-4854-b0e8-cb082816f11f.png",
    "gallery": [
      "https://cdn.zochil.shop/8c0544c2-4f94-4854-b0e8-cb082816f11f.png",
      "https://cdn.zochil.shop/f02e47d3-cfb3-46b1-aad9-e7ec5c842e2f.jpg",
      "https://cdn.zochil.shop/99c4565d-35a9-4f34-89ed-25072a6e35dc.jpg",
      "https://cdn.zochil.shop/e194bcdb-6071-44bf-b979-5c38393deb14.jpg",
      "https://cdn.zochil.shop/4e2412c4-5f28-4a81-841b-e05dbdf9b740.jpg",
      "https://cdn.zochil.shop/efd90665-dc06-4a34-a615-ae87b9fa86af.png"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Угж. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Anti-Colic Silicone Baby Bottle crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-533518",
    "sku": "HS-533518",
    "name": {
      "mn": "Хоолны аяга тавагны иж бүрдэл",
      "en": "Silicone Suction Bowl & Plate Set"
    },
    "category": "first-solids",
    "categories": [
      "first-solids",
      "self-feeding"
    ],
    "priceMnt": 102000,
    "originalPriceMnt": 120000,
    "image": "https://cdn.zochil.shop/b8ccc9cf-04ea-418a-a574-dc862febfc03.jpg",
    "gallery": [
      "https://cdn.zochil.shop/b8ccc9cf-04ea-418a-a574-dc862febfc03.jpg",
      "https://cdn.zochil.shop/316683e9-3a56-4fad-a821-92d3dadbd1d7.jpg",
      "https://cdn.zochil.shop/c08504e7-e1d7-4f5c-b7dc-0bd329738518.jpg",
      "https://cdn.zochil.shop/e7123121-7137-42b7-bed6-1a478ef0526f.jpg",
      "https://cdn.zochil.shop/7be94660-d131-4073-94fb-66f1852ffb7c.png",
      "https://cdn.zochil.shop/f602b438-5365-4e1f-b4fd-f7fa0a1bc8da.jpg"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Хоолны аяга тавагны иж бүрдэл. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Silicone Suction Bowl & Plate Set crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-533494",
    "sku": "HS-533494",
    "name": {
      "mn": "Dental care — Хүүхдийн ууж сурах аяга",
      "en": "Dental Care Sippy Cup"
    },
    "category": "self-feeding",
    "categories": [
      "self-feeding",
      "first-solids"
    ],
    "priceMnt": 98000,
    "originalPriceMnt": 115000,
    "image": "https://cdn.zochil.shop/6fabbe38-d2ec-49ba-bd9a-01341dfb18bf.png",
    "gallery": [
      "https://cdn.zochil.shop/6fabbe38-d2ec-49ba-bd9a-01341dfb18bf.png",
      "https://cdn.zochil.shop/5927d1ba-7356-4b76-9dc2-ba87d2bfa0ad.jpg",
      "https://cdn.zochil.shop/bf75defc-6119-4b3c-a6dc-e6b63ecb2405.png",
      "https://cdn.zochil.shop/4616372e-947b-4aac-a891-4eb1f9c47c73.png",
      "https://cdn.zochil.shop/5c4da542-49c8-4bd3-9d9e-bfa7d7f28c2c.jpg",
      "https://cdn.zochil.shop/09aa2c57-8c81-454e-a6c4-b282190c04da.jpg"
    ],
    "bestseller": false,
    "inStock": false,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Dental care — Хүүхдийн ууж сурах аяга. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Dental Care Sippy Cup crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-533493",
    "sku": "HS-533493",
    "name": {
      "mn": "Жимс ногооны соосог",
      "en": "Fresh Fruit & Veggie Food Feeder"
    },
    "category": "first-solids",
    "categories": [
      "first-solids"
    ],
    "priceMnt": 55000,
    "originalPriceMnt": 65000,
    "image": "https://cdn.zochil.shop/3152e853-9a61-4ced-ae6f-68bcad49c23b.png",
    "gallery": [
      "https://cdn.zochil.shop/3152e853-9a61-4ced-ae6f-68bcad49c23b.png",
      "https://cdn.zochil.shop/49067dc1-0e2c-46fb-8fab-76f63bef4ea0.png",
      "https://cdn.zochil.shop/e852034a-4190-42bc-8412-73cb4c288a13.png",
      "https://cdn.zochil.shop/0dc5f7bc-7d33-48fa-9a3f-d15ee166c3ae.png",
      "https://cdn.zochil.shop/0f820ceb-fadf-42be-aeb2-ac2a36504b8b.png",
      "https://cdn.zochil.shop/eb62e832-60b7-46f7-b787-393120f1f10e.png"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Жимс ногооны соосог. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Fresh Fruit & Veggie Food Feeder crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-1004429",
    "sku": "HS-1004429",
    "name": {
      "mn": "Өргөн амсартай хүүхдийн угж",
      "en": "Wide-Neck Silicone Baby Bottle"
    },
    "category": "newborn",
    "categories": [
      "newborn"
    ],
    "priceMnt": 82000,
    "image": "https://cdn.zochil.shop/d2ab5636-dada-4107-b582-46edbeae4249.png",
    "gallery": [
      "https://cdn.zochil.shop/d2ab5636-dada-4107-b582-46edbeae4249.png",
      "https://cdn.zochil.shop/f33fd6be-f8cc-41ff-85d1-5e0201b4dc71.jpg",
      "https://cdn.zochil.shop/5d28e9c9-0ccc-4b71-aa9f-4f21cbe58051.jpg",
      "https://cdn.zochil.shop/6b91d19e-8b75-40fa-a5c8-bc4a4cfc3330.png",
      "https://cdn.zochil.shop/c9afc5d3-f9d7-4e75-910b-39b5b23b3307.jpg"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Өргөн амсартай хүүхдийн угж. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Wide-Neck Silicone Baby Bottle crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-987234",
    "sku": "HS-987234",
    "name": {
      "mn": "Сүү хадгалах уут /20ш/",
      "en": "Breastmilk Storage Bags (20 pcs)"
    },
    "category": "accessories",
    "categories": [
      "accessories",
      "newborn"
    ],
    "priceMnt": 12000,
    "image": "https://cdn.zochil.shop/e3e6ea39-feed-4e83-b591-fdec96dd8af3.png",
    "gallery": [
      "https://cdn.zochil.shop/e3e6ea39-feed-4e83-b591-fdec96dd8af3.png",
      "https://cdn.zochil.shop/e57e21af-68ef-4054-900b-9058273a65a5.png",
      "https://cdn.zochil.shop/45891c3b-081f-4eec-8bbb-8aa76854d958.png",
      "https://cdn.zochil.shop/f38f3130-9ced-49cf-b2c3-a02abcb15193.png"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Сүү хадгалах уут /20ш/. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Breastmilk Storage Bags (20 pcs) crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-983579",
    "sku": "HS-983579",
    "name": {
      "mn": "Тагтай хоолны сав",
      "en": "Silicone Food Storage Bowl with Lid"
    },
    "category": "first-solids",
    "categories": [
      "first-solids",
      "self-feeding"
    ],
    "priceMnt": 63000,
    "image": "https://cdn.zochil.shop/6a798c89-2ae4-496f-b7f6-0120710ff49f.png",
    "gallery": [
      "https://cdn.zochil.shop/6a798c89-2ae4-496f-b7f6-0120710ff49f.png",
      "https://cdn.zochil.shop/c36f6b57-e607-477d-81f5-bbc90cbce9e9.png",
      "https://cdn.zochil.shop/722cfeeb-99fe-449c-badd-22bab8fb8519.png",
      "https://cdn.zochil.shop/3b0dd218-ed61-4bb4-b59b-486a12653707.png"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Тагтай хоолны сав. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Silicone Food Storage Bowl with Lid crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-975357",
    "sku": "HS-975357",
    "name": {
      "mn": "Амны арчилгааны сойзны иж бүрдэл",
      "en": "Baby Oral Care Brush Set"
    },
    "category": "teething",
    "categories": [
      "teething"
    ],
    "priceMnt": 42000,
    "image": "https://cdn.zochil.shop/86b62687-d068-44ba-898f-c1f1ef9bef62.png",
    "gallery": [
      "https://cdn.zochil.shop/86b62687-d068-44ba-898f-c1f1ef9bef62.png",
      "https://cdn.zochil.shop/489fa39c-ca5f-4676-8c98-a330695e1462.png",
      "https://cdn.zochil.shop/82424d85-0d75-4a91-8885-c24498d8347a.png",
      "https://cdn.zochil.shop/f7f41a11-8977-459d-9ccd-e6da317d8de5.png"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Амны арчилгааны сойзны иж бүрдэл. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Baby Oral Care Brush Set crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-975352",
    "sku": "HS-975352",
    "name": {
      "mn": "Хүүхдийн шажигнуур тоглоомын иж бүрдэл",
      "en": "Baby Sensory Rattle Toy Set"
    },
    "category": "toys",
    "categories": [
      "toys",
      "newborn"
    ],
    "priceMnt": 145000,
    "originalPriceMnt": 175000,
    "image": "https://cdn.zochil.shop/5f534c80-c14a-44cb-afff-f960bfe1800a.jpg",
    "gallery": [
      "https://cdn.zochil.shop/5f534c80-c14a-44cb-afff-f960bfe1800a.jpg",
      "https://cdn.zochil.shop/699d0426-e667-4f57-9e43-98472b200eb1.png",
      "https://cdn.zochil.shop/1fd1f3f9-a14e-42f6-9bc9-6867c2c00338.png",
      "https://cdn.zochil.shop/b3f281c7-176f-4693-9fc5-5eda206d833b.jpg",
      "https://cdn.zochil.shop/9341151e-9d48-4a84-b9e3-3034ee956906.jpg"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Хүүхдийн шажигнуур тоглоомын иж бүрдэл. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Baby Sensory Rattle Toy Set crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-565885",
    "sku": "HS-565885",
    "name": {
      "mn": "Тансаг хээтэй хоолны иж бүрдэл",
      "en": "Luxury Pattern Silicone Feeding Set"
    },
    "category": "first-solids",
    "categories": [
      "first-solids"
    ],
    "priceMnt": 140000,
    "originalPriceMnt": 168000,
    "image": "https://cdn.zochil.shop/28db0574-ca77-439a-a590-8030b04bed0a.png",
    "gallery": [
      "https://cdn.zochil.shop/28db0574-ca77-439a-a590-8030b04bed0a.png",
      "https://cdn.zochil.shop/db1807cf-e550-4ea0-8b8b-e49bc9afb4b3.png",
      "https://cdn.zochil.shop/dca62770-8628-4948-b406-a594cbfe3e5f.jpg",
      "https://cdn.zochil.shop/4e06a2f8-a225-4fc9-b2fd-eec5cb00327d.jpg",
      "https://cdn.zochil.shop/e5557ab3-1b8a-475e-a2dc-49e9edc543d6.jpg"
    ],
    "bestseller": false,
    "inStock": false,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Тансаг хээтэй хоолны иж бүрдэл. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Luxury Pattern Silicone Feeding Set crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-548586",
    "sku": "HS-548586",
    "name": {
      "mn": "Анхны хоолны халбаганы иж бүрдэл",
      "en": "First Stage Soft Feeding Spoon Set"
    },
    "category": "first-solids",
    "categories": [
      "first-solids"
    ],
    "priceMnt": 50000,
    "image": "https://cdn.zochil.shop/07058bf1-e168-42dd-8b8a-696f1baa514c.jpg",
    "gallery": [
      "https://cdn.zochil.shop/07058bf1-e168-42dd-8b8a-696f1baa514c.jpg",
      "https://cdn.zochil.shop/566bee2e-a324-481e-bb02-8421799c2bda.jpg",
      "https://cdn.zochil.shop/be19eb56-28f8-49cc-b433-dc84e646c24f.png",
      "https://cdn.zochil.shop/4017e2c4-0a17-4e10-83f9-ecb6ae72cb63.png",
      "https://cdn.zochil.shop/ecafdebd-b2de-4b62-a427-0c756d18afcb.png",
      "https://cdn.zochil.shop/ef34de8a-7e0f-46f6-a574-cd0d632314a7.jpg"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Анхны хоолны халбаганы иж бүрдэл. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE First Stage Soft Feeding Spoon Set crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-542876",
    "sku": "HS-542876",
    "name": {
      "mn": "Хуруугаа хөхөхөөс сэргийлсэн шүдлэгч",
      "en": "Thumb-Sucking Prevention Silicone Teether"
    },
    "category": "toys",
    "categories": [
      "toys",
      "teething"
    ],
    "priceMnt": 52000,
    "image": "https://cdn.zochil.shop/de4779e8-053a-49f5-983e-1e2d266b4c0a.png",
    "gallery": [
      "https://cdn.zochil.shop/de4779e8-053a-49f5-983e-1e2d266b4c0a.png",
      "https://cdn.zochil.shop/0468f613-3ece-405b-8c98-a6e45ea80b0d.png",
      "https://cdn.zochil.shop/19d67c62-8114-4765-87dd-ba02a37b6915.png",
      "https://cdn.zochil.shop/7febeee2-eeb5-4fe2-8b7b-d58fb0d164d5.png"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Хуруугаа хөхөхөөс сэргийлсэн шүдлэгч. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Thumb-Sucking Prevention Silicone Teether crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-533492",
    "sku": "HS-533492",
    "name": {
      "mn": "Өдөр болон шөнийн соосог",
      "en": "Day & Night Silicone Pacifier Set"
    },
    "category": "newborn",
    "categories": [
      "newborn"
    ],
    "priceMnt": 53000,
    "originalPriceMnt": 64000,
    "image": "https://cdn.zochil.shop/ca263227-26e8-4822-ae3f-c5db45c27e3c.jpg",
    "gallery": [
      "https://cdn.zochil.shop/ca263227-26e8-4822-ae3f-c5db45c27e3c.jpg",
      "https://cdn.zochil.shop/ce3b3ee5-faa8-4048-8ccf-cc0740c218f2.jpg",
      "https://cdn.zochil.shop/01fbcbd2-08b4-4820-b024-6955d4c2e104.png",
      "https://cdn.zochil.shop/c2470a38-a349-4540-89fb-a8fa6809f40f.png",
      "https://cdn.zochil.shop/2f90add5-2773-4e3e-a757-88b5caf2e7a4.png",
      "https://cdn.zochil.shop/cd8b1ead-8ccc-49be-b117-a4c5465ecd2f.png"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Өдөр болон шөнийн соосог. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Day & Night Silicone Pacifier Set crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-533491",
    "sku": "HS-533491",
    "name": {
      "mn": "Puppy teether",
      "en": "Puppy Silicone Teether"
    },
    "category": "toys",
    "categories": [
      "toys",
      "teething"
    ],
    "priceMnt": 45000,
    "image": "https://cdn.zochil.shop/a3506474-5a9c-4ce9-bbf3-785ff002b423.png",
    "gallery": [
      "https://cdn.zochil.shop/a3506474-5a9c-4ce9-bbf3-785ff002b423.png",
      "https://cdn.zochil.shop/b1703c92-1959-4854-8e63-6181c6c71a3e.jpg",
      "https://cdn.zochil.shop/f81576d0-1e25-4f1d-9e3d-93759ddd4fa7.jpg",
      "https://cdn.zochil.shop/9b97ce6a-b7ae-4647-b094-ee0fb27a3f6e.jpg"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Puppy teether. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Puppy Silicone Teether crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-533488",
    "sku": "HS-533488",
    "name": {
      "mn": "Хоолны олон үйлдэлт сандал",
      "en": "Multifunctional Baby High Chair"
    },
    "category": "high-chairs",
    "categories": [
      "high-chairs",
      "first-solids"
    ],
    "priceMnt": 595000,
    "originalPriceMnt": 695000,
    "image": "https://cdn.zochil.shop/773f042a-971a-4943-b544-430f2299a383.jpg",
    "gallery": [
      "https://cdn.zochil.shop/773f042a-971a-4943-b544-430f2299a383.jpg",
      "https://cdn.zochil.shop/b763abe4-8f5b-4a72-8a87-b8f6354f5135.jpg",
      "https://cdn.zochil.shop/0185ca95-2414-4623-87bd-69d4ea025601.jpg",
      "https://cdn.zochil.shop/40a6d140-587e-40b0-b854-74d11fd6b943.jpg",
      "https://cdn.zochil.shop/46f063ab-8c6c-4561-867a-36e3db5a822b.jpg",
      "https://cdn.zochil.shop/54f5ccbe-dc26-457e-b0a8-5ca6825ab4af.png"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Хоолны олон үйлдэлт сандал. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Multifunctional Baby High Chair crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-533478",
    "sku": "HS-533478",
    "name": {
      "mn": "Халбага сэрээний сэт",
      "en": "Ergonomic Toddler Spoon & Fork Set"
    },
    "category": "self-feeding",
    "categories": [
      "self-feeding"
    ],
    "priceMnt": 36000,
    "image": "https://cdn.zochil.shop/68f41f23-7220-41d9-89ff-81de1a93876f.jpg",
    "gallery": [
      "https://cdn.zochil.shop/68f41f23-7220-41d9-89ff-81de1a93876f.jpg",
      "https://cdn.zochil.shop/e41c99a4-3a1b-4e1d-a732-20c7b2c38d50.jpg",
      "https://cdn.zochil.shop/5f5d2edc-b9d0-4729-ade9-7a7c51e34a33.jpg",
      "https://cdn.zochil.shop/da9f9aee-b965-48a9-baae-d39e5d1f1418.jpg",
      "https://cdn.zochil.shop/b90f3aef-fff7-4016-bd7a-a0f57ae11408.jpg",
      "https://cdn.zochil.shop/e7b48cfa-a225-41ee-a0d4-e17bd3fa626a.jpg"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Халбага сэрээний сэт. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Ergonomic Toddler Spoon & Fork Set crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-533475",
    "sku": "HS-533475",
    "name": {
      "mn": "Galaxy teether",
      "en": "Galaxy Sensory Silicone Teether"
    },
    "category": "toys",
    "categories": [
      "toys",
      "teething"
    ],
    "priceMnt": 88000,
    "originalPriceMnt": 105000,
    "image": "https://cdn.zochil.shop/b7a18978-b530-4ef1-a1fa-9e9b9e72e647.png",
    "gallery": [
      "https://cdn.zochil.shop/b7a18978-b530-4ef1-a1fa-9e9b9e72e647.png",
      "https://cdn.zochil.shop/efa9d11f-be8a-4577-9835-12da2ad49622.jpg",
      "https://cdn.zochil.shop/59be9a5b-6222-4604-a1f5-9789f739ea83.png",
      "https://cdn.zochil.shop/62bd9ad1-7347-4c99-b7b0-5e40f08926ad.png"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Galaxy teether. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Galaxy Sensory Silicone Teether crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-533471",
    "sku": "HS-533471",
    "name": {
      "mn": "Энгэрэвч",
      "en": "Waterproof Silicone Catch-All Bib"
    },
    "category": "first-solids",
    "categories": [
      "first-solids",
      "self-feeding"
    ],
    "priceMnt": 26000,
    "image": "https://cdn.zochil.shop/ca185df8-bc09-4e71-aedb-77f807385aa3.png",
    "gallery": [
      "https://cdn.zochil.shop/ca185df8-bc09-4e71-aedb-77f807385aa3.png",
      "https://cdn.zochil.shop/22cc847a-6677-4da0-b1b4-5435d024334d.png",
      "https://cdn.zochil.shop/017a7e00-d17c-4e82-aa94-f467f5cd0719.png",
      "https://cdn.zochil.shop/070b5e99-8a5b-435a-93a9-3b4708750bb3.png",
      "https://cdn.zochil.shop/e713fb63-c6a1-4099-aa65-fb615b434627.png",
      "https://cdn.zochil.shop/5eb2b57a-6760-412c-8214-b40320381c69.png"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Энгэрэвч. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Waterproof Silicone Catch-All Bib crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-532706",
    "sku": "HS-532706",
    "name": {
      "mn": "Нэмэлт оосор",
      "en": "Silicone Pacifier & Teether Strap"
    },
    "category": "teething",
    "categories": [
      "teething",
      "accessories",
      "newborn"
    ],
    "priceMnt": 9000,
    "image": "https://cdn.zochil.shop/d0376fa9-0848-4bfe-a9d6-cc5f99b40723.jpg",
    "gallery": [
      "https://cdn.zochil.shop/d0376fa9-0848-4bfe-a9d6-cc5f99b40723.jpg",
      "https://cdn.zochil.shop/8a00332f-3f80-4303-8ac7-ff3eff7a95dc.jpg",
      "https://cdn.zochil.shop/58a06d82-610e-47dc-89db-7c0bfca76dc4.png"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Нэмэлт оосор. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Silicone Pacifier & Teether Strap crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-532702",
    "sku": "HS-532702",
    "name": {
      "mn": "Ууж сурах аяганы запас толгой",
      "en": "Dental Care Cup Replacement Spout"
    },
    "category": "accessories",
    "categories": [
      "accessories",
      "first-solids",
      "self-feeding"
    ],
    "priceMnt": 23000,
    "image": "https://cdn.zochil.shop/5677fdeb-45da-44df-9882-1b5cac3f91a5.png",
    "gallery": [
      "https://cdn.zochil.shop/5677fdeb-45da-44df-9882-1b5cac3f91a5.png",
      "https://cdn.zochil.shop/c30e8a79-de5f-42dc-9b52-d570552b9d2e.jpg",
      "https://cdn.zochil.shop/a0ee16f5-d59e-4cb4-8aec-01284beb3f1e.jpg"
    ],
    "bestseller": false,
    "inStock": false,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Ууж сурах аяганы запас толгой. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Dental Care Cup Replacement Spout crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-532675",
    "sku": "HS-532675",
    "name": {
      "mn": "Ууж сурах аяганы запас+цэвэрлэгч",
      "en": "Sippy Cup Replacement Straw + Cleaning Brush"
    },
    "category": "self-feeding",
    "categories": [
      "self-feeding",
      "accessories",
      "first-solids"
    ],
    "priceMnt": 11000,
    "image": "https://cdn.zochil.shop/42899b62-673d-4f8c-b6d8-0b5e62acfcd4.png",
    "gallery": [
      "https://cdn.zochil.shop/42899b62-673d-4f8c-b6d8-0b5e62acfcd4.png",
      "https://cdn.zochil.shop/10b277a4-d5bf-4c95-bdfb-da5beca463a7.jpg"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Ууж сурах аяганы запас+цэвэрлэгч. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Sippy Cup Replacement Straw + Cleaning Brush crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-532658",
    "sku": "HS-532658",
    "name": {
      "mn": "Угжны толгой /2ш/",
      "en": "Anti-Colic Bottle Replacement Nipples (2 pcs)"
    },
    "category": "newborn",
    "categories": [
      "newborn",
      "accessories"
    ],
    "priceMnt": 38000,
    "image": "https://cdn.zochil.shop/ab0c28a7-c022-47fe-8070-464925989c40.png",
    "gallery": [
      "https://cdn.zochil.shop/ab0c28a7-c022-47fe-8070-464925989c40.png",
      "https://cdn.zochil.shop/d963a7cd-1881-48f8-9974-336ade7380c3.jpg"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Угжны толгой /2ш/. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Anti-Colic Bottle Replacement Nipples (2 pcs) crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  },
  {
    "id": "hs-532656",
    "sku": "HS-532656",
    "name": {
      "mn": "Угжны таг",
      "en": "Wide-Neck Silicone Bottle Protective Cap"
    },
    "category": "accessories",
    "categories": [
      "accessories",
      "newborn"
    ],
    "priceMnt": 15000,
    "image": "https://cdn.zochil.shop/b39c4fba-79f3-4b73-a059-cdeaa0a0c599.png",
    "gallery": [
      "https://cdn.zochil.shop/b39c4fba-79f3-4b73-a059-cdeaa0a0c599.png",
      "https://cdn.zochil.shop/416243f4-871a-4b1f-8511-6c80b7329044.jpg",
      "https://cdn.zochil.shop/c04d37a4-4103-4f3e-a66a-e50f95be5f10.png",
      "https://cdn.zochil.shop/4f3524d6-d1c9-46a5-9a02-6d16bfdff4ae.png",
      "https://cdn.zochil.shop/0385b525-4151-4e32-b741-8db6c6dade28.png",
      "https://cdn.zochil.shop/2cec8b3d-b279-43c5-aee2-be1d86c303b2.png"
    ],
    "bestseller": false,
    "inStock": true,
    "description": {
      "mn": "АНУ-ын HEORSHE брэндийн 100% хүнсний зориулалттай BPA-free силикон Угжны таг. Хүүхдийн аюулгүй байдал, эрүүл өсөлтөд зориулагдсан албан ёсны бүтээгдэхүүн.",
      "en": "Official US HEORSHE Wide-Neck Silicone Bottle Protective Cap crafted from 100% food-grade, BPA-free silicone. Designed for safe, comfortable, and hygienic everyday baby care."
    },
    "highlights": {
      "mn": [
        "100% хүнсний зориулалттай BPA-free силикон",
        "АНУ-ын HEORSHE брэндийн албан ёсны баталгаа",
        "УБ хотын 4 салбар + Эрдэнэт салбараас авах боломжтой"
      ],
      "en": [
        "100% food-grade, BPA-free platinum silicone",
        "Official US HEORSHE Mongolia authorized warranty",
        "Available for UB delivery or pickup at 5 branches"
      ]
    }
  }
];
