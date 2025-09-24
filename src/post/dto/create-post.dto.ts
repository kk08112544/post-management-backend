import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsBoolean, IsNumber, IsOptional } from 'class-validator';

export class CreatePostDto {


     @ApiProperty({ example: '' })
      @IsNotEmpty()
  @IsString()
    title:string;

     @ApiProperty({ example: '' })
      @IsOptional() 
      @IsString()
    content:string | null;

     @ApiProperty({ example: '' })
     @IsString()
    image_url:string;

    @ApiPropertyOptional({ example: false })
      @IsOptional() 
      @IsBoolean()
     published?: boolean;

    @ApiProperty({ example: '' })
    @IsNumber()
    authorId:number
}
