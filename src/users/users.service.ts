import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserAccount } from './user-account.entity.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserAccount)
    private usersRepository: Repository<UserAccount>,
  ) {}

  async findByEmail(email: string): Promise<UserAccount | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  async create(email: string, passwordHash: string, role: string = 'staff'): Promise<UserAccount> {
    const user = this.usersRepository.create({ email, passwordHash, role });
    return this.usersRepository.save(user);
  }

  async findById(id: number): Promise<UserAccount | null> {
    return this.usersRepository.findOne({ where: { userId: id } });
  }
}
