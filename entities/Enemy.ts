import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToOne,
  JoinColumn
} from "typeorm";

import { Monster } from "./Monster";

@Entity('enemy')
export class Enemy {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @Column()
    theme!: string;

    @Column()
    sprite!: string;

    @Column()
    dialogue!: string;

    @Column()
    position_x!: number;

    @Column()
    position_y!: number;

    @Column()
    reward_money!: number;

    @OneToOne(() => Monster)
    @JoinColumn({ name: "monster_slot_1" })
    monsterSlot1!: Monster;

    @OneToOne(() => Monster)
    @JoinColumn({ name: "monster_slot_2" })
    monsterSlot2?: Monster;

    @OneToOne(() => Monster)
    @JoinColumn({ name: "monster_slot_3" })
    monsterSlot3?: Monster;
}