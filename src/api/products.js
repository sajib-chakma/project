// src/api/products.js

const vegetablesAndFruits = [
  // VEGETABLES (1–25)
  { id: 1, title: "Tomato", price: 1.99, category: "vegetable", image: "public/images/API/Tometo.jpeg", description: "Fresh red tomatoes" },
  { id: 2, title: "Potato", price: 0.99, category: "vegetable", image: "public/images/API/Potato.jpeg", description: "Farm fresh potatoes" },
  { id: 3, title: "Onion", price: 0.89, category: "vegetable", image: "public/images/API/Onion.jpeg", description: "Organic onions" },
  { id: 4, title: "Garlic", price: 1.29, category: "vegetable", image: "public/images/API/Garlic.jpeg", description: "Strong flavored garlic" },
  { id: 5, title: "Ginger", price: 1.49, category: "vegetable", image: "public/images/API/Ginger.jpeg", description: "Fresh ginger root" },
  { id: 6, title: "Green Chili", price: 0.79, category: "vegetable", image: "public/images/API/Green Chili.jpeg", description: "Spicy green chili" },
  { id: 7, title: "Red Chili", price: 0.89, category: "vegetable", image: "public/images/API/Red Chili.jpeg", description: "Hot red chili" },
  { id: 8, title: "Cabbage", price: 1.19, category: "vegetable", image: "public/images/API/Cabbage.jpeg", description: "Fresh green cabbage" },
  { id: 9, title: "Cauliflower", price: 1.59, category: "vegetable", image: "public/images/API/Cauliflower.jpeg", description: "White cauliflower" },
  { id: 10, title: "Broccoli", price: 2.49, category: "vegetable", image: "public/images/API/Broccoli.jpeg", description: "Healthy broccoli" },
  { id: 11, title: "Spinach", price: 1.29, category: "vegetable", image: "public/images/API/Spinach.jpeg", description: "Fresh spinach leaves" },
  { id: 12, title: "Lettuce", price: 1.49, category: "vegetable", image: "public/images/API/Lettuce.jpeg", description: "Green lettuce" },
  { id: 13, title: "Carrot", price: 1.09, category: "vegetable", image: "public/images/API/Carrot.jpeg", description: "Crunchy carrots" },
  { id: 14, title: "Beetroot", price: 1.19, category: "vegetable", image: "public/images/API/Beetroot.jpeg", description: "Fresh beetroot" },
  { id: 15, title: "Radish", price: 0.99, category: "vegetable", image: "public/images/API/Radish.jpeg", description: "Crispy radish" },
  { id: 16, title: "Turnip", price: 0.89, category: "vegetable", image: "public/images/API/Turnip.jpeg", description: "Fresh turnip" },
  { id: 17, title: "Pumpkin", price: 2.99, category: "vegetable", image: "public/images/API/Pumpkin.jpeg", description: "Sweet pumpkin" },
  { id: 18, title: "Bottle Gourd", price: 1.59, category: "vegetable", image: "public/images/API/BottleGourd.jpeg", description: "Healthy bottle gourd" },
  { id: 19, title: "Ridge Gourd", price: 1.69, category: "vegetable", image: "public/images/API/RidgeGourd.jpeg", description: "Fresh ridge gourd" },
  { id: 20, title: "Bitter Gourd", price: 1.79, category: "vegetable", image: "public/images/API/BitterGourd.jpeg", description: "Bitter gourd (Karela)" },
  { id: 21, title: "Okra (Lady Finger)", price: 1.49, category: "vegetable", image: "public/images/API/Okra.jpeg", description: "Fresh okra" },
  { id: 22, title: "Eggplant (Brinjal)", price: 1.39, category: "vegetable", image: "public/images/API/Eggplant.jpeg", description: "Purple eggplant" },
  { id: 23, title: "Green Peas", price: 1.89, category: "vegetable", image: "public/images/API/GreenPeas.jpeg", description: "Sweet green peas" },
  { id: 24, title: "French Beans", price: 1.59, category: "vegetable", image: "public/images/API/FrenchBeans.jpeg", description: "Fresh beans" },
  { id: 25, title: "Sweet Corn", price: 1.99, category: "vegetable", image: "public/images/API/SweetCorn.jpeg", description: "Sweet corn" },

  // 🍎 FRUITS (26–40)
  { id: 26, title: "Apple", price: 2.99, category: "fruit", image: "public/images/API/Apple.jpeg", description: "Red apples" },
  { id: 27, title: "Banana", price: 1.29, category: "fruit", image: "public/images/API/Banana.jpeg", description: "Fresh bananas" },
  { id: 28, title: "Orange", price: 2.49, category: "fruit", image: "public/images/API/Orange.jpeg", description: "Juicy oranges" },
  { id: 29, title: "Mango", price: 3.99, category: "fruit", image: "public/images/API/Mango.jpeg", description: "Sweet mangoes" },
  { id: 30, title: "Papaya", price: 2.29, category: "fruit", image: "public/images/API/Papaya.jpeg", description: "Ripe papaya" },
  { id: 31, title: "Pineapple", price: 3.49, category: "fruit", image: "public/images/API/Pineapple.jpeg", description: "Juicy pineapple" },
  { id: 32, title: "Watermelon", price: 5.99, category: "fruit", image: "public/images/API/Watermelon.jpeg", description: "Refreshing watermelon" },
  { id: 33, title: "Strawberry", price: 4.99, category: "fruit", image: "public/images/API/Strawberry.jpeg", description: "Fresh strawberries" },
  { id: 34, title: "Grapes", price: 3.99, category: "fruit", image: "public/images/API/Grapes.jpeg", description: "Sweet grapes" },
  { id: 35, title: "Pomegranate", price: 3.49, category: "fruit", image: "public/images/API/Pomegranate.jpeg", description: "Red pomegranate" },
  { id: 36, title: "Guava", price: 1.99, category: "fruit", image: "public/images/API/Guava.jpeg", description: "Fresh guava" },
  { id: 37, title: "Pear", price: 2.79, category: "fruit", image: "public/images/API/Pear.jpeg", description: "Juicy pear" },
  { id: 38, title: "Peach", price: 3.19, category: "fruit", image: "public/images/API/Peach.jpeg", description: "Sweet peach" },
  { id: 39, title: "Plum", price: 2.89, category: "fruit", image: "public/images/API/Plum.jpeg", description: "Fresh plum" },
  { id: 40, title: "Kiwi", price: 2.49, category: "fruit", image: "public/images/API/Kiwi.jpeg", description: "Green kiwi" },
];

// 🔍 Search API
export const searchProducts = (query) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        vegetablesAndFruits.filter(
          (item) =>
            item.title.toLowerCase().includes(query.toLowerCase()) ||
            item.category.toLowerCase().includes(query.toLowerCase())
        )
      );
    }, 400);
  });
};