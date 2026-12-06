import { IsNotEmpty, IsString } from 'class-validator';

export class WatchEventDto {
    @IsString()
    @IsNotEmpty()
    eventId: string;
}