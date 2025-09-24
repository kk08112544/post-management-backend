import { Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PrismaService } from 'src/prisma.service';
import { S3Client, PutObjectCommand, DeleteObjectCommand, S3 } from "@aws-sdk/client-s3";
import {Upload} from '@aws-sdk/lib-storage';
import * as dotenv from 'dotenv';
import { Post } from '@prisma/client';

@Injectable()
export class PostService {

  private bucketName: string;
  private s3:S3Client;

  constructor(private prisma: PrismaService) {
     this.bucketName = process.env.AWS_BUCKET_NAME!;
    this.s3 = new S3Client({
      region: process.env.AWS_REGION!,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    });
  }

  async createNewPublishPost(createPostDto: CreatePostDto):Promise<any> {
    const createNewPost = await this.prisma.post.create({
      data:{
        ...createPostDto,
        published:Boolean(true),
      }
    });

    return createNewPost;
  }

    async createNewDraftPost(createPostDto: CreatePostDto):Promise<any> {
    const createNewPost = await this.prisma.post.create({
      data:{
        ...createPostDto,
        published:Boolean(false),
      }
    });

    return createNewPost;
  }

  async findAllPublishPost():Promise<any> {
    return this.prisma.post.findMany({
       where: {
      published: true, // ✅ filter เฉพาะ post ที่ published = true
    },
      select:{
        id:true,
        title:true,
        content:true,
        image_url:true,
        published:true,
        authorId:true,
        user:{
         select:{
          fname:true,
          lname:true
         }
        }
      }
    });
  }

    async findAllDraftPost():Promise<any> {
    return this.prisma.post.findMany({
       where: {
      published: false, // ✅ filter เฉพาะ post ที่ published = true
    },
      select:{
        id:true,
        title:true,
        content:true,
        image_url:true,
        published:true,
        authorId:true,
        user:{
         select:{
          fname:true,
          lname:true
         }
        }
      }
    });
  }

  async findOne(id: number):Promise<any> {
   return this.prisma.post.findUnique({
      where:{id:Number(id)},
      select:{
        id:true,
        title:true,
        content:true,
        image_url:true,
        published:true,
        user:{
         select:{
          fname:true,
          lname:true
         }
        }
      }
    })
  }


   async removeOldImage(id:number): Promise<boolean>{
    const post = await this.prisma.post.findUnique({where: {id:Number(id)}});

    if(!post){
      console.error('Record not found.');
    }
    const img_url = post?.image_url;
    if(!img_url) return false;

    const urlParts = img_url.split('/');
    const key = urlParts.slice(4).join('/');

    console.log('S3 Key to delete : ',key);

    const command = new DeleteObjectCommand({
      Bucket: this.bucketName,
      Key:key,
    });

    await this.s3.send(command);

    return true

  }

  async update(id: number, updatePostDto: UpdatePostDto):Promise<Post> {
    const {title, content, image_url, published,authorId} = updatePostDto;

    const updateData: Partial<Post>={}
    if(title) updateData.title = title;
    if(content) updateData.content = content;
    if(image_url)  updateData.image_url = image_url;
    if(published) updateData.published = published;
    if(authorId) updateData.authorId = authorId

    if(image_url){
      try{
        await this.removeOldImage(id);
        console.log("Old image removed successfully");
      }catch(error){
        console.error("Failed to remove old image:", error.message);
      }
    }

    try{
      const updated = await this.prisma.post.update({
        where:{id:Number(id)},
        data:updateData,
      })
      return updated;
    }catch(error){
       console.error("Failed to update equipment:", error.message);
        throw error;
    }

  }

  async updatePublished(id:number):Promise<any>{
    return this.prisma.post.update({
      where:{
        id:Number(id)
      },
        data:{
          published:Boolean(true)
        }
    })
  }

  async deletePost(id: number) :Promise<any>{
    await this.removeOldImage(id);

    return this.prisma.post.delete({
      where:{
        id:Number(id)
      }
    });
  }
}
