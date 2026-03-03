import { Body, Controller, Get, Post } from "@nestjs/common"
import { ExampleService } from "./example.service";
import { CreateNameDto } from "./dto/name.dto";

@Controller("example")
export class ExampleController{
    
    constructor( private exampleService:ExampleService){};
    
    @Get() 
    getName(){
        return this.exampleService.getNames();
    }

    // todo use DTO and validation
    @Post("new")
    addName(@Body() dto: CreateNameDto){
        return dto;
    }

    @Post()
    createName(){
        return this.exampleService.createName();
    }
}