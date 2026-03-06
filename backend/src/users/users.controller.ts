import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, UseGuards, Headers, HttpCode, HttpStatus, NotFoundException, ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiHeader, ApiProperty } from '@nestjs/swagger';
import { UserRole, MembershipStatus } from './entities/user.entity';
import { RolesGuard } from './roles.guard';
import { Roles } from './roles.decorator';
import { IsEnum } from 'class-validator';

class AssignRoleDto {
  @ApiProperty({ enum: UserRole })
  @IsEnum(UserRole)
  role: UserRole;
}

class UpdateMembershipDto {
  @ApiProperty({ enum: MembershipStatus })
  @IsEnum(MembershipStatus)
  status: MembershipStatus;
}

import { IsString, IsOptional } from 'class-validator';

class LoginDto {
  @ApiProperty()
  @IsString()
  email: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  password?: string;
}

@ApiTags('users')
@ApiHeader({ name: 'x-role', enum: UserRole, description: 'Role of the requesting user', required: false })
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login user' })
  @ApiResponse({ status: 200, description: 'Login successful.' })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  async login(@Body() loginDto: LoginDto) {
    const user = await this.usersService.findByEmail(loginDto.email);

    if (!user || user.password !== loginDto.password) {
      throw new UnauthorizedException('Ungültige E-Mail oder Passwort');
    }
    return user;
  }

  @Post()
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new member (Admin only)' })
  @ApiResponse({ status: 201, description: 'Member created.' })
  @ApiResponse({ status: 400, description: 'Invalid input.' })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Public registration for new users' })
  @ApiResponse({ status: 201, description: 'Registration successful.' })
  @ApiResponse({ status: 400, description: 'Invalid input or duplicate.' })
  register(@Body() createUserDto: CreateUserDto) {
    createUserDto.role = UserRole.MITGLIED as any;
    return this.usersService.create(createUserDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all members (scoped by role)' })
  @ApiResponse({ status: 200, description: 'List of members.' })
  findAll(
    @Headers('x-role') role: UserRole = UserRole.MITGLIED,
    @Headers('x-user-id') userId: string = '1',
  ) {
    const requestingUser = { role, id: parseInt(userId) };
    return this.usersService.findAll(requestingUser);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single member by ID' })
  @ApiResponse({ status: 200, description: 'Member found.' })
  @ApiResponse({ status: 404, description: 'Member not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const user = await this.usersService.findOne(id);
    if (!user) throw new NotFoundException(`Member with ID ${id} not found`);
    return user;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a member (Admin or self)' })
  @ApiResponse({ status: 200, description: 'Member updated.' })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  @ApiResponse({ status: 404, description: 'Member not found.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
    @Headers('x-role') role: string,
    @Headers('x-user-id') userId: string,
  ) {
    if (role !== UserRole.ADMIN && parseInt(userId) !== id) {
      throw new ForbiddenException('Du kannst nur dein eigenes Profil bearbeiten');
    }
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a member (Admin only)' })
  @ApiResponse({ status: 204, description: 'Member deleted.' })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  @ApiResponse({ status: 404, description: 'Member not found.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.remove(id);
  }

  // A2:Action – Assign a role to a member
  @Patch(':id/assign-role')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'A2:Action – Assign a role to a member (Admin only)' })
  @ApiResponse({ status: 200, description: 'Role assigned.' })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  @ApiResponse({ status: 404, description: 'Member not found.' })
  assignRole(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: AssignRoleDto,
  ) {
    return this.usersService.assignRole(id, body.role);
  }

  // A2:Action – Update membership status of a member
  @Patch(':id/membership-status')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'A2:Action – Update membership status (Admin only)' })
  @ApiResponse({ status: 200, description: 'Membership status updated.' })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  @ApiResponse({ status: 404, description: 'Member not found.' })
  updateMembershipStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateMembershipDto,
  ) {
    return this.usersService.updateMembershipStatus(id, body.status);
  }
}
