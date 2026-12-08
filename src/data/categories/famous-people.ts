import { color } from "@/lib/design/tokens";
import { defineCategory } from "../types";

export default defineCategory({
  id: "famous-people",
  name: "Famous People",
  blurb: "Legends of the history books",
  sleeve: { bg: color.tealDeep, ink: color.orange, text: color.cream, pattern: "stripes" },
  illo: "bust",
  words: {
    easy: [
      "Albert Einstein", "Abraham Lincoln", "George Washington", "Cleopatra", "Napoleon", "Santa Claus",
      "Shakespeare", "Christopher Columbus", "Leonardo da Vinci", "Mozart", "Martin Luther King Jr.",
      "Neil Armstrong", "Thomas Edison", "Pablo Picasso", "Walt Disney", "Marilyn Monroe", "Charlie Chaplin",
      "Julius Caesar", "Isaac Newton", "Amelia Earhart", "Bruce Lee", "Queen Elizabeth II", "Frida Kahlo",
      "Steve Jobs", "Benjamin Franklin",
    ],
    medium: [
      "Marie Curie", "Rosa Parks", "Vincent van Gogh", "Galileo", "Harriet Tubman", "Gandhi",
      "Winston Churchill", "Joan of Arc", "Houdini", "Sigmund Freud", "Charles Darwin", "Beethoven",
      "Andy Warhol", "Audrey Hepburn", "Nelson Mandela", "The Wright Brothers", "King Tut", "Genghis Khan",
      "Florence Nightingale", "Mark Twain", "Jane Austen", "Bill Gates", "Elon Musk", "Edgar Allan Poe",
      "Marco Polo",
    ],
    hard: [
      "Nikola Tesla", "Ada Lovelace", "Salvador Dalí", "Marie Antoinette", "Rasputin", "Catherine the Great",
      "Socrates", "Confucius", "Hippocrates", "Archimedes", "Michelangelo", "Johannes Gutenberg",
      "Alexander the Great", "Attila the Hun", "Ernest Hemingway", "Georgia O'Keeffe", "Timothy Leary",
      "Jane Goodall", "Carl Sagan", "Stephen Hawking", "Alan Turing", "Grace Hopper", "Mother Teresa",
      "Paul Revere", "Lewis and Clark",
    ],
  },
});
