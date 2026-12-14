import { Injectable } from '@nestjs/common';
import { server } from 'typescript';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Nicole Robles';
  }
  getHealth(): any{
    return{
      servicer: 'resistance-api',
      autor: 'Nicole Robles',
      version:'0.0.1'
    };
  }
}
