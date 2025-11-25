import {
  Entity,
  Column,
  ManyToOne,
  PrimaryColumn,
  JoinColumn,
} from "typeorm";

import { Species } from "./Species";
import { Area } from "./Area";

@Entity('wild_encounter')
export class WildEncounter {
    @PrimaryColumn({ name: "species_id" })
    speciesId!: number;

    @PrimaryColumn({ name: "area_id" })
    areaId!: number;

    @ManyToOne(() => Species)
    @JoinColumn({ name: "species_id" })
    species!: Species;

    @ManyToOne(() => Area)
    @JoinColumn({ name: "area_id" })
    area!: Area;

    @Column()
    rarity!: number;

    @Column()
    theme!: string;

    @Column()
    level!: number;
}