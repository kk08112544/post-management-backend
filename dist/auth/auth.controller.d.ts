import type { Response } from 'express';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { LoginAuthDto } from './dto/login-auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    create(createAuthDto: CreateAuthDto, res: Response): Promise<any>;
    Login(loginAuthDto: LoginAuthDto, res: Response): Promise<any>;
    checkEmail(email: string, res: Response): Promise<Response<any, Record<string, any>>>;
}
