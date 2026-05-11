import {
  Component, Input, OnDestroy,
  ChangeDetectionStrategy, ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-secure-data-mask',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './secure-data-mask.component.html',
  styleUrls: ['./secure-data-mask.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SecureDataMaskComponent implements OnDestroy {

  @Input() sensitiveValue!: string;
  @Input() maskedValue!: string;
  @Input() label!: string;

  isRevealed = false;

  // LOCAL COPY — this is what gets cleared from state after 10s
  // sensitiveValue (@Input) stays in memory but we null this out
  private revealedValue: string | null = null;

  private revealTimer: ReturnType<typeof setTimeout> | null = null;
  readonly REVEAL_TIMEOUT_MS = 10_000;

  constructor(private cdr: ChangeDetectorRef) {}

  // Template reads from this — null when masked
  get displayValue(): string {
    return this.isRevealed && this.revealedValue
      ? this.revealedValue
      : this.maskedValue;
  }

  get ariaLiveMessage(): string {
    return this.isRevealed
      ? `${this.label} revealed. Will be hidden in 10 seconds.`
      : `${this.label} is hidden.`;
  }

  reveal(): void {
    this.revealedValue = this.sensitiveValue; // copy into local state
    this.isRevealed = true;
    this.cdr.markForCheck();
    this.startAutoMaskTimer();
  }

  mask(): void {
    this.isRevealed = false;
    this.revealedValue = null; // CLEARS unmasked value from local state
    this.clearTimer();
    this.cdr.markForCheck();
  }

  toggle(): void {
    this.isRevealed ? this.mask() : this.reveal();
  }

  private startAutoMaskTimer(): void {
    this.clearTimer();
    this.revealTimer = setTimeout(() => {
      this.isRevealed = false;
      this.revealedValue = null; // CLEARS unmasked value from local state
      this.cdr.markForCheck();
    }, this.REVEAL_TIMEOUT_MS);
  }

  private clearTimer(): void {
    if (this.revealTimer) {
      clearTimeout(this.revealTimer);
      this.revealTimer = null;
    }
  }

  ngOnDestroy(): void {
    this.clearTimer();
    this.revealedValue = null; // clean up on destroy too
  }
}