import { ApiProperty } from '@nestjs/swagger';
import {  Matches, IsNotEmpty, IsString ,IsEmail} from 'class-validator';

export class CreateAuthDto {
        
    // id:number;

    @ApiProperty({ example: '' })
     @IsNotEmpty()
    fname: string;

    @ApiProperty({ example: '' })
     @IsNotEmpty()
    lname: string;

    @ApiProperty({ example: '' })
     @IsEmail()
    @Matches(/@gmail\.com$/, { message: 'Email must end with @gmail.com' })
    email: string;

     @ApiProperty({ example: '' })
      @IsNotEmpty()
      @Matches(/^[0-9a-zA-Z!@#$%^&*(),.?":{}|<>]+$/, {
  message: 'Password can only contain 0-9, a-z, A-Z and !@#$%^&*(),.?":{}|<>',
})
    password: string;

     @ApiProperty({ example: '' })
      @IsNotEmpty()
    cpassword: string;
}

