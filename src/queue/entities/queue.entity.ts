import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('queue')
export class Queue {
@PrimaryGeneratedColumn('uuid')    
id: string;
@Column()
queue_number: string;
@Column()
queue_date: string;
}