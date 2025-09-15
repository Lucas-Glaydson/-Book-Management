import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { RedocModule, RedocOptions } from '@jozefazz/nestjs-redoc'; 

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configuração da documentação OpenAPI
  const config = new DocumentBuilder()
    .setTitle('Books API')
    .setDescription('Books API to web development capstone.')
    .setVersion('1.0.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // Configura Redoc
  const redocOptions: RedocOptions = {
    theme: { colors: { primary: { main: '#350069ff' } } }
  };

  await RedocModule.setup('/docs', app, document, redocOptions);

  await app.listen(process.env.PORT ?? 3000);

  console.log('API rodando em http://localhost:3000');
  console.log('Docs disponíveis em http://localhost:3000/docs');
}

bootstrap();
