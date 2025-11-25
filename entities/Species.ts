import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from "typeorm";

import { Element } from "./Element";
import { Move } from "./Move";

@Entity('species')
export class Species {
    @PrimaryGeneratedColumn()
    id!: number; 

    @OneToOne(() => Element)
    @JoinColumn({ name: "primary_element_id" })
    primaryElement!: Element;

    @OneToOne(() => Element)
    @JoinColumn({ name: "secondary_element_id" })
    secondaryElement?: Element;

    @Column()
    base_hp!: number;

    @Column()
    base_atk!: number;

    @Column()
    base_def!: number;

    @Column()
    level_rate!: string;

    @ManyToMany(() => Move)
    @JoinTable({
        name: "movepool",
        joinColumn: { name: "species_id", referencedColumnName: "id" },
        inverseJoinColumn: { name: "move_id", referencedColumnName: "id" },
    })
    movepool!: Move[];
}