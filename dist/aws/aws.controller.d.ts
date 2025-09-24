import { AwsService } from './aws.service';
import type { Response } from 'express';
export declare class AwsController {
    private readonly awsService;
    constructor(awsService: AwsService);
    create(file: Express.Multer.File, res: Response): Promise<any>;
}
