import { Injectable } from '@nestjs/common';
import { CreateAdminBranchAssignmentDto } from './dto/create-admin_branch_assignment.dto';
import { UpdateAdminBranchAssignmentDto } from './dto/update-admin_branch_assignment.dto';

@Injectable()
export class AdminBranchAssignmentService {
  create(createAdminBranchAssignmentDto: CreateAdminBranchAssignmentDto) {
    return 'This action adds a new adminBranchAssignment';
  }

  findAll() {
    return `This action returns all adminBranchAssignment`;
  }

  findOne(id: number) {
    return `This action returns a #${id} adminBranchAssignment`;
  }

  update(id: number, updateAdminBranchAssignmentDto: UpdateAdminBranchAssignmentDto) {
    return `This action updates a #${id} adminBranchAssignment`;
  }

  remove(id: number) {
    return `This action removes a #${id} adminBranchAssignment`;
  }
}
