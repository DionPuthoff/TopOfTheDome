import { color } from "@/lib/design/tokens";
import { defineCategory } from "../types";

export default defineCategory({
  id: "places-travel",
  name: "Places & Travel",
  blurb: "Postcards from far out",
  sleeve: { bg: color.teal, ink: color.cream, text: color.brown, pattern: "spiral" },
  illo: "globe",
  words: {
    easy: [
      "Eiffel Tower", "Hawaii", "Disneyland", "Las Vegas", "New York City", "Paris", "Egypt", "Beach",
      "Airport", "Statue of Liberty", "Mount Everest", "Grand Canyon", "Australia", "Hollywood", "Japan",
      "Road Trip", "Camping", "North Pole", "Mexico", "Italy", "Cruise Ship", "Volcano", "Desert",
      "Jungle", "Passport",
    ],
    medium: [
      "Great Wall of China", "Niagara Falls", "Machu Picchu", "Venice", "Stonehenge", "Leaning Tower of Pisa",
      "Times Square", "Golden Gate Bridge", "Amazon Rainforest", "Sahara Desert", "Iceland", "Antarctica",
      "Area 51", "Bermuda Triangle", "Graceland", "Route 66", "Taj Mahal", "Mount Rushmore", "Colosseum",
      "Big Ben", "Yellowstone", "Hostel", "Jet Lag", "Souvenir Shop", "Lost Luggage",
    ],
    hard: [
      "Angkor Wat", "Petra", "Easter Island", "Chichén Itzá", "Santorini", "Galápagos Islands",
      "Kathmandu", "Timbuktu", "Reykjavík", "Dubrovnik", "Marrakech", "Haight-Ashbury", "Woodstock, NY",
      "Liverpool", "Transylvania", "Atlantis", "Loch Ness", "Uluru", "Bali", "Patagonia", "Siberia",
      "Monaco", "Vatican City", "Mount Kilimanjaro", "Red-Eye Flight",
    ],
  },
});
