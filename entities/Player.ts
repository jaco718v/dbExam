import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToMany,
  JoinTable,
  OneToMany,
  JoinColumn,
  OneToOne,
} from "typeorm";

import { Inventory } from "./Inventory";
import { KeyItem } from "./KeyItem";
import { Monster } from "./Monster";

@Entity('player')
export class Player {
    @PrimaryColumn()
    name!: string;
    
    @Column()
    sprite!: string;

    @Column()
    position_x!: number;

    @Column()
    position_y!: number;

    @Column()
    balance!: number;

    @OneToMany(() => Inventory, (inventory) => inventory.player)
    inventory!: Inventory[];

    @ManyToMany(() => KeyItem)
    @JoinTable({
        name: "key_inventory",
        joinColumn: { name: "player_name", referencedColumnName: "name" },
        inverseJoinColumn: { name: "key_item_id", referencedColumnName: "id" },
    })
    keyItems!: KeyItem[];

    @ManyToMany(() => Monster)
    @JoinTable({
        name: "storage",
        joinColumn: { name: "player_name", referencedColumnName: "name" },
        inverseJoinColumn: { name: "monster_id", referencedColumnName: "id" },
    })
    storage?: Monster[];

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
    
  