import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { AwsModule } from './aws/aws.module';
import { PostModule } from './post/post.module';

@Module({
  imports: [AuthModule, AwsModule, PostModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
