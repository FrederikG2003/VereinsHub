import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User, UserRole, MembershipStatus } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) { }

  create(createUserDto: CreateUserDto) {
    const user = this.usersRepository.create(createUserDto);
    return this.usersRepository.save(user);
  }

  async findAll(requestingUser?: { role: any; id: number }) {
    const relations = ['coachingSessions', 'tournamentResults'];
    return this.usersRepository.find({ relations });
  }

  async findOne(id: number): Promise<User | null> {
    return this.usersRepository.findOne({
      where: { id },
      relations: ['coachingSessions', 'tournamentResults'],
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id);
    if (!user) throw new NotFoundException(`Member with ID ${id} not found`);
    return this.usersRepository.update(id, updateUserDto);
  }

  async remove(id: number) {
    const user = await this.findOne(id);
    if (!user) throw new NotFoundException(`Member with ID ${id} not found`);
    return this.usersRepository.delete(id);
  }

  // A2:Action – Assign role
  async assignRole(userId: number, newRole: UserRole) {
    const user = await this.findOne(userId);
    if (!user) throw new NotFoundException(`Member with ID ${userId} not found`);
    return this.usersRepository.update(userId, { role: newRole });
  }

  // A2:Action – Update membership status
  async updateMembershipStatus(userId: number, status: MembershipStatus) {
    const user = await this.findOne(userId);
    if (!user) throw new NotFoundException(`Member with ID ${userId} not found`);
    return this.usersRepository.update(userId, { membershipStatus: status });
  }
}
