import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AuthModule } from './auth/auth.module';
import { CacheConfig } from './config/cache.config';
import { CacheModule } from '@nestjs/cache-manager';
import { EmailModule } from './email/email.module';
import { UsersModule } from './users/users.module';
import { GenresModule } from './genres/genres.module';
import { CommentsModule } from './comments/comments.module';

@Module({
  imports: [
    AuthModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    CacheModule.registerAsync({ ...CacheConfig, isGlobal: true }),
    EmailModule,
    UsersModule,
    GenresModule,
    CommentsModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
