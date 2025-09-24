//auth.service.ts
import { Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { PrismaService } from 'src/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { Prisma } from '@prisma/client';
import { LoginAuthDto } from './dto/login-auth.dto';
import { User } from '@prisma/client';


@Injectable()
export class AuthService {

   constructor(private prisma: PrismaService, private jwtService: JwtService) {}


  async create(createAuthDto: CreateAuthDto):Promise<any> {
      try{
        const hashedPassword = await bcrypt.hash(createAuthDto.password, 10);

    const createdUser = await this.prisma.user.create({
      data: {
        fname: createAuthDto.fname.toLowerCase(),
        lname: createAuthDto.lname.toLowerCase(),
        email: createAuthDto.email.toLowerCase(),
        password: hashedPassword,
      },
      select: {
        id: true,
        fname: true,
        lname: true,
        email: true,
      },
    });

    const token = this.jwtService.sign({
      userId: createdUser.id,
      email: createdUser.email,
    });
    console.log(createdUser,token)

    return { user: createdUser, token };
      }catch(error){
         console.error('Signup service error:', error); // 🔍 log error จริง
         return error;
      }
  }

   async validateUser(email: string, password: string): Promise<any>{
  const user = await this.prisma.user.findUnique({
    where: {email: String(email.toLowerCase())}})

  if(!user){
    return null;
  }
  
  const isMatch = await bcrypt.compare(password, user.password);

  if(isMatch){
    return user;
  }else if (!isMatch){
    return 'Password not matches';
  }
 }

   async login(user:User):Promise<any>{
     const payload = {email:user.email, sub:user.id};
     const token = this.jwtService.sign(payload);

     return {
      user:{
        ...user,
        token
      }
     };
  }


  async validateEmail(email: string) {
     return this.prisma.user.findUnique({ where: { email: String(email.toLowerCase()) } });
  }

}
