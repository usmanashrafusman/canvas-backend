import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { RectangleService } from './rectangle.service';
import { RectangleMovePayload } from './types';

@WebSocketGateway({
  cors: { origin: true, credentials: true },
  transports: ['websocket', 'polling'],
})
export class RectangleGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() server!: Server;
  constructor(private readonly rectangle: RectangleService) {}

  handleConnection(client: Socket) {
    client.emit('rectangles:state', this.rectangle.getAll());
  }

  handleDisconnect(_client: Socket) {}

  @SubscribeMessage('rectangle:add')
  onAdd(@ConnectedSocket() client: Socket) {
    const rect = this.rectangle.add();
    this.server.emit('rectangle:added', rect);
    return rect;
  }

  @SubscribeMessage('rectangle:move')
  onMove(
    @MessageBody() payload: RectangleMovePayload,
    @ConnectedSocket() client: Socket,
  ) {
    const updated = this.rectangle.move(payload.id, payload.x, payload.y);
    if (!updated) return;
    client.broadcast.emit('rectangle:moved', updated);
    return updated;
  }
}
