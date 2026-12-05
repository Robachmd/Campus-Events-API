export interface Event{
    id:string;
    title:string;
    description:string;
    location:string;
    eventDate:string;
    category:string;
    isPublished:boolean;
    organizerId: number;
    imageKey?: string;
    thumbnailKey?: string;

    originalImageName?: string;
    imageMimeType?: string;
    imageSize?: number;
}
export interface Session{
    id:string;
    eventId:string;
    title:string;
    startsAt:string;
    endsAt:string;
    room:string;
}
export interface Page<T>{
    items:T[];
    total:number;
    page:number;
    limit:number;
    totalPages:number;
}