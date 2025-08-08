import { Component, ElementRef, NgZone, Inject, PLATFORM_ID, ChangeDetectorRef } from "@angular/core";
import { Carousel } from 'primeng/carousel';
import { WINDOW } from '@ng-toolkit/universal';
import { BehaviorSubject } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
})
export class AppComponent extends Carousel {
  title = "";
  constructor(@Inject(WINDOW) private window: Window, public el: ElementRef, public zone: NgZone,
  cd: ChangeDetectorRef,
  @Inject(PLATFORM_ID) private platformId: any
  ) {
    super(el, zone, cd);
    Carousel.prototype.changePageOnTouch = (e, diff) => {};
    Carousel.prototype.onTouchMove = (e) => {};
    AppComponent.isBrowser.next(isPlatformBrowser(platformId));
  }


  static isBrowser = new BehaviorSubject<boolean>(null);

  onActivate(event) {
    this.window.scroll(0, 0);
  }
}
