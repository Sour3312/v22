import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Shared } from '../../service/shared/shared';

@Component({
  imports: [],
  selector: 'app-guest',
  styleUrl: './guest.css',
  templateUrl: './guest.html',
  changeDetection: ChangeDetectionStrategy.Default
})
export class Guest implements OnInit {
  shared = inject(Shared);
  // cdr = inject(ChangeDetectorRef);

  receivedData = '';

  ngOnInit() {
    debugger
    console.log('Guest component initialized');
    this.shared.subject$.subscribe(value => {
      this.receivedData = value;
            // this.cdr.markForCheck();      
    });
  }
}
