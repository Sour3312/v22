import { Service } from '@angular/core';
import { Subject } from 'rxjs';

@Service()
export class Shared {
    subject$= new Subject<any>();
}
