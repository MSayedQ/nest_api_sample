import { IsString } from "class-validator";

export class CreateNameDto{
    @IsString()
    name: string;
}