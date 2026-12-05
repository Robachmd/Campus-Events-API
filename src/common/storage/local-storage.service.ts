import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { mkdir, writeFile, unlink } from 'node:fs/promises';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';

import type { StorageService } from './interfaces/storage.interface.js';

@Injectable()
export class LocalStorageService implements StorageService {
  private readonly root: string;

  constructor(private readonly configService: ConfigService) {
    const uploadDirectory = this.configService.getOrThrow<string>('UPLOAD_DIR');

    this.root = resolve(process.cwd(), uploadDirectory);
  }

  private resolveSafePath(key: string): string {
    if (!key || isAbsolute(key)) {
      throw new Error('Invalid storage key');
    }

    const fullPath = resolve(this.root, key);
    const relativePath = relative(this.root, fullPath);

    if (!relativePath || relativePath === '..' || relativePath.startsWith(`..${sep}`) || isAbsolute(relativePath) ) {
        throw new Error('Storage path escape detected');
    }

    return fullPath;
}

async put(key: string, body: Buffer, _contentType: string): Promise<void> {
    try {
        const fullPath = this.resolveSafePath(key);

        await mkdir(dirname(fullPath), {
        recursive: true,
        });

        await writeFile(fullPath, body, {
        flag: 'wx',
        });
    } catch (error) {
        if (
        error instanceof Error &&
        error.message === 'Storage path escape detected'
        ) {
        throw error;
        }

        if (error instanceof Error && error.message === 'Invalid storage key') {
        throw error;
        }

        throw new InternalServerErrorException('Unable to store uploaded file');
    }
}

    async delete(key: string): Promise<void> {
    try {
        const fullPath = this.resolveSafePath(key);

        await unlink(fullPath);
    } catch (error) {
        if (
        error instanceof Error &&
        'code' in error &&
        error.code === 'ENOENT'
      ) {
        return;
      }

      if (
        error instanceof Error &&
        (error.message === 'Storage path escape detected' ||
          error.message === 'Invalid storage key')
      ) {
        throw error;
      }

      throw new InternalServerErrorException('Unable to delete stored file');
    }
  }

  urlFor(key: string): string {
    this.resolveSafePath(key);

    const encodedKey = key
      .split('/')
      .map((segment) => encodeURIComponent(segment))
      .join('/');

    return `/static/${encodedKey}`;
  }
}
