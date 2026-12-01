import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

const app = await NestFactory.create(AppModule);

app.enableCors();

const port = process.env.PORT || 3000;

await app.listen(port, '0.0.0.0');

console.log(`Application running on port ${port}`);
