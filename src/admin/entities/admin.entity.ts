import { AdminBranchAssignment } from 'src/admin_branch_assignment/entities/admin_branch_assignment.entity';
import { Organization } from 'src/organization/entities/organization.entity';
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
 
@Entity('admin')
export class Admin {
  @PrimaryGeneratedColumn('uuid')
  id: string;
 
  @Column()
  name: string;
 
  @Column()
  email: string;
 
  @Column()
  phoneNumber: string;
 
  @ManyToOne(() => Organization, (organization) => organization.admins)
  @JoinColumn({ name: 'organizationId' })
  organization: Organization;
 
  @Column()
  organizationId: string;
 
  @OneToMany(
    () => AdminBranchAssignment,
    (adminBranchAssignment) => adminBranchAssignment.admin,
  )
  adminBranchAssignments: AdminBranchAssignment[];
 
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP(6)',
  })
  createdAt: Date;
 
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP(6)',
    onUpdate: 'CURRENT_TIMESTAMP(6)',
  })
  updatedAt: Date;
}
 
 