import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api')
  
  const config = new DocumentBuilder()
    .setTitle('Books API')
    .setDescription('Books API to web development capstone.')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config)

  SwaggerModule.setup('docs', app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);

  console.log('API rodando em http://localhost:3000');
  console.log('Docs disponíveis em http://localhost:3000/docs');
}

bootstrap();
