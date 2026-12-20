import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ConfigService } from '@nestjs/config';
import { StandardSchemaValidationPipe, Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const configService = app.get(ConfigService);
  const logger = new Logger('Bootstrap');

  app.use(cookieParser());
  app.useGlobalPipes(new StandardSchemaValidationPipe());

  app.enableCors({
    origin: configService.get<string>('FRONTEND_URL'),
    credentials: true,
  });

  app.setGlobalPrefix('api', {
    exclude: ['/'],
  });

  const PORT = configService.get<number>('PORT') ?? 3000;

  if (configService.get<string>('NODE_ENV') === 'development') {
    const config = new DocumentBuilder()
      .setTitle("Novice Ink. Writers' Club Reimagined")
      .setVersion('1.0')
      .build();

    const documentFactory = () =>
      SwaggerModule.createDocument(app, config, {
        operationIdFactory: (_, methodKey) => methodKey,
      });
    SwaggerModule.setup('api', app, documentFactory);
  }

  await app.listen(PORT);

  logger.log(`Nest.js Server successfully started on port ${PORT}!`);
}
bootstrap();
