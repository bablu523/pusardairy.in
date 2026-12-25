export interface Product {
  id: number;
  name: string;
  hindiName: string;
  category: string;
  unit: string;
  price: number;
  image: string;
  badge: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Shuddh Desi Cow Milk",
    hindiName: "ताज़ा गाय का दूध",
    category: "Daily Fresh",
    unit: "1 Litre",
    price: 60,
    image: "/images/products/cow-milk.png",
    badge: "Morning & Evening Fresh",
    description: "Seedha hamare farm se bina kisi milawat ke taaza aur paushtik gay ka doodh."
  },
  {
    id: 2,
    name: "Gaon Ka Malai Dahi",
    hindiName: "गाढ़ा मलाई दही",
    category: "Daily Fresh",
    unit: "500 Gram",
    price: 50,
    image: "/images/products/fresh-dahi.png",
    badge: "Thick & Creamy",
    description: "Mitti ke bartan jaisa swad, bina kisi powder ya chemical ke jamaya gaya shuddh dahi."
  },
  {
    id: 3,
    name: "Soft Malai Paneer",
    hindiName: "ताज़ा मलाई पनीर",
    category: "Daily Fresh",
    unit: "250 Gram",
    price: 95,
    image: "/images/products/malai-paneer.png",
    badge: "100% Milk Paneer",
    description: "Shuddh doodh se bana naram aur taaza paneer, shaadi-party aur ghar ke khane ke liye best."
  },
  {
    id: 4,
    name: "Traditional Desi Peda",
    hindiName: "शुद्ध खोया पेड़ा",
    category: "Sweets",
    unit: "250 Gram",
    price: 120,
    image: "/images/products/desi-peda.png",
    badge: "Pure Khoya",
    description: "Dheemi aanch par bhune hue shuddh khoye aur elaichi se bana paramparik mithai."
  },
  {
    id: 5,
    name: "Shuddh Bilona Cow Ghee",
    hindiName: "शुद्ध देसी घी",
    category: "Pure Ghee",
    unit: "500 ml (Glass Jar)",
    price: 450,
    image: "/images/products/desi-ghee.png",
    badge: "Danedar & Aromatic",
    description: "Dahi math kar paramparik tarike se banaya gaya khushbudar aur danedar desi ghee."
  }
];
