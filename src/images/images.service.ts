import {  Inject,  Injectable,  Logger,NotFoundException, UnprocessableEntityException,} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import sharp from 'sharp';
import { fileTypeFromBuffer } from 'file-type';
import { EVENTS_REPOSITORY } from '../events/events.repository.js';
import type { EventsRepository } from '../events/events.repository.js';
import { STORAGE } from '../common/storage/constants/storage.constants.js';
import type { StorageService } from '../common/storage/interfaces/storage.interface.js';
import type { Event } from '../events/events.types.js';

@Injectable()
export class ImagesService {
  private readonly logger = new Logger(ImagesService.name);
  private readonly allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];

  constructor(
    @Inject(EVENTS_REPOSITORY)
    private readonly eventsRepository: EventsRepository,
    @Inject(STORAGE) private readonly storage: StorageService,
  ) {}

  async uploadEventImage(eventId: string, file: Express.Multer.File) {
    const event = this.eventsRepository.byId(eventId);
    if (!event) throw new NotFoundException('Event not found');

    const detectedType = await fileTypeFromBuffer(file.buffer);

    if (!detectedType || !this.allowedMimeTypes.includes(detectedType.mime)) {
      throw new UnprocessableEntityException(
        'Only JPEG, PNG, and WebP images are allowed',
      );
    }

    const imageId = randomUUID();
    const imageKey = `events/${imageId}.webp`;
    const thumbnailKey = `events/${imageId}-thumb.webp`;

    let fullImageStored = false;
    let thumbnailStored = false;

    const fullImage = await sharp(file.buffer, { failOn: 'error' })
      .rotate()
      .resize({
        width: 1200,
        height: 800,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality: 82 })
      .toBuffer();

    const thumbnail = await sharp(file.buffer, { failOn: 'error' })
      .rotate()
      .resize({ width: 320, height: 240, fit: 'cover' })
      .webp({ quality: 70 })
      .toBuffer();

    try {
      await this.storage.put(imageKey, fullImage, 'image/webp');
      fullImageStored = true;

      await this.storage.put(thumbnailKey, thumbnail, 'image/webp');
      thumbnailStored = true;

      const updatedEvent: Event = {
        ...event,
        imageKey,
        thumbnailKey,
        originalImageName: file.originalname,
        imageMimeType: detectedType.mime,
        imageSize: file.size,
      };

      this.eventsRepository.save(updatedEvent);

      await this.deleteOldImage(event.imageKey);
      await this.deleteOldImage(event.thumbnailKey);

      return {
        message: 'Event image uploaded successfully',
        imageUrl: this.storage.urlFor(imageKey),
        thumbnailUrl: this.storage.urlFor(thumbnailKey),
      };
    } catch (error) {
      if (thumbnailStored)
        await this.storage
          .delete(thumbnailKey)
          .catch(() => this.logger.error(`Failed to clean up ${thumbnailKey}`));
      if (fullImageStored)
        await this.storage
          .delete(imageKey)
          .catch(() => this.logger.error(`Failed to clean up ${imageKey}`));
      throw error;
    }
  }

  async deleteEventImage(eventId: string) {
    const event = this.eventsRepository.byId(eventId);
    if (!event) throw new NotFoundException('Event not found');

    if (!event.imageKey && !event.thumbnailKey) {
      throw new NotFoundException('This event does not have an image');
    }

    const updatedEvent: Event = {
      ...event,
      imageKey: undefined,
      thumbnailKey: undefined,
      originalImageName: undefined,
      imageMimeType: undefined,
      imageSize: undefined,
    };

    this.eventsRepository.save(updatedEvent);

    await this.deleteOldImage(event.imageKey);
    await this.deleteOldImage(event.thumbnailKey);

    return { message: 'Event image deleted successfully' };
  }

  private async deleteOldImage(key?: string): Promise<void> {
    if (!key) return;

    try {
      await this.storage.delete(key);
    } catch (error) {
      this.logger.error(
        `Unable to delete old image: ${key}`,
        error instanceof Error ? error.stack : undefined,
      );
    }
  }
}
