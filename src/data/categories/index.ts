import type { CategoryDef } from "../types";
import moviesTv from "./movies-tv";
import music from "./music";
import celebrities from "./celebrities";
import animals from "./animals";
import foodDrinks from "./food-drinks";
import sports from "./sports";
import randomObjects from "./random-objects";
import videoGames from "./video-games";
import placesTravel from "./places-travel";
import internetCulture from "./internet-culture";
import famousPeople from "./famous-people";
import wildcard from "./wildcard";

/** Display order on the category screen. Add new categories here. */
export const CATEGORIES: CategoryDef[] = [
  moviesTv,
  music,
  celebrities,
  animals,
  foodDrinks,
  sports,
  randomObjects,
  videoGames,
  placesTravel,
  internetCulture,
  famousPeople,
  wildcard,
];

export const CATEGORY_BY_ID: Record<string, CategoryDef> = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
