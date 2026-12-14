import { Component, inject } from '@angular/core';
import { Shared } from '../../service/shared/shared';
import { Observable } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee {
  servicee = inject(Shared);

  emit(event: any) {
    debugger
    this.servicee.subject$.next(event.target.value)
  }

  constructor() {
    const promise = new Promise((resolve, reject) => {
      if (!true) {
        resolve('done');
      } else {
        reject('not')
      }
    })

    promise.then((val) => {
      console.log(val);
    }).catch((err) => {
      console.log(err);
    })

    // promise vs observable

    let news = new Observable((res) => {
      if (true) {
        res.next('found');
      } else {
        res.error('not found')
      }
    });
    news.subscribe({
      next: (val) => {
        console.log(val);
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
}
