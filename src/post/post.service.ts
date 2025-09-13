import { Injectable, NotFoundException } from '@nestjs/common';
import { Post } from './interfaces/post.interface';

@Injectable()
export class PostService {
    private posts: Post[] = [
        {
            id: 1,
            title:"first post",
            content:"This is the first post",
            authorName: "Vishal",
            createdAt:new Date()
        },
        {
            id: 2,
            title:"second post",
            content:"This is the second post",
            authorName: "Vishal",
            createdAt:new Date()
        }
    ]
    getAllPosts():Post[]{
        return this.posts
    }
    getOne(id:number):Post{
        const posts = this.posts.find((post) => post.id === id)
        if(!posts){
            throw new NotFoundException(`post with id ${id} not available`)
        }
        return posts
    }
    create(createPostData:Omit<Post, 'id' | 'createdAt'>):Post {
        const newPost: Post = {
            id: this.getNextId(),
            ...createPostData,
            createdAt:new Date()
        }
        this.posts.push(newPost)
        return newPost
    }

    private getNextId():number{
        return this.posts.length > 0 ? Math.max(...this.posts.map((post) => post.id))+1: 1
    }

    update(id:number, updatePostData: Partial<Omit<Post, "id"|"createdAt">>):Post{
        const currentPostIndexToEdit = this.posts.findIndex((post) => post.id === id)
        if(currentPostIndexToEdit === -1){
            throw new NotFoundException(`Post with Id ${id} not exist`)
        }
        this.posts[currentPostIndexToEdit] = {...this.posts[currentPostIndexToEdit], ...updatePostData, updatedAt: new Date()}
        return this.posts[currentPostIndexToEdit]
    }

    delete(id:number):{message: string}{
        const indexToBeDelete = this.posts.findIndex((post) => post.id === id)
        if(indexToBeDelete === -1){
            throw new NotFoundException(`Post with ${id} not exist`)

        }
        this.posts.splice(indexToBeDelete, 1)
        return {message: "Post deleted successfully"}
    }
}
