//auth.module.ts
import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaService } from 'src/prisma.service';
import { LocalStrategy } from 'src/token/local/local-strategy';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from 'src/token/constant/constant';
import { JwtStrategy } from 'src/token/jwt/jwt-strategy';

@Module({
  imports:[
    PassportModule,
    JwtModule.register({
      secret:jwtConstants.secret,
      signOptions:{expiresIn:'2h'},
    })
  ],
  controllers: [AuthController],
  providers: [AuthService,PrismaService,JwtStrategy,LocalStrategy],
  exports:[AuthService]
})
export class AuthModule {}
