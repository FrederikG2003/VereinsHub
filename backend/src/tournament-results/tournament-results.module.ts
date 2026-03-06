import { Module } from '@nestjs/common';
import { TournamentResultsService } from './tournament-results.service';
import { TournamentResultsController } from './tournament-results.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TournamentResult } from './entities/tournament-result.entity';
import { User } from '../users/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TournamentResult, User])],
  controllers: [TournamentResultsController],
  providers: [TournamentResultsService],
})
export class TournamentResultsModule { }
