import { Injectable } from "@nestjs/common";

@Injectable()
export class ExampleService{

     getNames(){
        return ["msayedq","msalihq"];
    }

    createName(){
        return "msayedq";
    }
}