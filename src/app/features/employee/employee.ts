import { Component, inject } from '@angular/core';
import { Shared } from '../../service/shared/shared';

@Component({
  imports: [],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee {
  servicee = inject(Shared);

  emit(event:any){debugger
    this.servicee.subject$.next(event.target.value)
  }
}
