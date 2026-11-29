import {Controller,Param,Get,Body,Post,Query,UseGuards, Req,} from '@nestjs/common';
import { EventsService } from './events.service.js';
import { FindEventsQueryDto } from './dto/find-events-query.dto.js';
import { CreateEventsDto } from './dto/create-event.dto.js';

import { Roles } from '../common/decorators/roles.decorator.js';
import { Public } from '../common/decorators/public.decorator.js';
import { ApiKeyGuard } from '../common/guards/api-key.guard.js';
import { ParseAreaPipe } from '../common/pipes/parse-area.pipe.js';
import type { AuthenticatedUser } from './event.policy.js';
import type { Request } from 'express';
interface RequestWithUser extends Request {
    user: AuthenticatedUser;
}
@Controller('events')
export class EventsController {
constructor(
private readonly eventsService: EventsService,
) {}

@Public()
@Get()
findAll(@Query() query: FindEventsQueryDto) {
return this.eventsService.findAll(query);
}

@Public()
@Get('upcoming')
findUpcoming() {
return this.eventsService.findUpcoming();
}

@Public()
@Get('by-area')
findByArea(@Query('area', ParseAreaPipe) area: string) {
return this.eventsService.findByArea(area);
}

@Public()
@Get(':id/sessions')
findSessionByEvent(@Param('id') id: string) {
return this.eventsService.findSessionsByEvent(id);
}

@Public()
@Get(':id/sessions/:sessionId')
findSession(
@Param('id') id: string,
@Param('sessionId') sessionId: string,
) {
return this.eventsService.findSession(id, sessionId);
}

@Public()
@Get(':id')
findOne(@Param('id') id: string) {
return this.eventsService.findOne(id);
}

@UseGuards(ApiKeyGuard)
@Post()
create(@Body() body: CreateEventsDto, @Req() request: RequestWithUser,) {
return this.eventsService.create(body, request.user);
}
}
