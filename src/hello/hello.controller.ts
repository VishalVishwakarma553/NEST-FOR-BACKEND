import { Controller, Get, Param, Query } from '@nestjs/common';
import { HelloService } from './hello.service';

@Controller('hello')
export class HelloController {
    constructor(private readonly helloService: HelloService){}

    @Get() //Route localhost:3000/hello  //But if put a string in get bracket then that string will be added as route
    getHello():string{
        return this.helloService.getHello()
    }

    @Get('user/:name') //Dynamic param
    getHelloName(@Param('name') name: string):string{
        return this.helloService.getHelloWithName(name)
    }

    @Get('user') // /user?name=vishal
    getHelloWithQuery(@Query('name') name: string):string {
        return this.helloService.getHelloWithName(name || "world")
    }
}
