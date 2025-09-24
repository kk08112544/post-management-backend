import { Controller, Post, UseInterceptors, Res, UploadedFile, UseGuards } from '@nestjs/common';
import { AwsService } from './aws.service';
import { CreateAwDto } from './dto/create-aws.dto';
import { ApiConsumes, ApiTags, ApiBody,ApiBearerAuth } from '@nestjs/swagger';
import type { Response } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import *as multer from 'multer'
import { LocalAuthGuard } from "src/token/local/local-auth.guard";
import { JwtAuthGuard } from "src/token/jwt/jwt-auth.guard";

@ApiTags('api/aws')
@Controller('api/aws')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class AwsController {
  constructor(private readonly awsService: AwsService) {}

  @Post('upload')
  @ApiConsumes('multipart/form-data')
  @ApiBody({type:CreateAwDto})
  @UseInterceptors(FileInterceptor('file',{storage:multer.memoryStorage()}))
  async create(@UploadedFile() file:Express.Multer.File, @Res() res:Response):Promise<any> {
    if(!file){
      return res.status(400).json({message:'No file Uploaded'});
    }

    const result = await this.awsService.UploadedFile(file)

    if(result.status === 201){
      return res.status(201).json(result);
    }else{
      return res.status(500).json(result);
    }
  }

}
