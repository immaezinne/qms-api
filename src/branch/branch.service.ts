import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBranchDto } from './dto/create-branch.dto';
import { UpdateBranchDto } from './dto/update-branch.dto';
import { Branch } from './entities/branch.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrganizationService } from 'src/organization/organization.service';
 
@Injectable()
export class BranchService {
  constructor(
    @InjectRepository(Branch)
    private readonly branchRepository: Repository<Branch>,
    private readonly organizationService: OrganizationService,
  ) {}
 
  async findByIdOrFail(id: string): Promise<Branch> {
    const branch = await this.branchRepository.findOne({
      where: { id },
    });
 
    if (!branch) {
      throw new NotFoundException('Branch could not be found');
    }
 
    return branch;
  }
 
  async create(createBranchDto: CreateBranchDto) {
    const organization = await this.organizationService.findByIdOrFail(
      createBranchDto.organizationId,
    );
 
    const newBranch: Branch = new Branch();
    newBranch.street = createBranchDto.street;
    newBranch.city = createBranchDto.city;
    newBranch.state = createBranchDto.state;
    newBranch.postalCode = createBranchDto.postalCode;
    newBranch.country = createBranchDto.country;
    newBranch.organizationId = organization.id;
    const savedBranch = await this.branchRepository.save(newBranch);
 
    return savedBranch;
  }
 
  async findAll() {
    return await this.branchRepository.find();
  }
 
  async findOne(id: string) {
    return await this.branchRepository.findOne({ where: { id: id } });
  }
 
  async update(id: string, updateBranchDto: UpdateBranchDto) {
    const foundBranch: Branch = await this.branchRepository.findOneOrFail({
      where: { id: id },
    });
 
    foundBranch.street = updateBranchDto.street || '';
    foundBranch.city = updateBranchDto.city || '';
    foundBranch.state = updateBranchDto.state || '';
    foundBranch.postalCode = updateBranchDto.postalCode || '';
    foundBranch.country = updateBranchDto.country || '';
 
    if (updateBranchDto.organizationId) {
      foundBranch.organization = await this.organizationService.findByIdOrFail(
        updateBranchDto.organizationId,
      );
    }
 
    const savedBranch = await this.branchRepository.save(foundBranch);
 
    return savedBranch;
  }
 
  remove(id: string) {
    return this.branchRepository.delete(id);
  }
}
 
 