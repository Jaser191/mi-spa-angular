// Puntos 4, 5 y 6: Directiva personalizada que inyecta ElementRef, lee tracking tags y se suscribe al evento click
import { Directive, ElementRef, OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { fromEvent, Subscription } from 'rxjs';
import { trackearClick, TrackingState } from '../store/tracking.store';

@Directive({
  selector: '[appTrackearClick]',
  standalone: false
})
export class TrackearClickDirective implements OnDestroy {
  private sub: Subscription;

  constructor(
    private elRef: ElementRef<HTMLElement>,
    private store: Store<{ trackingState: TrackingState }>
  ) {
    // Suscripción a eventos del DOM para click
    this.sub = fromEvent(this.elRef.nativeElement, 'click').subscribe(() => {
      const tagsAttr = this.elRef.nativeElement.getAttribute('data-tracking-tags');
      if (tagsAttr) {
        const tags = tagsAttr.split(',').map(t => t.trim()).filter(Boolean);
        tags.forEach(tag => {
          this.store.dispatch(trackearClick({ tag }));
        });
      }
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
