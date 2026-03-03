import { Injectable } from '@nestjs/common';


//* Interface defines structure of objects.

interface User {
  id: number;
  email: string;
  password: string;
}

//* Generics method 
function identity<T>(value: T): T {
  return value;
}
//Usage:
identity<string>("hello");
identity<number>(123);
//Real backend example:
interface ApiResponse<T> {
  success: boolean;
  data: T;
}


// this is the service of the application
@Injectable() // this is the injectable decorator(this is a decorator that allows the class to be injected as a dependency)
export class AppService { // this is the app service

  
  getHello(): string { // get the hello world message
    //* data type
    let name: string = "DevPath";
    let age: number = 25;
    let isActive: boolean = true;
   
    //* Usage of interface:
    const user: User = {
      id: 1,
      email: "test@mail.com",
      password: "123456",
    };

    //* Now: use generic type
    const response: ApiResponse<User> = {
      success: true,
      data: user,
    };

    return 'Hello World!';
  }

 

  getGreeting(name: string, lastName:string){ // get the greeting message
    return "Hello, " + name + " " + lastName + "!";
  }
}
