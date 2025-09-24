"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const auth_service_1 = require("./auth.service");
const create_auth_dto_1 = require("./dto/create-auth.dto");
const swagger_1 = require("@nestjs/swagger");
const login_auth_dto_1 = require("./dto/login-auth.dto");
let AuthController = class AuthController {
    authService;
    constructor(authService) {
        this.authService = authService;
    }
    async create(createAuthDto, res) {
        if (!createAuthDto.fname || !createAuthDto.lname || !createAuthDto.email || !createAuthDto.password || !createAuthDto.cpassword) {
            return res.status(400).json({ message: 'Content are not empty' });
        }
        try {
            if (createAuthDto.password === createAuthDto.cpassword) {
                const data = await this.authService.create(createAuthDto);
                return res.status(201).json(data);
            }
            else {
                return res.send({ message: 'Password does not matches' });
            }
        }
        catch (error) {
            return res.status(500).json({ error: 'Error creating user', details: error.message });
        }
    }
    async Login(loginAuthDto, res) {
        if (!loginAuthDto.email || !loginAuthDto.password) {
            return res.status(400).send({ message: 'Email and Password are required' });
        }
        try {
            const user = await this.authService.validateUser(loginAuthDto.email, loginAuthDto.password);
            if (user === null) {
                return res.status(401).json({ message: 'Invalid Email OR Active is False' });
            }
            if (typeof user === 'string') {
                return res.status(401).json({ message: 'Invalid Password' });
            }
            const loginResult = await this.authService.login(user);
            return res.status(200).json(loginResult);
        }
        catch (error) {
            return res.status(500).json({ message: 'Error message', error: error.message });
        }
    }
    async checkEmail(email, res) {
        try {
            const user = await this.authService.validateEmail(email);
            if (user) {
                return res.status(200).json({ exists: true, user });
            }
            else {
                return res.status(200).json({ exists: false });
            }
        }
        catch (error) {
            console.error('Check email error:', error);
            return res.status(500).json({ message: 'Internal server error' });
        }
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)('signup'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_auth_dto_1.CreateAuthDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('login'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [login_auth_dto_1.LoginAuthDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "Login", null);
__decorate([
    (0, common_1.Get)(':email'),
    __param(0, (0, common_1.Param)('email')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "checkEmail", null);
exports.AuthController = AuthController = __decorate([
    (0, swagger_1.ApiTags)('api/auth'),
    (0, common_1.Controller)('api/auth'),
    __metadata("design:paramtypes", [auth_service_1.AuthService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map