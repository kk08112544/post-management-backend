import { Controller, Get, Post, Body, Put, Param, Delete,UseGuards, Res } from '@nestjs/common';
import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { LocalAuthGuard } from "src/token/local/local-auth.guard";
import { JwtAuthGuard } from "src/token/jwt/jwt-auth.guard";
import { ApiTags,ApiBearerAuth } from '@nestjs/swagger';
import type { Response } from 'express';

@ApiTags('api/post')
@Controller('api/post')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Post('createNewPublishPost')
  async createNewPublishPost(@Body() createPostDto: CreatePostDto, @Res() res:Response):Promise<any>{
    if(!createPostDto.title || !createPostDto.image_url || !createPostDto.authorId){
      return res.status(400).json({message: 'Content are not empty'})
    }
    try{
      const data = await this.postService.createNewPublishPost(createPostDto);
      return res.status(201).json(data);
    }catch(error){
      return res.status(500).json({error:'Error creating Post', details:error.message})
    }
  }

    @Post('createNewDraftPost')
  async createNewDraftPost(@Body() createPostDto: CreatePostDto, @Res() res:Response):Promise<any>{
    if(!createPostDto.title || !createPostDto.image_url || !createPostDto.authorId){
      return res.status(400).json({message: 'Content are not empty'})
    }
    try{
      const data = await this.postService.createNewDraftPost(createPostDto);
      return res.status(201).json(data);
    }catch(error){
      return res.status(500).json({error:'Error creating Post', details:error.message})
    }
  }

  @Get('publish')
  async findAllPublishPost(@Res() res:Response):Promise<any> {
    try{
      const post = await this.postService.findAllPublishPost();
      return res.status(200).json(post);
    }catch(error){
      return res.status(500).json({error:'Error message' + error});
    }
  }

   @Get('draft')
  async findAllDraftPost(@Res() res:Response):Promise<any> {
    try{
      const post = await this.postService.findAllDraftPost();
      return res.status(200).json(post);
    }catch(error){
      return res.status(500).json({error:'Error message' + error});
    }
  }

  @Get(':id')
  async findOnePublishPost(@Param('id') id: number, @Res() res:Response):Promise<any> {
    try{
      const post = await this.postService.findOne(id);
      if(post){
        return res.status(200).json(post);
      }else{
        return res.status(404).json({message:'This Post Id ' +  id  + ' is not found'})
      }
    }catch(error){
      return res.status(500).json({error:"Error message"+error})
    }
  }

  @Put('updatePost/:id')
  async update(@Param('id') id: number, @Body() updatePostDto: UpdatePostDto,@Res() res:Response):Promise<any> {
    if(!updatePostDto.title && !updatePostDto.content && !updatePostDto.image_url &&
       !updatePostDto.authorId
    ){
      return res.status(400).send({message:'Content is not empty'});
    }
    try{
      const updatePost = await this.postService.update(id,updatePostDto);
      if(updatePost){
        return res.status(201).json(updatePost);
      }else{
        return res.status(404).json({error:'This Post ID ' + id + 'is not found.'});
      }
    }catch(error){
      return res.status(500).json({ error: 'Error message' });
    }
  }

  @Put('updatePublished')
  async updatePublished(@Body('id') id:number,@Res() res:Response):Promise<any>{
    
    try{
      const updatePublished = await this.postService.updatePublished(id);
       if(updatePublished){
        return res.status(201).json(updatePublished);
      }else{
        return res.status(404).json({error:'This Post ID ' + id + 'is not found.'});
      }
    }catch(error){
       return res.status(500).json({ error: 'Error message' });
    }
  }

  @Delete('deletePost/:id')
  async remove(@Param('id') id: number, @Res() res:Response):Promise<any>  {
     try{
      const deleteGame = await this.postService.deletePost(id);
      if(deleteGame){
        return res.status(200).json({message:'Delete Post Id ' + id + ' is Successfully'});
      }else{
        return res.status(404).json({message:'This Post Id ' + id + 'is not found'});
      }
    }catch(error){
      return res.status(500).json({error:'Error message' + error});
    }
  }
}
