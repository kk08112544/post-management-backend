import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import type { Response } from 'express';
export declare class PostController {
    private readonly postService;
    constructor(postService: PostService);
    createNewPublishPost(createPostDto: CreatePostDto, res: Response): Promise<any>;
    createNewDraftPost(createPostDto: CreatePostDto, res: Response): Promise<any>;
    findAllPublishPost(res: Response): Promise<any>;
    findAllDraftPost(res: Response): Promise<any>;
    findOnePublishPost(id: number, res: Response): Promise<any>;
    update(id: number, updatePostDto: UpdatePostDto, res: Response): Promise<any>;
    updatePublished(id: number, res: Response): Promise<any>;
    remove(id: number, res: Response): Promise<any>;
}
