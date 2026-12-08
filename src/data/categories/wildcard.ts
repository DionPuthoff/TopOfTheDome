import { color } from "@/lib/design/tokens";
import { defineCategory } from "../types";

export default defineCategory({
  id: "wildcard",
  name: "Wildcard",
  blurb: "Anything goes, baby",
  sleeve: { bg: color.mustard, ink: color.pink, text: color.tealDeep, pattern: "sunburst" },
  illo: "dice",
  words: {
    easy: [
      "Brain Freeze", "Pillow Fight", "Doing the Worm", "Sneezing", "Hiccups", "Group Hug", "High Five",
      "Moonwalk", "Thumb War", "Belly Flop", "Sleepwalking", "Snoring", "Cannonball", "Tickle Fight",
      "Piggyback Ride", "Stubbed Toe", "Bad Hair Day", "Tantrum", "Yawning", "Cartwheel", "Peekaboo",
      "Freeze Tag", "Hide and Seek", "Bubble Bath", "Sunburn",
    ],
    medium: [
      "Awkward Silence", "Dad Joke", "Monday Morning", "Midlife Crisis", "Food Coma", "Road Rage",
      "Walk of Shame", "Spring Cleaning", "Blind Date", "Fake Laugh", "Photo Booth", "Conga Line",
      "Limbo", "Flash Mob", "Stage Dive", "Slow Clap", "Dance Battle", "Trust Fall", "Wardrobe Malfunction",
      "Brain Fart", "Pins and Needles", "Butterflies in Your Stomach", "Déjà Vu", "Speed Dating",
      "Secret Handshake",
    ],
    hard: [
      "Existential Crisis", "Fourth Wall", "Butterfly Effect", "Murphy's Law", "Placebo Effect",
      "Mansplaining", "Imposter Syndrome", "Cabin Fever", "Lucid Dreaming", "Sleep Paralysis",
      "Groundhog Day Feeling", "Writer's Block", "Stage Fright", "Peer Pressure", "Spirit Animal",
      "Aura Reading", "Mood Swing", "Far Out", "Groovy", "Flower Power", "Peace Sign", "Tie-Dye",
      "Lava Lamp Trance", "Bell-Bottoms", "Afro Pick",
    ],
  },
});
