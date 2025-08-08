import { Component, OnInit, ViewEncapsulation, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { LazyLoadEvent } from 'primeng/api';
import { environment } from 'src/environments/environment';
import { ItemClassService } from 'src/app/services';
import { CommonData } from 'src/app/services/CommonData.service';
import { Router } from '@angular/router';
import { BasePageComponent } from '../../base.page.component';

@Component({
   selector: 'st-products-carousel',
   templateUrl: './products-carousel.component.html',
   styleUrls: ['./products-carousel.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class StProductsCarouselComponent extends BasePageComponent implements OnInit {
   @Input() items: any = [];
   @Input() title: string;
   @Input() backgroundColor?: string;


   @Output() onAddToCartClicked = new EventEmitter();
   @Output() onViewProductDetailClicked = new EventEmitter();

   responsiveOptions: any;
   serverPath = environment.serverAPIURL;
   token = '';
   constructor(private router: Router) {
      super();
      this.responsiveOptions = [
         {
            breakpoint: '1024px',
            numVisible: 3,
            numScroll: 3
         },
         {
            breakpoint: '768px',
            numVisible: 2,
            numScroll: 2
         },
         {
            breakpoint: '560px',
            numVisible: 1,
            numScroll: 1
         }
      ];
   }

   ngOnInit() {
      this.token = CommonData.getCurrentToken();
      console.log(this.items);
   }

   addToCart(item: any) {
      this.onAddToCartClicked.emit(item);
   }

   viewProductDetail(item: any) {
      this.onViewProductDetailClicked.emit(item);
   }

   ngOnChanges(changes: SimpleChanges) {
      if (changes && changes.items) {
        this.items = changes.items.currentValue;
      }
      console.log(this.items);
    }

}
