import { Module } from '@nestjs/common';
import { HelloController } from './hello.controller';
import { HelloService } from './hello.service';

@Module({
  controllers: [HelloController],
  providers: [HelloService],
  // imports:[] //import module if needed those module services
  exports:[HelloService] //export services if needed in another module
})
export class HelloModule {}
