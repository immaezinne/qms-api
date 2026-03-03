import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';
import { Organization } from './entities/organization.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
 
@Injectable()
export class OrganizationService {
  constructor(
    @InjectRepository(Organization)
    private readonly organizationRepository: Repository<Organization>,
  ) {}
 
  async create(createOrganizationDto: CreateOrganizationDto) {
    const newOrganization: Organization = new Organization();
    newOrganization.name = createOrganizationDto.name;
    newOrganization.email = createOrganizationDto.email;
    newOrganization.phoneNumber = createOrganizationDto.phoneNumber;
    const savedOrganization =
      await this.organizationRepository.save(newOrganization);
 
    return savedOrganization;
  }
 
  async findByIdOrFail(id: string): Promise<Organization> {
    const organization = await this.organizationRepository.findOne({
      where: { id },
    });
 
    if (!organization) {
      throw new NotFoundException('Organization could not be found');
    }
 
    return organization;
  }
 
  async findAll() {
    return await this.organizationRepository.find();
  }
 
  async findOne(id: string) {
    return await this.organizationRepository.findOne({ where: { id: id } });
  }
 
  async update(id: string, updateOrganizationDto: UpdateOrganizationDto) {
    const foundOrganization: Organization =
      await this.organizationRepository.findOneOrFail({
        where: { id: id },
      });
    foundOrganization.name = updateOrganizationDto.name || '';
    foundOrganization.email = updateOrganizationDto.email || '';
    foundOrganization.phoneNumber = updateOrganizationDto.phoneNumber || '';
    const savedOrganization =
      await this.organizationRepository.save(foundOrganization);
 
    return savedOrganization;
  }
 
  remove(id: string) {
    return this.organizationRepository.delete(id);
  }
}
 
 