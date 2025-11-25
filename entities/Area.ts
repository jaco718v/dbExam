import {
  Entity,
  Column,
  ManyToMany,
  PrimaryGeneratedColumn,
  JoinTable,
  OneToMany,
} from "typeorm";

import { Ally } from "./Ally";
import { Enemy } from "./Enemy";
import { WildEncounter } from "./WildEncounter";
import { Pickup } from "./Pickup";

@Entity('area')
export class Area {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @Column()
    height!: number;

    @Column()
    width!: number;

    @Column()
    theme!: string;

    @ManyToMany(() => Ally)
    @JoinTable({ 
        name: "allies",
        joinColumn: { name: "area_id", referencedColumnName: "id" },
        inverseJoinColumn: { name: "ally_id", referencedColumnName: "id" },  
    })
    allies!: Ally[];

    @ManyToMany(() => Enemy)
    @JoinTable({ 
        name: "enemies",
        joinColumn: { name: "area_id", referencedColumnName: "id" },
        inverseJoinColumn: { name: "enemy_id", referencedColumnName: "id" },  
    })
    enemies!: Enemy[];

    @OneToMany(() => WildEncounter, (wildEncounter) => wildEncounter.area)
    wildEncounters!: WildEncounter[];

    @OneToMany(() => Pickup, (pickup) => pickup.area)
    pickups!: Pickup[];
}