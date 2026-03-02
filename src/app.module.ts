import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CustomerModule } from './customer/customer.module';
import { AdminModule } from './admin/admin.module';
import { QueueModule } from './queue/queue.module';
import { DepartmentModule } from './department/department.module';
import { OrganizationModule } from './organization/organization.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BranchModule } from './branch/branch.module';
import { AdminBranchAssignmentModule } from './admin_branch_assignment/admin_branch_assignment.module';

@Module({
  imports: [TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',      // your postgres username
      password: 'Ezinne27@', // your postgres password
      database: 'qms_db',
      autoLoadEntities: true,
      synchronize: true, // ❗ use false in production
    }), CustomerModule, AdminModule, QueueModule, DepartmentModule, OrganizationModule, BranchModule, AdminBranchAssignmentModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
