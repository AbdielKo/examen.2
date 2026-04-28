import {
Entity,
Column,
PrimaryGeneratedColumn
} from "typeorm";

@Entity()
export class Materia {

@PrimaryGeneratedColumn()
id!: number;

@Column()
nombre!: string;

@Column()
credito!: number;

@Column('decimal')
precio!: number;

@Column({
type:'date'
})
created_at!: Date;

}