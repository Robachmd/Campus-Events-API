import { BadRequestException, Controller, Delete, Param, Post, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { ImagesService } from './images.service.js';
import { EventOwnershipGuard } from '../events/event-ownership.guard.js';

@Controller('events')
@UseGuards(EventOwnershipGuard)
export class ImagesController {
  constructor(private readonly imagesService: ImagesService) {}

  @Post(':id/image')
  @UseInterceptors(FileInterceptor('file', {
    storage: memoryStorage(),
    limits: { fileSize: 2 * 1024 * 1024, files: 1 },
    fileFilter: (req, file, callback) => {
      const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];
      if (!allowedMimeTypes.includes(file.mimetype)) return callback(new BadRequestException('File type not allowed'), false);
      callback(null, true);
    },
  }))
  async upload(@Param('id') eventId: string, @UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('A file is required');
    return this.imagesService.uploadEventImage(eventId, file);
  }

  @Delete(':id/image')
  async delete(@Param('id') eventId: string) {
    return this.imagesService.deleteEventImage(eventId);
  }
}