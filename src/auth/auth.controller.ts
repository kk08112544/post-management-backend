//auth.controller.ts
import { Controller, Get, Post, Body, Param, Res } from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { ApiTags } from '@nestjs/swagger';
import { LoginAuthDto } from './dto/login-auth.dto';

@ApiTags('api/auth')
@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async create(@Body() createAuthDto: CreateAuthDto, @Res() res:Response):Promise<any> {
    if(!createAuthDto.fname || !createAuthDto.lname || !createAuthDto.email || !createAuthDto.password || !createAuthDto.cpassword){
      return res.status(400).json({message: 'Content are not empty'})
    }
    try{
      if(createAuthDto.password === createAuthDto.cpassword){
        const data = await this.authService.create(createAuthDto);
        return res.status(201).json(data);
      }else{
        return res.send({message:'Password does not matches'});
      }
    }catch(error){
      return res.status(500).json({error:'Error creating user', details:error.message})
    }
  }

  @Post('login')
  async Login(@Body() loginAuthDto:LoginAuthDto, @Res() res:Response):Promise<any> {
     if(!loginAuthDto.email || !loginAuthDto.password){
      return res.status(400).send({message:'Email and Password are required'});
    }
    try{
      const user = await this.authService.validateUser(loginAuthDto.email, loginAuthDto.password);
      if(user === null){
        return res.status(401).json({message:'Invalid Email OR Active is False'});
      }
      if(typeof user === 'string'){
        return res.status(401).json({message:'Invalid Password'});
      }
      const loginResult = await this.authService.login(user);
      return res.status(200).json(loginResult);
    }catch(error){
      return res.status(500).json({message:'Error message',error:error.message});
    }
  }

  @Get(':email')
async checkEmail(@Param('email') email: string, @Res() res: Response) {
  try {
    const user = await this.authService.validateEmail(email);
    if (user) {
      return res.status(200).json({ exists: true , user });
    } else {
      return res.status(200).json({ exists: false });
    }
  } catch (error) {
    console.error('Check email error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}


 
 
}
