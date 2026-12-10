import { Injectable } from '@nestjs/common';
import * as fs from 'fs/promises';
import * as path_ from 'node:path';

@Injectable()
export class FileService {
  async writeFile(path: string, data: string | NodeJS.ArrayBufferView) {
    const dir_path = path_.join(process.cwd(), 'assets');
    await fs.mkdir(dir_path, { recursive: true });
    return await fs.writeFile(path, data, 'utf-8');
  }
  async readFile(path: string) {
    return fs.readFile(path, 'utf-8');
  }
}
