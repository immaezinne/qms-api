import { Module } from '@nestjs/common';
import { AdminBranchAssignmentService } from './admin_branch_assignment.service';
import { AdminBranchAssignmentController } from './admin_branch_assignment.controller';

@Module({
  controllers: [AdminBranchAssignmentController],
  providers: [AdminBranchAssignmentService],
})
export class AdminBranchAssignmentModule {}
