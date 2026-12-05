import { Module } from '@nestjs/common';
import { ImagesController } from './images.controller.js';
import { ImagesService } from './images.service.js';
import { EventsModule } from '../events/events.module.js';
import { StorageModule } from '../common/storage/storage.module.js';

@Module({
  imports: [EventsModule, StorageModule],
  controllers: [ImagesController],
  providers: [ImagesService],
})
export class ImagesModule {}