import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
} from "typeorm";

@Entity('ally')
export class Ally {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @Column()
    dialogue!: string;

    @Column()
    sprite!: string;

    @Column()
    position_x!: number;

    @Column()
    position_y!: number;
}