import { IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class UpdatePostDto {
    @IsOptional()
    @IsNotEmpty({message:"Title must be required"})
    @IsString({message:"Title must be string"})
    @MinLength(3, {message:"Title is too short"})
    @MaxLength(49,{message:"Title is too large"})
    title?:string;

    @IsOptional()
    @IsNotEmpty({message:"Content must be required"})
    @IsString({message:"Content must be string"})
    @MinLength(3, {message:"Content is too short"})
    content?:string

    @IsOptional()
    @IsNotEmpty({message:"authorName must be required"})
    @IsString({message:"authorName must be string"})
    @MinLength(3, {message:"authorName is too short"})
    authorName?:string
}