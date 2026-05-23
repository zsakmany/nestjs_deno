import { Controller, Get, Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import '@nestjs/platform-express';

class HelloService {
  hello() {
    return 'Hello World!'; // updated to return instead of console.log
  }
}

@Controller()
class HelloController {
  constructor(private helloService: HelloService) {}

  @Get('/')
  hello() {
    return this.helloService.hello();
  }
}

@Module({ providers: [HelloService], controllers: [HelloController] })
class AppModule {}
const app = await NestFactory.create(AppModule);
app.listen(3000);