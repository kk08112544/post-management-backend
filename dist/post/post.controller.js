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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostController = void 0;
const common_1 = require("@nestjs/common");
const post_service_1 = require("./post.service");
const create_post_dto_1 = require("./dto/create-post.dto");
const update_post_dto_1 = require("./dto/update-post.dto");
const jwt_auth_guard_1 = require("../token/jwt/jwt-auth.guard");
const swagger_1 = require("@nestjs/swagger");
let PostController = class PostController {
    postService;
    constructor(postService) {
        this.postService = postService;
    }
    async createNewPublishPost(createPostDto, res) {
        if (!createPostDto.title || !createPostDto.image_url || !createPostDto.authorId) {
            return res.status(400).json({ message: 'Content are not empty' });
        }
        try {
            const data = await this.postService.createNewPublishPost(createPostDto);
            return res.status(201).json(data);
        }
        catch (error) {
            return res.status(500).json({ error: 'Error creating Post', details: error.message });
        }
    }
    async createNewDraftPost(createPostDto, res) {
        if (!createPostDto.title || !createPostDto.image_url || !createPostDto.authorId) {
            return res.status(400).json({ message: 'Content are not empty' });
        }
        try {
            const data = await this.postService.createNewDraftPost(createPostDto);
            return res.status(201).json(data);
        }
        catch (error) {
            return res.status(500).json({ error: 'Error creating Post', details: error.message });
        }
    }
    async findAllPublishPost(res) {
        try {
            const post = await this.postService.findAllPublishPost();
            return res.status(200).json(post);
        }
        catch (error) {
            return res.status(500).json({ error: 'Error message' + error });
        }
    }
    async findAllDraftPost(res) {
        try {
            const post = await this.postService.findAllDraftPost();
            return res.status(200).json(post);
        }
        catch (error) {
            return res.status(500).json({ error: 'Error message' + error });
        }
    }
    async findOnePublishPost(id, res) {
        try {
            const post = await this.postService.findOne(id);
            if (post) {
                return res.status(200).json(post);
            }
            else {
                return res.status(404).json({ message: 'This Post Id ' + id + ' is not found' });
            }
        }
        catch (error) {
            return res.status(500).json({ error: "Error message" + error });
        }
    }
    async update(id, updatePostDto, res) {
        if (!updatePostDto.title && !updatePostDto.content && !updatePostDto.image_url &&
            !updatePostDto.authorId) {
            return res.status(400).send({ message: 'Content is not empty' });
        }
        try {
            const updatePost = await this.postService.update(id, updatePostDto);
            if (updatePost) {
                return res.status(201).json(updatePost);
            }
            else {
                return res.status(404).json({ error: 'This Post ID ' + id + 'is not found.' });
            }
        }
        catch (error) {
            return res.status(500).json({ error: 'Error message' });
        }
    }
    async updatePublished(id, res) {
        try {
            const updatePublished = await this.postService.updatePublished(id);
            if (updatePublished) {
                return res.status(201).json(updatePublished);
            }
            else {
                return res.status(404).json({ error: 'This Post ID ' + id + 'is not found.' });
            }
        }
        catch (error) {
            return res.status(500).json({ error: 'Error message' });
        }
    }
    async remove(id, res) {
        try {
            const deleteGame = await this.postService.deletePost(id);
            if (deleteGame) {
                return res.status(200).json({ message: 'Delete Post Id ' + id + ' is Successfully' });
            }
            else {
                return res.status(404).json({ message: 'This Post Id ' + id + 'is not found' });
            }
        }
        catch (error) {
            return res.status(500).json({ error: 'Error message' + error });
        }
    }
};
exports.PostController = PostController;
__decorate([
    (0, common_1.Post)('createNewPublishPost'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_post_dto_1.CreatePostDto, Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "createNewPublishPost", null);
__decorate([
    (0, common_1.Post)('createNewDraftPost'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_post_dto_1.CreatePostDto, Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "createNewDraftPost", null);
__decorate([
    (0, common_1.Get)('publish'),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "findAllPublishPost", null);
__decorate([
    (0, common_1.Get)('draft'),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "findAllDraftPost", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "findOnePublishPost", null);
__decorate([
    (0, common_1.Put)('updatePost/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_post_dto_1.UpdatePostDto, Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "update", null);
__decorate([
    (0, common_1.Put)('updatePublished'),
    __param(0, (0, common_1.Body)('id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "updatePublished", null);
__decorate([
    (0, common_1.Delete)('deletePost/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "remove", null);
exports.PostController = PostController = __decorate([
    (0, swagger_1.ApiTags)('api/post'),
    (0, common_1.Controller)('api/post'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    __metadata("design:paramtypes", [post_service_1.PostService])
], PostController);
//# sourceMappingURL=post.controller.js.map