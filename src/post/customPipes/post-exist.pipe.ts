import { ArgumentMetadata, Injectable, NotFoundException, PipeTransform } from "@nestjs/common";
import { PostService } from "../post.service";



@Injectable()
export class PostExistPipe implements PipeTransform {
    constructor (private readonly postService:PostService){}

    transform(value: any, metadata: ArgumentMetadata) {
        try{
            this.postService.getOne(value)
        }catch(e){
            throw new NotFoundException(`Post with ID ${value} not exist`)
        }
        return value
    }
}