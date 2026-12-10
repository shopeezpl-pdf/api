import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ZipService } from '../../services/zip.service.js';
import { FileService } from '../../services/file.service.js';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, ZipService, FileService],
})
export class AppModule {}
