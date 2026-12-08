import { color } from "@/lib/design/tokens";
import { defineCategory } from "../types";

export default defineCategory({
  id: "animals",
  name: "Animals",
  blurb: "Flap, waddle, roar",
  sleeve: { bg: color.teal, ink: color.mustard, text: color.cream, pattern: "waves" },
  illo: "paw",
  words: {
    easy: [
      "Elephant", "Giraffe", "Penguin", "Kangaroo", "Monkey", "Lion", "Shark", "Dolphin", "Snake", "Frog",
      "Chicken", "Cow", "Pig", "Horse", "Rabbit", "Bear", "Duck", "Cat", "Dog", "Owl", "Butterfly", "Crab",
      "Turtle", "Zebra", "Octopus",
    ],
    medium: [
      "Flamingo", "Platypus", "Sloth", "Chameleon", "Peacock", "Hedgehog", "Seagull", "Jellyfish",
      "Porcupine", "Koala", "Llama", "Raccoon", "Seahorse", "Woodpecker", "Hammerhead Shark", "Hippo",
      "Armadillo", "Pufferfish", "Walrus", "Gorilla", "Bat", "Moose", "Skunk", "Hummingbird", "Lobster",
    ],
    hard: [
      "Axolotl", "Narwhal", "Capybara", "Pangolin", "Okapi", "Tapir", "Manatee", "Wombat", "Blobfish",
      "Mantis Shrimp", "Lemur", "Aardvark", "Komodo Dragon", "Naked Mole Rat", "Quokka", "Meerkat",
      "Praying Mantis", "Stick Insect", "Anglerfish", "Dung Beetle", "Tasmanian Devil", "Albatross",
      "Wildebeest", "Sea Cucumber", "Firefly",
    ],
  },
});
