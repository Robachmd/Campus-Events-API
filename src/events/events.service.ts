import { Injectable, Inject, NotFoundException, Query } from '@nestjs/common';
import { EVENTS_REPOSITORY } from './events.repository.js';
import { FindEventsQueryDto } from './dto/find-events-query.dto.js';
import { Page,Event,Session } from './events.types.js';
import type {EventsRepository} from './events.repository.js'
import { CreateEventsDto } from './dto/create-event.dto.js';
@Injectable()
export class EventsService {
    constructor(@Inject(EVENTS_REPOSITORY)
    private readonly repo:EventsRepository,){}
    findAll(query: FindEventsQueryDto): Page<Event>{
        const {category,location,isPublished,page,limit,sortBy = 'eventDate',order = 'asc'}=query;
        let events= this.repo.all();
        if(category){
            events=events.filter(
                (event)=>event.category.toLowerCase()===category.toLowerCase(),
                );
    }
    if(location){
        events=events.filter(
            (event)=>event.location.toLowerCase()===location.toLowerCase(),
        )
    }
    if(isPublished!==undefined){
        events=events.filter(
            (event)=>event.isPublished===isPublished,
        );
    }
  
    const sortedEvents= [...events].sort((a,b)=>{
        const comparison=a[query.sortBy].localeCompare(b[query.sortBy])
        if (query.order==='asc'){
            return comparison
        }else{
            return -comparison
        }
    });

    const total= sortedEvents.length;
    const offset= (page-1)*limit;
    const items=sortedEvents.slice(offset,offset+limit);
    return {items,total,page,limit, totalPages:Math.ceil(total/limit),}

};
    findUpcoming(): Event[]{
        const today = new Date();
        today.setHours(0,0,0,0);
        return this.repo.all().filter((event)=>new Date(event.eventDate)>=today,)
    }

    findOne(id:string): Event{
        const event= this.repo.byId(id);
        if(!event){
            throw new NotFoundException('event not found');
        }
        return event
    }
    findSessionsByEvent(eventId:string):Session[]{
        const event=this.repo.byId(eventId);
        if(!event){
            throw new NotFoundException('event not found');
        }
        return this.repo.sessionByEventId(eventId)
    }
    findSession(eventId:string,sessionId:string):Session{
        const event=this.repo.byId(eventId);
        if(!event){
            throw new NotFoundException('event not found');
        }
        const session= this.repo.sessionById(sessionId);
        if(!session||session.eventId!==eventId){
            throw new NotFoundException('session not found');

        }
        return session;
    }
    create(dto:CreateEventsDto):Event{
        const event:Event={id:`evt- ${Date.now()}`,...dto};
        return this.repo.save(event)
    }

}
