import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersRepository } from './users.repository';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async findById(id: string) {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findByEmail(tenantId: string, email: string) {
    return this.usersRepository.findByEmail(tenantId, email);
  }

  async findMany(tenantId: string, params?: { skip?: number; take?: number; role?: string }) {
    return this.usersRepository.findMany(tenantId, params);
  }

  async update(id: string, data: { firstName?: string; lastName?: string; avatarUrl?: string }) {
    return this.usersRepository.update(id, data);
  }

  async delete(id: string) {
    return this.usersRepository.delete(id);
  }
}
