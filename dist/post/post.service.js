"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const client_s3_1 = require("@aws-sdk/client-s3");
let PostService = class PostService {
    prisma;
    bucketName;
    s3;
    constructor(prisma) {
        this.prisma = prisma;
        this.bucketName = process.env.AWS_BUCKET_NAME;
        this.s3 = new client_s3_1.S3Client({
            region: process.env.AWS_REGION,
            credentials: {
                accessKeyId: process.env.AWS_ACCESS_KEY_ID,
                secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
            },
        });
    }
    async createNewPublishPost(createPostDto) {
        const createNewPost = await this.prisma.post.create({
            data: {
                ...createPostDto,
                published: Boolean(true),
            }
        });
        return createNewPost;
    }
    async createNewDraftPost(createPostDto) {
        const createNewPost = await this.prisma.post.create({
            data: {
                ...createPostDto,
                published: Boolean(false),
            }
        });
        return createNewPost;
    }
    async findAllPublishPost() {
        return this.prisma.post.findMany({
            where: {
                published: true,
            },
            select: {
                id: true,
                title: true,
                content: true,
                image_url: true,
                published: true,
                authorId: true,
                user: {
                    select: {
                        fname: true,
                        lname: true
                    }
                }
            }
        });
    }
    async findAllDraftPost() {
        return this.prisma.post.findMany({
            where: {
                published: false,
            },
            select: {
                id: true,
                title: true,
                content: true,
                image_url: true,
                published: true,
                authorId: true,
                user: {
                    select: {
                        fname: true,
                        lname: true
                    }
                }
            }
        });
    }
    async findOne(id) {
        return this.prisma.post.findUnique({
            where: { id: Number(id) },
            select: {
                id: true,
                title: true,
                content: true,
                image_url: true,
                published: true,
                user: {
                    select: {
                        fname: true,
                        lname: true
                    }
                }
            }
        });
    }
    async removeOldImage(id) {
        const post = await this.prisma.post.findUnique({ where: { id: Number(id) } });
        if (!post) {
            console.error('Record not found.');
        }
        const img_url = post?.image_url;
        if (!img_url)
            return false;
        const urlParts = img_url.split('/');
        const key = urlParts.slice(4).join('/');
        console.log('S3 Key to delete : ', key);
        const command = new client_s3_1.DeleteObjectCommand({
            Bucket: this.bucketName,
            Key: key,
        });
        await this.s3.send(command);
        return true;
    }
    async update(id, updatePostDto) {
        const { title, content, image_url, published, authorId } = updatePostDto;
        const updateData = {};
        if (title)
            updateData.title = title;
        if (content)
            updateData.content = content;
        if (image_url)
            updateData.image_url = image_url;
        if (published)
            updateData.published = published;
        if (authorId)
            updateData.authorId = authorId;
        if (image_url) {
            try {
                await this.removeOldImage(id);
                console.log("Old image removed successfully");
            }
            catch (error) {
                console.error("Failed to remove old image:", error.message);
            }
        }
        try {
            const updated = await this.prisma.post.update({
                where: { id: Number(id) },
                data: updateData,
            });
            return updated;
        }
        catch (error) {
            console.error("Failed to update equipment:", error.message);
            throw error;
        }
    }
    async updatePublished(id) {
        return this.prisma.post.update({
            where: {
                id: Number(id)
            },
            data: {
                published: Boolean(true)
            }
        });
    }
    async deletePost(id) {
        await this.removeOldImage(id);
        return this.prisma.post.delete({
            where: {
                id: Number(id)
            }
        });
    }
};
exports.PostService = PostService;
exports.PostService = PostService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PostService);
//# sourceMappingURL=post.service.js.map