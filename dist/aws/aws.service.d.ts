export declare class AwsService {
    private readonly s3;
    private readonly bucketName;
    constructor();
    UploadedFile(file: Express.Multer.File): Promise<{
        status: number;
        message: string;
        url: string;
        error?: undefined;
    } | {
        status: number;
        message: string;
        error: any;
        url?: undefined;
    }>;
}
