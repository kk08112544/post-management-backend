import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PrismaService } from 'src/prisma.service';
import { Post } from '@prisma/client';
export declare class PostService {
    private prisma;
    private bucketName;
    private s3;
    constructor(prisma: PrismaService);
    createNewPublishPost(createPostDto: CreatePostDto): Promise<any>;
    createNewDraftPost(createPostDto: CreatePostDto): Promise<any>;
    findAllPublishPost(): Promise<any>;
    findAllDraftPost(): Promise<any>;
    findOne(id: number): Promise<any>;
    removeOldImage(id: number): Promise<boolean>;
    update(id: number, updatePostDto: UpdatePostDto): Promise<Post>;
    updatePublished(id: number): Promise<any>;
    deletePost(id: number): Promise<any>;
}
