import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import * as Joi from 'joi';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { TenantsModule } from './modules/tenants/tenants.module';
import { UsersModule } from './modules/users/users.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [
    // Global config with validation
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
        API_PORT: Joi.number().default(3001),
        API_CORS_ORIGINS: Joi.string().default('http://localhost:3000'),
        DATABASE_URL: Joi.string().required(),
        REDIS_HOST: Joi.string().default('localhost'),
        REDIS_PORT: Joi.number().default(6379),
        JWT_ACCESS_SECRET: Joi.string().required(),
        JWT_ACCESS_EXPIRATION: Joi.string().default('15m'),
        JWT_REFRESH_SECRET: Joi.string().required(),
        JWT_REFRESH_EXPIRATION: Joi.string().default('7d'),
        STRIPE_SECRET_KEY: Joi.string().optional(),
        STRIPE_WEBHOOK_SECRET: Joi.string().optional(),
        STRIPE_PLATFORM_FEE_PERCENT: Joi.number().default(10),
        S3_ENDPOINT: Joi.string().optional(),
        S3_REGION: Joi.string().default('us-east-1'),
        S3_BUCKET: Joi.string().default('marketplace-media'),
        S3_ACCESS_KEY: Joi.string().optional(),
        S3_SECRET_KEY: Joi.string().optional(),
      }),
    }),

    // Event system for cross-module communication
    EventEmitterModule.forRoot(),

    // Core modules
    DatabaseModule,

    // Feature modules
    AuthModule,
    TenantsModule,
    UsersModule,
    HealthModule,
  ],
})
export class AppModule {}
