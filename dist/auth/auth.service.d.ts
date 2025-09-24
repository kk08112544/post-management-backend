import { CreateAuthDto } from './dto/create-auth.dto';
import { PrismaService } from 'src/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { User } from '@prisma/client';
export declare class AuthService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    create(createAuthDto: CreateAuthDto): Promise<any>;
    validateUser(email: string, password: string): Promise<any>;
    login(user: User): Promise<any>;
    validateEmail(email: string): Promise<{
        fname: string;
        lname: string;
        email: string;
        password: string;
        id: number;
    } | null>;
}
