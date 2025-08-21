// backend/data/products.js

const products = [
  {
    name: 'Wireless Mouse',
    description: 'Ergonomic 2.4GHz wireless mouse with silent clicks.',
    image: 'https://th.bing.com/th/id/OIP.dHkE_apNWS1GuKhU84qArgHaDw?w=340&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
    brand: 'Logitech',
    category: 'Accessories',
    price: 799,
    countInStock: 25,
    rating: 4.4,
    numReviews: 51
  },
  {
    name: "Stylish Sunglasses",
    description: "UV Protection, modern design, durable frame.",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS0E5Vih8GzMeHUgTqZu8FU3-REceM3-cjjnRBud9n7ID7NBu0pJci3Eauh-wejkq98z5YAxcbplQYKRGwqw8WxaZ4Rx-ItBTruTXE71740lII4quWRGGEU",
    brand: "FashionX",
    category: "Accessories",
    price: 499,
    countInStock: 20,
    rating: 4.7,
    numReviews: 120
  },
  {
    name: 'Noise-Cancelling Headphones',
    description: 'Over-ear ANC headphones, 30h battery life.',
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSH-L1wptEWh_pqtT02_z_3VR0N31W7Glad3erC8ElPv9Jk9UI4AwmPRhZ_LEp5r6FJyR5BTiMTh9R5ZI7I9bHOegW8d_3PrpB27t8j8gOx',
    brand: 'SoundX',
    category: 'Audio',
    price: 5999,
    countInStock: 10,
    rating: 4.5,
    numReviews: 120
  },
  {
    name: 'Smartphone',
    description: '6.5" display, 6GB RAM, 128GB storage.',
    image: 'https://cdn.beebom.com/mobile/vivo-t4-lite-front-and-back.png',
    brand: 'PhoneMax',
    category: 'Mobiles',
    price: 14999,
    countInStock: 18,
    rating: 4.3,
    numReviews: 240
  },
  {
    name: 'Fitness Band',
    description: 'Heart rate monitor, sleep tracking, 10-day battery.',
    image: 'https://www.vitsupp.in/wp-content/uploads/2016/02/Garmin-Vivosmart-Blue-Fitness-Band-1.jpg',
    brand: 'FitLife',
    category: 'Wearables',
    price: 1999,
    countInStock: 30,
    rating: 4.2,
    numReviews: 90
  },
  {
    name: 'USB-C Charger 30W',
    description: 'Fast PD charging for phones and tablets.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlPXv2fS1jeflxO5ZhHdK7NESdJt-fhzcFnA&s',
    brand: 'ChargeIt',
    category: 'Accessories',
    price: 1299,
    countInStock: 40,
    rating: 4.1,
    numReviews: 33
  }
];

module.exports = products;
