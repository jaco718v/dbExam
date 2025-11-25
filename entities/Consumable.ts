import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from "typeorm";

import { Stock } from "./Stock";
import { Inventory } from "./Inventory";

@Entity('consumable')
export class Consumable {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @Column()
    sprite!: string;

    @Column()
    description!: string;

    @Column()
    value!: number;

    @OneToMany(() => Stock, (stock) => stock.consumable)
    stock!: Stock[];

    @OneToMany(() => Inventory, (inventory) => inventory.consumable)
    inventory!: Inventory[];
}  