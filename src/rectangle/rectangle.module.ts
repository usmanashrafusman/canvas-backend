import { Global, Module } from '@nestjs/common';
import { RectangleService } from './rectangle.service';
import { RectangleGateway } from './rectangle.gateway';

@Global()
@Module({
  providers: [RectangleGateway, RectangleService],
})
export class RectangleModule {}
