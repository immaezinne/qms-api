import { Organization } from "src/organization/entities/organization.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Branch {

  @PrimaryGeneratedColumn()
  id: string;

  @Column()
  street: string;

    @Column()
  city: string;

  @Column()
  state: string;


  @ManyToOne(() => Organization, (organization) => organization.branches)
  @JoinColumn({ name: 'organization_id' })
  organization: Organization;   // ✅ Correct
}