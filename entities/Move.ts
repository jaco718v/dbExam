import {
  Entity,
  Column,
  ManyToOne,
  PrimaryGeneratedColumn,
  JoinColumn,
} from "typeorm";

import { Element } from "./Element";

@Entity('move')
export class Move {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ name: "element_id", type: "int" })
    elementId!: number;

    @ManyToOne(() => Element)
    @JoinColumn({ name: "element_id", referencedColumnName: "id" })
    element!: Element;

    @Column()
    name!: string;

    @Column()
    damage_multiplier!: number;

    @Column()
    hit_rate!: number;

    @Column()
    description!: string;

}