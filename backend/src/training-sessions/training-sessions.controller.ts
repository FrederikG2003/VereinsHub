import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Headers, UseGuards, HttpCode, HttpStatus, NotFoundException } from '@nestjs/common';
import { TrainingSessionsService } from './training-sessions.service';
import { RolesGuard } from '../users/roles.guard';
import { Roles } from '../users/roles.decorator';
import { UserRole } from '../users/entities/user.entity';
import { CreateTrainingSessionDto } from './dto/create-training-session.dto';
import { UpdateTrainingSessionDto } from './dto/update-training-session.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiHeader } from '@nestjs/swagger';

@ApiTags('training-sessions')
@ApiHeader({ name: 'x-role', enum: UserRole, description: 'Role of the requesting user', required: false })
@Controller('training-sessions')
export class TrainingSessionsController {
  constructor(private readonly trainingSessionsService: TrainingSessionsService) { }

  @Post()
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.TRAINER)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create session (Admin: Approved, Trainer: Pending)' })
  @ApiResponse({ status: 201, description: 'Session created.' })
  @ApiResponse({ status: 400, description: 'Invalid input.' })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  create(
    @Body() createTrainingSessionDto: CreateTrainingSessionDto,
    @Headers('x-role') role: UserRole,
    @Headers('x-user-id') userId: string
  ) {
    const user = { role, id: +userId };
    return this.trainingSessionsService.create(createTrainingSessionDto, user);
  }

  // A2:Action – Approve a session
  @Patch(':id/approve')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'A2:Action – Approve a pending session (Admin only)' })
  @ApiResponse({ status: 200, description: 'Session approved.' })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  @ApiResponse({ status: 404, description: 'Session not found.' })
  approve(@Param('id', ParseIntPipe) id: number) {
    return this.trainingSessionsService.approve(id);
  }

  // A2:Action – Reject a session
  @Patch(':id/reject')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'A2:Action – Reject a pending session (Admin only)' })
  @ApiResponse({ status: 200, description: 'Session rejected.' })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  @ApiResponse({ status: 404, description: 'Session not found.' })
  reject(@Param('id', ParseIntPipe) id: number) {
    return this.trainingSessionsService.reject(id);
  }

  @Get()
  @ApiOperation({ summary: 'Get all sessions (Scoped by Role)' })
  @ApiResponse({ status: 200, description: 'List of sessions.' })
  findAll(
    @Headers('x-role') role: any = UserRole.MITGLIED,
    @Headers('x-user-id') userId: string = '1'
  ) {
    const requestingUser = { role, id: parseInt(userId) };
    return this.trainingSessionsService.findAll(requestingUser);
  }

  @Get('next-event')
  @ApiOperation({ summary: 'Get next session for the logged-in user' })
  @ApiResponse({ status: 200, description: 'Next event returned.' })
  findNextEvent(@Headers('x-user-id') userId: string = '1') {
    return this.trainingSessionsService.findNextForUser(+userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single session by ID' })
  @ApiResponse({ status: 200, description: 'Session found.' })
  @ApiResponse({ status: 404, description: 'Session not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const session = await this.trainingSessionsService.findOne(id);
    if (!session) throw new NotFoundException(`Session with ID ${id} not found`);
    return session;
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.TRAINER)
  @ApiOperation({ summary: 'Update a session (Admin, Trainer only)' })
  @ApiResponse({ status: 200, description: 'Session updated.' })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  @ApiResponse({ status: 404, description: 'Session not found.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTrainingSessionDto: UpdateTrainingSessionDto
  ) {
    return this.trainingSessionsService.update(id, updateTrainingSessionDto);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a session (Admin only)' })
  @ApiResponse({ status: 204, description: 'Session deleted.' })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  @ApiResponse({ status: 404, description: 'Session not found.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.trainingSessionsService.remove(id);
  }

  // A2:Action – Register for a session
  @Post(':id/register')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'A2:Action – Register a user for a session' })
  @ApiResponse({ status: 200, description: 'Successfully registered.' })
  @ApiResponse({ status: 400, description: 'Invalid user id.' })
  @ApiResponse({ status: 404, description: 'Session or user not found.' })
  register(
    @Param('id', ParseIntPipe) id: number,
    @Body('userId', ParseIntPipe) userId: number
  ) {
    return this.trainingSessionsService.register(id, userId);
  }

  // A2:Action – Unregister from a session
  @Post(':id/unregister')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'A2:Action – Unregister a user from a session' })
  @ApiResponse({ status: 200, description: 'Successfully unregistered.' })
  @ApiResponse({ status: 400, description: 'Invalid user id.' })
  @ApiResponse({ status: 404, description: 'Session or user not found.' })
  unregister(
    @Param('id', ParseIntPipe) id: number,
    @Body('userId', ParseIntPipe) userId: number
  ) {
    return this.trainingSessionsService.unregister(id, userId);
  }
}
