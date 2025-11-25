import { DataSource } from "typeorm";
import 'dotenv/config'

import { Ally } from "../entities/Ally";
import { Area } from "../entities/Area";
import { Consumable } from "../entities/Consumable";
import { Element } from "../entities/Element";
import { Enemy } from "../entities/Enemy";
import { Inventory } from "../entities/Inventory";
import { KeyItem } from "../entities/KeyItem";
import { Monster } from "../entities/Monster";
import { Move } from "../entities/Move";
import { Pickup } from "../entities/Pickup";
import { Player } from "../entities/Player";
import { Shop } from "../entities/Shop";
import { Species } from "../entities/Species";
import { Stock } from "../entities/Stock";
import { WildEncounter } from "../entities/WildEncounter";

import { User } from "../entities/GameUser";

function getMysqlDataSourceByRole(role: string) {
  let connectionUrl = process.env.MYSQL_URL_BASE;
  if(role === "admin") {
    connectionUrl = process.env.MYSQL_URL_ADMIN || connectionUrl;
  } else if(role === "user") {
    connectionUrl = process.env.MYSQL_URL_USER ||  connectionUrl;
  }

  return new DataSource({
    type: "mysql",
    url: connectionUrl,
    entities: [
      Ally,
      Area,
      Consumable,
      Element,
      Enemy,
      Inventory,
      KeyItem,
      Monster,
      Move,
      Pickup,
      Player,
      Shop,
      Species,
      Stock,
      WildEncounter,
      User
    ],
    synchronize: false,
    logging: false,
  });
}

export default getMysqlDataSourceByRole;