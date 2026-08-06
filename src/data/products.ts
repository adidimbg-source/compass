import { softDrinks } from "./bar/softDrinks";
import { beer } from "./bar/beer";
import { vodka } from "./bar/vodka";
import { whisky } from "./bar/whisky";
import { rakia } from "./bar/rakia";
import { ouzo } from "./bar/ouzo";
import { gin } from "./bar/gin";
import { otherAlcohol } from "./bar/otherAlcohol";
import { whiteWine } from "./bar/whiteWine";
import { roseWine } from "./bar/roseWine";
import { prosecco } from "./bar/prosecco";
import { consumables } from "./bar/consumables";
import { breakfast } from "./bar/breakfast";

export const products = [
  ...softDrinks,
  ...beer,
  ...vodka,
  ...whisky,
  ...rakia,
  ...ouzo,
  ...gin,
  ...otherAlcohol,
  ...whiteWine,
  ...roseWine,
  ...prosecco,
  ...consumables,
  ...breakfast,
];