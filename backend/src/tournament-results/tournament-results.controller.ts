import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Headers, UseGuards, HttpCode, HttpStatus, NotFoundException } from '@nestjs/common';
import { TournamentResultsService } from './tournament-results.service';
import { CreateTournamentResultDto } from './dto/create-tournament-result.dto';
import { UpdateTournamentResultDto } from './dto/update-tournament-result.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiHeader } from '@nestjs/swagger';
import { UserRole } from '../users/entities/user.entity';
import { RolesGuard } from '../users/roles.guard';
import { Roles } from '../users/roles.decorator';

@ApiTags('events')
@ApiHeader({ name: 'x-role', enum: UserRole, description: 'Role of the requesting user', required: false })
@Controller('events')
export class TournamentResultsController {
  constructor(private readonly tournamentResultsService: TournamentResultsService) { }

  // A2:Action – Record an event result for a member
  @Post()
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.TRAINER)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'A2:Action – Record an event result (Admin, Trainer only)' })
  @ApiResponse({ status: 201, description: 'Result recorded.' })
  @ApiResponse({ status: 400, description: 'Invalid input.' })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  create(@Body() createTournamentResultDto: CreateTournamentResultDto) {
    return this.tournamentResultsService.create(createTournamentResultDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all event results (scoped by role)' })
  @ApiResponse({ status: 200, description: 'List of event results.' })
  findAll(
    @Headers('x-role') role: any = UserRole.MITGLIED,
    @Headers('x-user-id') userId: string = '1',
  ) {
    const requestingUser = { role, id: parseInt(userId) };
    return this.tournamentResultsService.findAll(requestingUser);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single event result by ID' })
  @ApiResponse({ status: 200, description: 'Result found.' })
  @ApiResponse({ status: 404, description: 'Result not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const result = await this.tournamentResultsService.findOne(id);
    if (!result) throw new NotFoundException(`Event result with ID ${id} not found`);
    return result;
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.TRAINER)
  @ApiOperation({ summary: 'Update an event result (Admin, Trainer only)' })
  @ApiResponse({ status: 200, description: 'Result updated.' })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  @ApiResponse({ status: 404, description: 'Result not found.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTournamentResultDto: UpdateTournamentResultDto,
  ) {
    return this.tournamentResultsService.update(id, updateTournamentResultDto);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete an event result (Admin only)' })
  @ApiResponse({ status: 204, description: 'Result deleted.' })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  @ApiResponse({ status: 404, description: 'Result not found.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.tournamentResultsService.remove(id);
  }
}
