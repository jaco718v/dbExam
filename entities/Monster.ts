import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToOne,
  JoinColumn,
} from "typeorm";

import { Species } from "./Species";
import { Move } from "./Move";

@Entity('monster')
export class Monster {
    @PrimaryGeneratedColumn()
    id!: number;

    @OneToOne(() => Species)
    @JoinColumn({ name: "species_id" })
    species!: Species;

    @Column()
    nickname!: string;

    @Column()
    exp!: number;

    @Column()
    caught_date!: Date;

    @OneToOne(() => Move)
    @JoinColumn({ name: "move_slot_1" })
    move1!: Move; 

    @OneToOne(() => Move)
    @JoinColumn({ name: "move_slot_2" })
    move2?: Move;
}