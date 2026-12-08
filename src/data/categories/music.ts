import { color } from "@/lib/design/tokens";
import { defineCategory } from "../types";

export default defineCategory({
  id: "music",
  name: "Music & Artists",
  blurb: "Hum it. Don't say it.",
  sleeve: { bg: color.pink, ink: color.tealDeep, text: color.cream, pattern: "rings" },
  illo: "vinyl",
  words: {
    easy: [
      "Taylor Swift", "Michael Jackson", "The Beatles", "Elvis Presley", "Beyoncé", "Madonna", "Drake",
      "Lady Gaga", "Bruno Mars", "Ed Sheeran", "Rihanna", "Justin Bieber", "Elton John", "Dolly Parton",
      "Ariana Grande", "Eminem", "Billie Eilish", "Queen", "ABBA", "Shakira", "Snoop Dogg", "Adele",
      "Karaoke", "Air Guitar", "Drum Solo",
    ],
    medium: [
      "Fleetwood Mac", "Prince", "David Bowie", "Bob Marley", "Stevie Wonder", "Whitney Houston", "Nirvana",
      "The Rolling Stones", "Kendrick Lamar", "Bad Bunny", "Olivia Rodrigo", "Harry Styles", "Daft Punk",
      "Jimi Hendrix", "Aretha Franklin", "Johnny Cash", "Bee Gees", "Kiss", "Coldplay", "Dua Lipa",
      "Sabrina Carpenter", "Chappell Roan", "SZA", "Mariah Carey", "Mosh Pit",
    ],
    hard: [
      "Janis Joplin", "The Doors", "Pink Floyd", "Led Zeppelin", "Earth, Wind & Fire", "Jefferson Airplane",
      "Talking Heads", "The Grateful Dead", "Sly and the Family Stone", "Parliament-Funkadelic", "Woodstock",
      "Joni Mitchell", "Frank Zappa", "The Velvet Underground", "Donna Summer", "Kraftwerk", "Björk",
      "Radiohead", "Outkast", "Wu-Tang Clan", "Gregorian Chant", "Barbershop Quartet", "Theremin",
      "Mixtape", "B-Side",
    ],
  },
});
