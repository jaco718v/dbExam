import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from "typeorm";

import { Stock } from "./Stock";

@Entity('shop')
export class Shop {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  background!: string;

  @Column()
  position_x!: number;

  @Column()
  position_y!: number;

  @Column()
  greeting!: string;

  @Column()
  cost_multiplier!: number;

  @OneToMany(() => Stock, (stock) => stock.shop)
  stocks!: Stock[];

  
}