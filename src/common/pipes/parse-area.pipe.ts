import {Injectable,PipeTransform,ArgumentMetadata,BadRequestException,} from '@nestjs/common';

type Area = 'Main Campus' | 'Business Block' | 'Engineering Block' | 'Technology Block';
const AREAS: Area[] = ['Main Campus', 'Business Block', 'Engineering Block', 'Technology Block'];

@Injectable()
export class ParseAreaPipe implements PipeTransform<string, Area> {
transform(value: string, metadata: ArgumentMetadata): Area {
    const normalised = AREAS.find(
        (area) => area.toLowerCase() === value.trim().toLowerCase(),
    );
    if (!AREAS.includes(normalised as Area)) {
    throw new BadRequestException(
        `${metadata.data} must be one of: ${AREAS.join(', ')}`,
    );
    }

    return normalised as Area;
}
}