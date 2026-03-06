import { PartialType } from '@nestjs/swagger';
import { CreateTournamentResultDto } from './create-tournament-result.dto';

export class UpdateTournamentResultDto extends PartialType(CreateTournamentResultDto) {}
