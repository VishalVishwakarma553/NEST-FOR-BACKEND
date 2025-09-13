import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HelloModule } from './hello/hello.module';
import { UserModule } from './user/user.module';
import { ConfigModule } from '@nestjs/config';
import { PostModule } from './post/post.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true //Make the env(configuration file) globally available
    })
    ,HelloModule, UserModule, PostModule],
  controllers: [AppController],
  providers: [AppService],

})
export class AppModule {}
