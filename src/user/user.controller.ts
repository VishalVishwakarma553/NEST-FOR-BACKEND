import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
    // injecting user services
    constructor(private readonly userService: UserService){}

    @Get()
    getAllUser(){
        return this.userService.getAllUsers()
    }

    // Get user by id
    @Get(':id')
    getUserByID(@Param('id', ParseIntPipe) id:number){
        return this.userService.getUserByID(id)
    }

    @Get(':id/welcome')
    getWelcome(@Param("id", ParseIntPipe) id:number){
        return this.userService.getWelcomeMessage(id)
    }
}
