import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Injectable()
export class NetworkingService {
  constructor(
    @Inject('AUTH_SERVICE') private readonly authServiceClient: ClientProxy,
  ) {}

  sendToAuthService(pattern: string, data: any): Observable<any> {
    return this.authServiceClient.send(pattern, data);
  }

  emitToAuthService(pattern: string, data: any): Observable<any> {
    return this.authServiceClient.emit(pattern, data);
  }
}
