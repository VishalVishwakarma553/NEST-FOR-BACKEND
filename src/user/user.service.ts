import { Injectable } from '@nestjs/common';
import { HelloService } from 'src/hello/hello.service';

@Injectable()
export class UserService {
    // injecting services from another module
    // hello module must exports it's helloService
    // User module must import HelloModule

    constructor(private readonly helloService:HelloService){}

    getAllUsers() {
        return [
            {
                id:1, name:"Vishal"
            },
            {
                id:2, name:"Anirudh"
            },
            {
                id:3, name:"Rahul"
            }
        ]
    }
    getUserByID(id:number){
        const user = this.getAllUsers().find((user) => user.id === id)
        return user
    }

    // Now to show welcome message we getHEllowithname service from hello module
    getWelcomeMessage(userId:number){
        const user = this.getUserByID(userId)
        if(!user){
            return "User not exist"
        }
        return this.helloService.getHelloWithName(user?.name)
    }
}
