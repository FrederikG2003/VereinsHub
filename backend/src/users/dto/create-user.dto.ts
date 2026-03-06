import { IsString, IsEmail, IsEnum, IsOptional, MinLength, IsInt, Min, Max } from 'class-validator';
import { UserRole, MembershipStatus } from '../entities/user.entity';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
    @ApiProperty({ example: 'Max Mustermann' })
    @IsString()
    name: string;

    @ApiProperty({ example: 'max@vereinshub.de' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'password123', minLength: 6 })
    @IsString()
    @MinLength(6)
    password: string;

    @ApiProperty({ example: 25, required: false })
    @IsInt()
    @Min(1)
    @Max(120)
    @IsOptional()
    age?: number;

    @ApiProperty({ example: '+49 731 123456', required: false })
    @IsString()
    @IsOptional()
    contactInfo?: string;

    @ApiProperty({ example: 'Fußball', required: false })
    @IsString()
    @IsOptional()
    sport?: string;

    @ApiProperty({ enum: UserRole, default: UserRole.MITGLIED })
    @IsEnum(UserRole)
    @IsOptional()
    role?: UserRole;

    @ApiProperty({ enum: MembershipStatus, default: MembershipStatus.ACTIVE, required: false })
    @IsEnum(MembershipStatus)
    @IsOptional()
    membershipStatus?: MembershipStatus;
}
