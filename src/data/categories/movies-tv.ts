import { color } from "@/lib/design/tokens";
import { defineCategory } from "../types";

export default defineCategory({
  id: "movies-tv",
  name: "Movies & TV",
  blurb: "Lights, camera, charades",
  sleeve: { bg: color.purple, ink: color.lavender, text: color.mustard, pattern: "sunburst" },
  illo: "clapper",
  words: {
    easy: [
      "SpongeBob", "Jurassic Park", "Titanic", "Frozen", "Shrek", "Star Wars", "The Lion King", "Toy Story",
      "Harry Potter", "Spider-Man", "Finding Nemo", "The Simpsons", "Friends", "Batman", "Home Alone",
      "Jaws", "Ghostbusters", "Scooby-Doo", "The Wizard of Oz", "Cars", "Minions", "Barbie", "Superman",
      "Sesame Street", "Pokémon",
    ],
    medium: [
      "Back to the Future", "The Office", "Stranger Things", "The Matrix", "Grease", "Mean Girls", "Rocky",
      "Breaking Bad", "Game of Thrones", "Pulp Fiction", "Forrest Gump", "Top Gun", "Ted Lasso", "Squid Game",
      "The Godfather", "Indiana Jones", "Wednesday", "Ratatouille", "The Princess Bride", "Dirty Dancing",
      "Ferris Bueller's Day Off", "Napoleon Dynamite", "Seinfeld", "Twilight", "The Hunger Games",
    ],
    hard: [
      "Fight Club", "The Big Lebowski", "Inception", "Twin Peaks", "Fargo", "Everything Everywhere All at Once",
      "Mad Men", "Arrested Development", "Casablanca", "Psycho", "A Clockwork Orange", "Groundhog Day",
      "The Shining", "Spirited Away", "Blade Runner", "Taxi Driver", "The Sopranos", "Saturday Night Fever",
      "Easy Rider", "Yellowstone", "Succession", "The Bear", "Severance", "Oppenheimer", "Willy Wonka",
    ],
  },
});
