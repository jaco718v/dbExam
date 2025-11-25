import {
  Entity,
  Column,
  ManyToOne,
  PrimaryColumn,
  JoinColumn,
} from "typeorm";

import { Consumable } from "./Consumable";
import { Player } from "./Player";

@Entity('inventory')
export class Inventory {
    @PrimaryColumn({name: "player_name"})
    playerName!: string;

    @PrimaryColumn({name: "consumable_id"})
    consumableId!: number;

    @ManyToOne(() => Consumable, (consumable) => consumable.inventory)
    @JoinColumn({ name: "consumable_id" })
    consumable!: Consumable;

    
    @ManyToOne(() => Player, (player) => player.name)
    @JoinColumn({ name: "player_name" })
    player!: Player;

    @Column()
    amount!: number;

}
