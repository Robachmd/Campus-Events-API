import { IsBoolean,IsDateString,IsNotEmpty,IsString, } from "class-validator";
export class CreateEventsDto{
    @IsString()
    @IsNotEmpty()
    title!:string;

    @IsString()
    @IsNotEmpty()
    description!:string;

    @IsString()
    @IsNotEmpty()
    location!:string;

    @IsDateString()
    eventDate!:string

    @IsString()
    @IsNotEmpty()
    category!:string;

    @IsBoolean()
    isPublished!:boolean
}