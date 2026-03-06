import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTrainingSessionDto } from './dto/create-training-session.dto';
import { UpdateTrainingSessionDto } from './dto/update-training-session.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { TrainingSession, SessionType, SessionStatus } from './entities/training-session.entity';
import { User, UserRole } from '../users/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TrainingSessionsService {
  constructor(
    @InjectRepository(TrainingSession)
    private readonly sessionRepository: Repository<TrainingSession>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) { }

  async create(createDto: CreateTrainingSessionDto, user?: { role: UserRole, id: number }) {
    const sessionDto: any = createDto;
    const session = this.sessionRepository.create(sessionDto) as unknown as TrainingSession;

    if (user) {
      if (user.role === UserRole.ADMIN) {
        session.status = SessionStatus.APPROVED;
      } else if (user.role === UserRole.TRAINER) {
        session.status = SessionStatus.PENDING;
        session.applicantId = user.id;
      } else {
        session.status = SessionStatus.PENDING;
      }
    }

    if (createDto.coachId) {
      const coach = await this.userRepository.findOneBy({ id: createDto.coachId });
      if (!coach) throw new NotFoundException('Trainer not found');
      session.coach = coach;
    }
    return this.sessionRepository.save(session);
  }

  async findOne(id: number): Promise<TrainingSession | null> {
    return this.sessionRepository.findOne({ where: { id }, relations: ['coach'] });
  }

  // A2:Action Logic – Approve
  async approve(id: number) {
    const session = await this.findOne(id);
    if (!session) throw new NotFoundException(`Session with ID ${id} not found`);
    session.status = SessionStatus.APPROVED;
    return this.sessionRepository.save(session);
  }

  // A2:Action Logic – Reject
  async reject(id: number) {
    const session = await this.findOne(id);
    if (!session) throw new NotFoundException(`Session with ID ${id} not found`);
    session.status = SessionStatus.REJECTED;
    return this.sessionRepository.save(session);
  }

  async findAll(requestingUser?: { role: any, id: number }) {
    if (!requestingUser || requestingUser.role === UserRole.ADMIN) {
      return this.sessionRepository.find({ relations: ['coach'] });
    }

    if (requestingUser.role === UserRole.TRAINER) {
      return this.sessionRepository.find({ relations: ['coach'] });
    }

    return this.sessionRepository.find({
      where: { status: SessionStatus.APPROVED },
      relations: ['coach']
    });
  }

  async update(id: number, updateDto: UpdateTrainingSessionDto) {
    const session = await this.findOne(id);
    if (!session) throw new NotFoundException(`Session with ID ${id} not found`);
    return this.sessionRepository.update(id, updateDto as any);
  }

  async remove(id: number) {
    const session = await this.findOne(id);
    if (!session) throw new NotFoundException(`Session with ID ${id} not found`);
    return this.sessionRepository.delete(id);
  }

  // A2:Action Logic – Register 
  async register(sessionId: number, userId: number) {
    const session = await this.findOne(sessionId);
    if (!session) throw new NotFoundException(`Session with ID ${sessionId} not found`);

    const user = await this.userRepository.findOneBy({ id: userId });
    if (!user) throw new NotFoundException(`User with ID ${userId} not found`);

    if (!session.participantIds) {
      session.participantIds = [];
    }
    if (!session.waitlistIds) {
      session.waitlistIds = [];
    }

    const userIdStr = userId.toString();

    if (session.participantIds.includes(userIdStr) || session.waitlistIds.includes(userIdStr)) {
      return session;
    }

    if (session.participantIds.length < session.maxParticipants) {
      session.participantIds.push(userIdStr);
    } else {
      session.waitlistIds.push(userIdStr);
    }

    return this.sessionRepository.save(session);
  }

  // A2:Action Logic – Unregister 
  async unregister(sessionId: number, userId: number) {
    const session = await this.findOne(sessionId);
    if (!session) throw new NotFoundException(`Session with ID ${sessionId} not found`);

    if (!session.participantIds) session.participantIds = [];
    if (!session.waitlistIds) session.waitlistIds = [];

    const userIdStr = userId.toString();

    if (session.participantIds.includes(userIdStr)) {
      session.participantIds = session.participantIds.filter(id => id !== userIdStr);
      if (session.waitlistIds.length > 0) {
        const nextUser = session.waitlistIds.shift();
        if (nextUser) session.participantIds.push(nextUser);
      }
    } else if (session.waitlistIds.includes(userIdStr)) {
      session.waitlistIds = session.waitlistIds.filter(id => id !== userIdStr);
    }

    return this.sessionRepository.save(session);
  }

  async findNextForUser(userId: number, type: SessionType = SessionType.TOURNAMENT) {
    const today = new Date();

    const sessions = await this.sessionRepository
      .createQueryBuilder('session')
      .where('session.type = :type', { type })
      .andWhere('session.date > :today', { today })
      .orderBy('session.date', 'ASC')
      .getMany();

    const userIdStr = userId.toString();
    const nextSession = sessions.find(s => s.participantIds && s.participantIds.includes(userIdStr));

    return nextSession || null;
  }
}
