import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
} from "typeorm";

@Entity('game_user')
export class GameUser {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ unique: true })
    username!: string;

    @Column()
    hashed_password!: string;

    @Column()
    role!: string;
}