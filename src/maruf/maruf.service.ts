import { Injectable } from '@nestjs/common';

@Injectable()
export class MarufService {
    getHello(): string {
        return 'Hello World From Maruf!';
    }

    getAll(): string {
        return 'This is all.';
    }
}
