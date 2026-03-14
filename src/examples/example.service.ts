import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateNameDto } from "./dto/name.dto";

@Injectable()
export class ExampleService{
    constructor(private prisma: PrismaService){}
     getNames(){
        return this.prisma.name.findMany({});
    }

    createName(nameData: CreateNameDto){
        return this.prisma.name.create({
            data:{name: nameData.name,}
        });
    }
}