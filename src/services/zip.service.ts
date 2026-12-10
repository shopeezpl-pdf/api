import { BadRequestException, Injectable } from '@nestjs/common';
import { once } from 'events';
import { createWriteStream } from 'fs';
import { mkdir } from 'fs/promises';
import { pipeline } from 'stream/promises';
import { Readable } from 'stream';
import * as path from 'path';
import * as yauzl from 'yauzl';

const open = (p: string) =>
  new Promise<yauzl.ZipFile>((res, rej) =>
    yauzl.open(p, { lazyEntries: true }, (err, zf) =>
      err || !zf ? rej(err) : res(zf),
    ),
  );

let path_target: string

const openStream = (zf: yauzl.ZipFile, entry: yauzl.Entry) =>
  new Promise<Readable>((res, rej) =>
    zf.openReadStream(entry, (err, s) => (err || !s ? rej(err) : res(s))),
  );

@Injectable()
export class ZipService {
  constructor() {}
  async unzip(zip_path: string, destino: string) {
    const raiz = path.resolve(destino);
    const zf = await open(zip_path);

    try {
      for (let i = 0; i < zf.entryCount; i++) {
        zf.readEntry();
        const [entry] = (await once(zf, 'entry')) as [yauzl.Entry];

        const target = path.resolve(raiz, entry.fileName);
        if (!target.startsWith(raiz + path.sep))
          throw new BadRequestException(`Caminho inseguro: ${entry.fileName}`);

        if (entry.fileName.endsWith('/')) {
          await mkdir(target, { recursive: true });
          continue;
        }
        path_target = target
        await mkdir(path.dirname(target), { recursive: true });
        await pipeline(await openStream(zf, entry), createWriteStream(target));
      }
    } finally {
      zf.close();
      return path_target
    }
  }
}
