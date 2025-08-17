import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RectangleModule } from './rectangle/rectangle.module';

@Module({
  imports: [RectangleModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
