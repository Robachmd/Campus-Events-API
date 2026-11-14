import { EventsService } from './events.service.js';
import { Controller, Param,Get,Body, Post, Query,  } from '@nestjs/common';
import {FindEventsQueryDto} from './dto/find-events-query.dto.js';
import {CreateEventsDto} from './dto/create-event.dto.js'
@Controller('events')
export class EventsController {
    constructor(private readonly eventsService:EventsService){}
    @Get()
    findAll(@Query() query: FindEventsQueryDto){
        return this.eventsService.findAll(query)
    }
    @Get('upcoming')
    findUpcoming(){
        return this.eventsService.findUpcoming()
    }
    @Get(':id/sessions')
    findSessionByEvent(@Param("id") id:string){
        return this.eventsService.findSessionsByEvent(id)
    }

    @Get(':id/sessions/:sessionId')
    findSession(@Param("id") id:string,@Param("sessionId") sessionId:string){
        return this.eventsService.findSession(id,sessionId)
    }


    @Get(":id")
    findOne(@Param("id") id: string){
        return this.eventsService.findOne(id)
    }
    
    @Post()
    create(@Body() body: CreateEventsDto){
        return this.eventsService.create(body)
    }
}
