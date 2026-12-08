import { color } from "@/lib/design/tokens";
import { defineCategory } from "../types";

export default defineCategory({
  id: "random-objects",
  name: "Random Objects",
  blurb: "Stuff. Things. Doodads.",
  sleeve: { bg: color.cream, ink: color.rose, text: color.tealDeep, pattern: "checker" },
  illo: "lamp",
  words: {
    easy: [
      "Toothbrush", "Umbrella", "Scissors", "Hairdryer", "Toaster", "Ladder", "Pillow", "Flashlight",
      "Sunglasses", "Backpack", "Remote Control", "Balloon", "Candle", "Clock", "Hammer", "Mirror",
      "Spoon", "Socks", "Bicycle", "Teddy Bear", "Shopping Cart", "Doorbell", "Light Bulb", "Trampoline",
      "Fire Extinguisher",
    ],
    medium: [
      "Lava Lamp", "Disco Ball", "Rubber Duck", "Snow Globe", "Typewriter", "Magic 8 Ball", "Lawn Flamingo",
      "Whoopee Cushion", "Rubik's Cube", "Fidget Spinner", "Slinky", "Bean Bag Chair", "Waterbed",
      "Mood Ring", "Pogo Stick", "Walkie-Talkie", "Stapler", "Plunger", "Cuckoo Clock", "Accordion",
      "Garden Gnome", "Etch A Sketch", "Roomba", "Selfie Stick", "Yo-Yo",
    ],
    hard: [
      "Rotary Phone", "Cassette Tape", "Floppy Disk", "Pager", "Lazy Susan", "Abacus", "Metronome",
      "Kaleidoscope", "Spirograph", "Bonsai Tree", "Hourglass", "Sextant", "Gramophone", "Chandelier",
      "Shag Carpet", "Fondue Pot", "Macramé Plant Hanger", "Beaded Curtain", "Tamagotchi", "View-Master",
      "Butter Churn", "Bubble Wrap", "Paper Shredder", "Label Maker", "Fuzzy Dice",
    ],
  },
});
