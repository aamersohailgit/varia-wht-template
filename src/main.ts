import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = new DocumentBuilder()
    .setTitle('Varia Template API')
    .setDescription('API for Varia Template')
    .setVersion('1.0')
    .addTag('Varia Template API')
    .addServer('http://localhost:3000', 'Local')
    .addServer('https://api.varia.com', 'Production')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // remove extra properties from the request body
    forbidNonWhitelisted: true, // throw an error if extra properties are present - malicious one
    transform: true, // transform the request body to the DTO type
  }));
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
