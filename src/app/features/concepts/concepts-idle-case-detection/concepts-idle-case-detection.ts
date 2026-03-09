import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  ChangeDetectorRef,
  Inject,
  PLATFORM_ID,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { fromEvent, merge, timer, switchMap, startWith } from 'rxjs';

@Component({
  selector: 'app-concepts-idle-case-detection',
  imports: [CommonModule],
  templateUrl: './concepts-idle-case-detection.html',
  styleUrl: './concepts-idle-case-detection.css',
  standalone: true,
  // changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IdleDemoComponent implements OnInit {
  status = 'Active';
  countdown = 10;

  private countdownInterval: any;

  constructor(
    private cd: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) {}

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    const activity$ = merge(
      fromEvent(document, 'mousemove'),
      fromEvent(document, 'click'),
      fromEvent(document, 'keydown'),
    );

    activity$
      .pipe(
        startWith(null),
        switchMap(() => {
          this.resetCountdown();

          this.status = 'Active';
          this.cd.markForCheck();

          return timer(10000);
        }),
      )
      .subscribe(() => {
        this.status = 'User is Idle ⚠';
        this.startCountdown();

        this.cd.markForCheck();
      });
  }

  startCountdown() {
    this.countdown = 10;

    this.countdownInterval = setInterval(() => {
      this.countdown--;

      if (this.countdown === 0) {
        clearInterval(this.countdownInterval);

        this.status = 'Session Expired 🔒';
      }

      this.cd.markForCheck();
    }, 1000);
  }

  resetCountdown() {
    clearInterval(this.countdownInterval);
  }

  stayActive() {
    this.status = 'Active';
    this.resetCountdown();
    this.cd.markForCheck();
  }

  unlockSession() {
    this.status = 'Active';
    this.cd.markForCheck();
  }
}
