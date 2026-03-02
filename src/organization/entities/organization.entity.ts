import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Organization {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;


@Column()
email: string;

@Column()
phoneNumber: string;
    branches: any;
}