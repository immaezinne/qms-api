import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('department')
export class Department {
@PrimaryGeneratedColumn('uuid')    
id: string;
@Column()
name: string;
@Column()
email: string;
@Column()
phoneNumber: string;
}