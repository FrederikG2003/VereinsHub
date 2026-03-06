import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTournamentResultDto } from './dto/create-tournament-result.dto';
import { UpdateTournamentResultDto } from './dto/update-tournament-result.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { TournamentResult } from './entities/tournament-result.entity';
import { User, UserRole } from '../users/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TournamentResultsService {
  constructor(
    @InjectRepository(TournamentResult)
    private readonly resultRepository: Repository<TournamentResult>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) { }

  async create(createDto: CreateTournamentResultDto) {
    const member = await this.userRepository.findOneBy({ id: createDto.memberId });
    if (!member) throw new NotFoundException(`Member with ID ${createDto.memberId} not found`);
    const result = this.resultRepository.create({ ...createDto, member } as any);
    return this.resultRepository.save(result);
  }

  findAll(requestingUser?: { role: any; id: number }) {
    return this.resultRepository.find({ relations: ['member'] });
  }

  async findOne(id: number): Promise<TournamentResult | null> {
    return this.resultRepository.findOne({ where: { id }, relations: ['member'] });
  }

  async update(id: number, updateDto: UpdateTournamentResultDto) {
    const result = await this.findOne(id);
    if (!result) throw new NotFoundException(`Event result with ID ${id} not found`);
    return this.resultRepository.update(id, updateDto as any);
  }

  async remove(id: number) {
    const result = await this.findOne(id);
    if (!result) throw new NotFoundException(`Event result with ID ${id} not found`);
    return this.resultRepository.delete(id);
  }
}
