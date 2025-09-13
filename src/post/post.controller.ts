import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common';
import { PostService } from './post.service';
import type { Post as postInterface } from './interfaces/post.interface';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostExistPipe } from './customPipes/post-exist.pipe';

@Controller('post')
export class PostController {
    constructor(private readonly postService:PostService){}

    @Get()
    getAll(@Query('search') search?: string):postInterface[]{
        const allPost = this.postService.getAllPosts()
        if(search){
            const extractedPost = allPost.filter((post) => post.title.toLowerCase().includes(search.toLowerCase()))
            return extractedPost
        }
        return allPost
    }
    @Get(":id")
    getOnePost(@Param('id', ParseIntPipe, PostExistPipe) id:number){
        return this.postService.getOne(id)
    }
    @Post('create')
    @HttpCode(HttpStatus.CREATED) //It will show http code and @Body capture frontend sent data
    create(@Body() createPostData: CreatePostDto):postInterface{
        return this.postService.create(createPostData)
    }
    @Put("update/:id")
    updatePost(@Param('id', ParseIntPipe, PostExistPipe)  id:number,
    @Body() updatePostData:UpdatePostDto):postInterface{
        return this.postService.update(id, updatePostData)
    }
    @Delete("delete/:id")
    deletePost(@Param('id', ParseIntPipe, PostExistPipe) id:number):{message: string}{
        return this.postService.delete(id)
    }
}
