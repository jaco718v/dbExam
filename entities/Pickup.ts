import {
  Entity,
  Column,
  ManyToOne,
  PrimaryColumn,
  JoinColumn,
} from "typeorm";

import { Consumable } from "./Consumable";
import { Area } from "./Area";

@Entity('pickup')
export class Pickup {
    @PrimaryColumn()
    id!: number;

    @Column({ name: "consumable_id" })
    consumableId!: number;
    
    @Column({ name: "area_id" })
    areaId!: number;

    @ManyToOne(() => Consumable, (consumable) => consumable.id)
    @JoinColumn({ name: "consumable_id" })
    consumable!: Consumable;
    
    @ManyToOne(() => Area, (area) => area.pickups)
    @JoinColumn({ name: "area_id" })
    area!: Area;

    @Column()
    position_x!: number;

    @Column()
    position_y!: number;

    @Column()
    sprite!: string;
}