import { color } from "@/lib/design/tokens";
import { defineCategory } from "../types";

export default defineCategory({
  id: "food-drinks",
  name: "Food & Drinks",
  blurb: "Snack attack",
  sleeve: { bg: color.orange, ink: color.mustard, text: color.cream, pattern: "checker" },
  illo: "pizza",
  words: {
    easy: [
      "Pineapple Pizza", "Hot Dog", "Spaghetti", "Taco", "Pancakes", "Ice Cream", "Popcorn", "Cheeseburger",
      "French Fries", "Banana", "Watermelon", "Cupcake", "Lemonade", "Hot Chocolate", "Sushi", "Donut",
      "Peanut Butter", "Birthday Cake", "Corn on the Cob", "Cereal", "Milkshake", "Pickle", "Bubble Gum",
      "Chocolate Chip Cookie", "Grilled Cheese",
    ],
    medium: [
      "Fondue", "Avocado Toast", "Ramen", "Burrito", "Lasagna", "Pad Thai", "Fortune Cookie", "Cotton Candy",
      "Jell-O", "Meatloaf", "Nachos", "S'mores", "Smoothie", "Corn Dog", "Bubble Tea", "Croissant",
      "Pumpkin Spice Latte", "Deviled Eggs", "Fish and Chips", "Caesar Salad", "Root Beer Float",
      "Pretzel", "Waffle", "Chicken Nuggets", "Hot Sauce",
    ],
    hard: [
      "Baked Alaska", "Beef Wellington", "Shakshuka", "Charcuterie Board", "Kombucha", "Escargot",
      "Bouillabaisse", "Tiramisu", "Pho", "Kimchi", "Ceviche", "Gazpacho", "Jambalaya", "Haggis",
      "Crème Brûlée", "Tofu", "Matcha", "Espresso Martini", "Pineapple Upside-Down Cake", "Spam",
      "Ambrosia Salad", "Tater Tot Casserole", "Sourdough Starter", "Durian", "Tang",
    ],
  },
});
