import {
  Entity,
  Column,
  ManyToOne,
  PrimaryColumn,
  JoinColumn,
} from "typeorm";

import { Shop } from "./Shop";
import { Consumable } from "./Consumable";

@Entity('stock')
export class Stock {
  @PrimaryColumn({ name: "shop_id" })
  shopId!: number;
  
  @PrimaryColumn({ name: "consumable_id" })
  consumableId!: number;


  @ManyToOne(() => Shop, (shop) => shop.stocks)
  @JoinColumn({ name: "shop_id" })
  shop!: Shop;

  
  @ManyToOne(() => Consumable, (consumable) => consumable.stock)
  @JoinColumn({ name: "consumable_id" })
  consumable!: Consumable;

 @Column()
  amount!: number;
}
