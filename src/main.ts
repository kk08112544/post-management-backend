import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
  .setTitle('My API')
  .setDescription('API description')
  .setVersion('1.0')
  .addBearerAuth(
    {
      type:'http',
      scheme:'bearer',
      bearerFormat:'JWT',
      in:'header',
    }
  )
  .build();

  const document = SwaggerModule.createDocument(app,config);
  SwaggerModule.setup('api',app,document);
   app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // ลบ fields ที่ไม่ได้อยู่ใน DTO
    forbidNonWhitelisted: true, // ขึ้น error ถ้ามี field ที่ไม่ใช่ DTO
    transform: true,
    
  }));
  app.enableCors({
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true, // ถ้าใช้ cookies / auth
  });
  
  await app.listen(5000);
}
bootstrap();
