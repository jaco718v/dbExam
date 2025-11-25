import {
  Entity,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  PrimaryGeneratedColumn,
  ManyToMany,
  JoinTable,
} from "typeorm";

@Entity('element')
export class Element {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @Column({name: "sprite_icon"})
    spriteIcon!: string;


    @Column()
    color!: string;

    @ManyToMany(() => Element, (e) => e.weakTo)
    @JoinTable({
      name: "weakness",
      joinColumn: { name: "element_id", referencedColumnName: "id" },
      inverseJoinColumn: { name: "weakness_id", referencedColumnName: "id" }
    })
    weaknesses!: Element[];

    @ManyToMany(() => Element, (e) => e.weaknesses)
    weakTo!: Element[];

    
    @ManyToMany(() => Element, (e) => e.resistantTo)
    @JoinTable({
      name: "resistance",
      joinColumn: { name: "element_id", referencedColumnName: "id" },
      inverseJoinColumn: { name: "resistance_id", referencedColumnName: "id" }
    })
    resistances!: Element[];

    @ManyToMany(() => Element, (e) => e.weaknesses)
    resistantTo!: Element[];
}