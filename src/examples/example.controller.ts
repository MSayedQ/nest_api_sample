import { Body, Controller, Get, Post, Query } from "@nestjs/common"
import { ExampleService } from "./example.service";
import { CreateNameDto } from "./dto/name.dto";

@Controller("example")
export class ExampleController{
    
    constructor( private exampleService:ExampleService){};
    
    @Get() 
    getName(){
        return this.exampleService.getNames();
    }

    @Post()
    createName(@Body() name: CreateNameDto){
        return this.exampleService.createName(name);
    }
}