import { Injectable } from '@nestjs/common';

@Injectable()
export class HelloService {
    getHello():string {
        return "HEllo NEst js"
    }
    getHelloWithName(name:string):string{
        return `Hello ${name}!`
    }
}
