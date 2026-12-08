import { color } from "@/lib/design/tokens";
import { defineCategory } from "../types";

export default defineCategory({
  id: "celebrities",
  name: "Celebrities",
  blurb: "Stars, starlets & red carpets",
  sleeve: { bg: color.mustard, ink: color.orange, text: color.brown, pattern: "dots" },
  illo: "sunglasses",
  words: {
    easy: [
      "Oprah", "Kim Kardashian", "Dwayne 'The Rock' Johnson", "Tom Cruise", "Will Smith", "Jennifer Lopez",
      "Leonardo DiCaprio", "Brad Pitt", "Zendaya", "Keanu Reeves", "Jackie Chan", "Selena Gomez",
      "Ryan Reynolds", "Jennifer Aniston", "Morgan Freeman", "Arnold Schwarzenegger", "Martha Stewart",
      "Gordon Ramsay", "MrBeast", "Kevin Hart", "Tom Hanks", "Margot Robbie", "Jack Black", "Pedro Pascal",
      "Paris Hilton",
    ],
    medium: [
      "Meryl Streep", "Timothée Chalamet", "Nicolas Cage", "Jeff Goldblum", "Danny DeVito", "Bill Murray",
      "Cher", "Betty White", "Samuel L. Jackson", "Ryan Gosling", "Emma Stone", "Florence Pugh",
      "Jason Momoa", "Kylie Jenner", "Guy Fieri", "Bob Ross", "Steve Irwin", "Jim Carrey", "Will Ferrell",
      "Sandra Bullock", "Hugh Jackman", "Anya Taylor-Joy", "Tom Holland", "Keke Palmer", "Jennifer Coolidge",
    ],
    hard: [
      "Christopher Walken", "Tilda Swinton", "Willem Dafoe", "Steve Buscemi", "Frances McDormand",
      "Bill Nye", "Martin Scorsese", "Quentin Tarantino", "Wes Anderson", "Greta Gerwig", "Jeff Bridges",
      "Goldie Hawn", "Farrah Fawcett", "Burt Reynolds", "Diane Keaton", "Jack Nicholson", "Liza Minnelli",
      "Pam Grier", "Shelley Duvall", "Ozzy Osbourne", "Flavor Flav", "RuPaul", "Ina Garten",
      "Anthony Bourdain", "Mr. T",
    ],
  },
});
