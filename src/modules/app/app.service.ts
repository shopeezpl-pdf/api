import { Inject, Injectable } from '@nestjs/common';
import { ZipService } from '../../services/zip.service.js';
import { FileService } from '../../services/file.service.js';
import { randomUUID } from 'node:crypto';
import * as path from 'node:path';

@Injectable()
export class AppService {
  constructor(
    private zipService: ZipService,
    private fileService: FileService,
  ) {}

  getHello(): string {
    return 'Hello World!';
  }

  async test_(file: Express.Multer.File) {
    const cwd: string = path.join(process.cwd(), 'assets');
    const ext: string = file.originalname.split('.')[2];
    const path_absolute: string = path.join(
      cwd,
      `arquivo-${randomUUID()}.${ext}`,
    );

    await this.fileService.writeFile(path_absolute, file.buffer);
    const target = await this.zipService.unzip(path_absolute,cwd)

    return {
      message: 'yure',
      caminho: path_absolute,
      txt: target,
      statusCode: 201,
    };
  }
}
