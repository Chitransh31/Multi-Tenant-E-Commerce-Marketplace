import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { TenantsRepository } from './tenants.repository';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { UpdateTenantDto } from './dto/update-tenant.dto';

@Injectable()
export class TenantsService {
  constructor(private readonly tenantsRepository: TenantsRepository) {}

  async findById(id: string) {
    const tenant = await this.tenantsRepository.findById(id);
    if (!tenant) {
      throw new NotFoundException('Tenant not found');
    }
    return tenant;
  }

  async findBySlug(slug: string) {
    return this.tenantsRepository.findBySlug(slug);
  }

  async findMany(params?: { skip?: number; take?: number }) {
    return this.tenantsRepository.findMany(params);
  }

  async create(dto: CreateTenantDto) {
    const existing = await this.tenantsRepository.findBySlug(dto.slug);
    if (existing) {
      throw new ConflictException('Tenant with this slug already exists');
    }

    return this.tenantsRepository.create({
      name: dto.name,
      slug: dto.slug,
      domain: dto.domain,
      logoUrl: dto.logoUrl,
      primaryColor: dto.primaryColor,
    });
  }

  async update(id: string, dto: UpdateTenantDto) {
    await this.findById(id);
    return this.tenantsRepository.update(id, dto);
  }

  async delete(id: string) {
    await this.findById(id);
    return this.tenantsRepository.delete(id);
  }
}
