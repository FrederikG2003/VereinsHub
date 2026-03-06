import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UsersService } from './users/users.service';
import { TrainingSessionsService } from './training-sessions/training-sessions.service';
import { TournamentResultsService } from './tournament-results/tournament-results.service';
import { User, UserRole, MembershipStatus } from './users/entities/user.entity';
import { SessionType, SessionStatus, TrainingSession } from './training-sessions/entities/training-session.entity';
import { EventResult } from './tournament-results/entities/tournament-result.entity';

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);

    const usersService = app.get(UsersService);
    const trainingSessionsService = app.get(TrainingSessionsService);
    const tournamentResultsService = app.get(TournamentResultsService);

    console.log('Starte Seed...');

    const admin = await usersService.create({
        name: 'Admin Test',
        email: 'test@vereinshub.com',
        password: 'Passwort123',
        role: UserRole.ADMIN,
        age: 35,
        sport: 'Allgemein',
        membershipStatus: MembershipStatus.ACTIVE,
    } as any);

    const trainer1 = await usersService.create({
        name: 'Jonas Birkenzeller',
        email: 'jonas.birkenzeller@gmail.com',
        password: 'Passwort123',
        role: UserRole.TRAINER,
        age: 30,
        sport: 'Kyorugi',
        contactInfo: '0151 1234567',
    } as any);

    const trainer2 = await usersService.create({
        name: 'Dennis Kryschmaruk',
        email: 'Dennis.Kryschmaruk@gmail.com',
        password: 'Passwort123',
        role: UserRole.TRAINER,
        age: 32,
        sport: 'Poomsae',
    } as any);

    const members: any[] = [];

    members.push(await usersService.create({
        name: 'Frederik Götting',
        email: 'frederik.goetting@gmail.com',
        password: 'Passwort123',
        role: UserRole.MITGLIED,
        age: 26,
        sport: 'Kyorugi',
        membershipStatus: MembershipStatus.ACTIVE,
    } as any));

    members.push(await usersService.create({
        name: 'Katharina Heduschka',
        email: 'katharina.heduschka@gmail.com',
        password: 'Passwort123',
        role: UserRole.MITGLIED,
        age: 25,
        sport: 'Poomsae',
        membershipStatus: MembershipStatus.ACTIVE,
    } as any));

    const firstNames = ['Laura', 'Max', 'Julia', 'Leon', 'Anna'];
    const lastNames = ['Müller', 'Schmidt', 'Weber', 'Wagner', 'Becker'];
    for (let i = 0; i < 5; i++) {
        members.push(await usersService.create({
            name: `${firstNames[i]} ${lastNames[i]}`,
            email: `${firstNames[i].toLowerCase()}.${lastNames[i].toLowerCase()}@beispiel.de`,
            password: 'Passwort123',
            role: UserRole.MITGLIED,
            age: 20 + i,
            sport: i % 2 === 0 ? 'Kyorugi' : 'Poomsae',
            membershipStatus: MembershipStatus.ACTIVE,
        } as any));
    }

    const sessionTitles = [
        'Wettkampftraining', 'Kindertraining U12', 'Techniktraining Anfänger',
        'Vorbereitung Prüfung', 'Ausdauer & Krafttraining', 'Anfängerkurs',
        'Freies Training', 'Leistungsgruppe'
    ];

    const sessions: any[] = [];
    for (let i = 0; i < 8; i++) {
        const isPast = i < 3;
        const date = new Date();
        date.setDate(date.getDate() + (isPast ? -(i + 1) : (i * 2) + 1));
        date.setHours(18, 0, 0, 0);

        const session = await trainingSessionsService.create({
            title: sessionTitles[i],
            description: `Intensives Training mit Fokus auf ${(i % 2 === 0) ? 'Technik' : 'Kondition'}. Bitte pünktlich erscheinen.`,
            type: i % 4 === 0 ? SessionType.TOURNAMENT : SessionType.TRAINING,
            date: date as any,
            durationMinutes: 90,
            maxParticipants: 15,
            coachId: i % 2 === 0 ? trainer1.id : trainer2.id,
        } as any, { role: UserRole.ADMIN, id: admin.id });

        sessions.push(session);

        if (!isPast) {
            await trainingSessionsService.register(session.id, members[0].id);
            await trainingSessionsService.register(session.id, members[1].id);
        }
    }

    const eventNames = [
        'BaWü Meisterschaft Kyorugi', 'Park Pokal Sindelfingen', 'Gürtelprüfung zum 1. Dan',
        'Deutsche Meisterschaft Poomsae', 'Tübingen Cup'
    ];

    for (let i = 0; i < 5; i++) {
        const date = new Date();
        date.setDate(date.getDate() - ((i + 1) * 10));

        let currentMemberId = members[i % members.length].id;
        if (i === 0) {
            currentMemberId = trainer2.id;
        }

        await tournamentResultsService.create({
            eventName: eventNames[i],
            date: date.toISOString(),
            result: i === 0 ? EventResult.FIRST : (i === 1 ? EventResult.SECOND : EventResult.PARTICIPATION),
            memberId: currentMemberId,
            notes: i % 2 === 0 ? 'Hervorragende Leistung' : 'Gute Technik, weiter so',
        } as any);
    }

    console.log('Seed abgeschlossen!');
    await app.close();
}

bootstrap();
