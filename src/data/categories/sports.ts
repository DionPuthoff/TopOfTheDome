import { color } from "@/lib/design/tokens";
import { defineCategory } from "../types";

export default defineCategory({
  id: "sports",
  name: "Sports",
  blurb: "Game on, champ",
  sleeve: { bg: color.lavender, ink: color.purple, text: color.brown, pattern: "stripes" },
  illo: "ball",
  words: {
    easy: [
      "Basketball", "Soccer", "Football", "Baseball", "Tennis", "Golf", "Swimming", "Bowling", "Skateboarding",
      "Surfing", "Boxing", "Ice Skating", "Skiing", "Karate", "Hula Hoop", "Touchdown", "Home Run",
      "Slam Dunk", "Volleyball", "Hockey", "Ping Pong", "Cheerleader", "Referee", "Jump Rope", "Tug of War",
    ],
    medium: [
      "Michael Jordan", "Serena Williams", "LeBron James", "Simone Biles", "Tom Brady", "Usain Bolt",
      "Muhammad Ali", "Lionel Messi", "Tiger Woods", "Wayne Gretzky", "The Olympics", "Super Bowl",
      "Pole Vault", "Sumo Wrestling", "Roller Derby", "Water Polo", "Hat Trick", "Hail Mary", "Wimbledon",
      "Cristiano Ronaldo", "Rock Climbing", "Mountain Biking", "Fencing", "Archery", "Pickleball",
    ],
    hard: [
      "Curling", "Cricket", "Lacrosse", "Synchronized Swimming", "Decathlon", "Bobsled", "Jai Alai",
      "Caber Toss", "Cheese Rolling", "Hacky Sack", "Parkour", "Kabaddi", "Steeplechase", "Biathlon",
      "Shot Put", "Rhythmic Gymnastics", "Babe Ruth", "Pelé", "Billie Jean King", "Shohei Ohtani",
      "Caitlin Clark", "Tony Hawk", "Kareem Abdul-Jabbar", "Stanley Cup", "Tour de France",
    ],
  },
});
