import { color } from "@/lib/design/tokens";
import { defineCategory } from "../types";

export default defineCategory({
  id: "video-games",
  name: "Video Games",
  blurb: "Insert coin to continue",
  sleeve: { bg: color.brown, ink: color.pink, text: color.mustard, pattern: "dots" },
  illo: "joystick",
  words: {
    easy: [
      "Mario", "Pac-Man", "Tetris", "Minecraft", "Fortnite", "Sonic", "Pikachu", "Zelda", "Donkey Kong",
      "Roblox", "Angry Birds", "Candy Crush", "Mario Kart", "Animal Crossing", "Space Invaders",
      "Call of Duty", "Kirby", "Yoshi", "Among Us", "Pong", "Wii Sports", "Just Dance", "Guitar Hero",
      "The Sims", "Game Over",
    ],
    medium: [
      "Grand Theft Auto", "Street Fighter", "Mortal Kombat", "Halo", "Frogger", "Galaga", "Luigi",
      "Bowser", "Princess Peach", "Lara Croft", "Master Chief", "Overwatch", "Fall Guys", "Stardew Valley",
      "Rocket League", "Super Smash Bros.", "Crash Bandicoot", "Duck Hunt", "Pokémon Go", "Dance Dance Revolution",
      "Final Fantasy", "Wordle", "Boss Fight", "Speedrun", "Respawn",
    ],
    hard: [
      "Q*bert", "Dig Dug", "Centipede", "Asteroids", "Oregon Trail", "Myst", "Katamari Damacy", "Portal",
      "Elden Ring", "Dark Souls", "Hollow Knight", "Undertale", "Baldur's Gate", "Cuphead", "Untitled Goose Game",
      "Metroid", "Earthbound", "BioShock", "Goldeneye 007", "Konami Code", "Joystick", "Cartridge",
      "Lag", "Easter Egg", "Glitch",
    ],
  },
});
