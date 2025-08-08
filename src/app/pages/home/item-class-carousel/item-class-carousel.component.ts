import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { LazyLoadEvent } from 'primeng/api';
import { environment } from 'src/environments/environment';
import { ItemClassService } from 'src/app/services';
import { CommonData } from 'src/app/services/CommonData.service';
import { BasePageComponent } from '../../../shared/base.page.component';

@Component({
  selector: 'item-class-carousel',
  templateUrl: './item-class-carousel.component.html',
  styleUrls:['./item-class-carousel.component.scss'] ,
   encapsulation: ViewEncapsulation.None
})
export class ItemClassCarouselComponent extends BasePageComponent implements OnInit {
  itemClasses: any;
  responsiveOptions: any;
  lazyLoadEvent: LazyLoadEvent;
  serverPath = environment.serverAPIURL;
  uploadedFiles: any[] = [];
  token = '';
  constructor(
     private itemClassProducts: ItemClassService
  ) {
     super();
     this.responsiveOptions = [
        {
           breakpoint: '1024px',
           numVisible: 8,
           numScroll: 8
        },
        {
           breakpoint: '768px',
           numVisible: 6,
           numScroll: 6
        },
        {
           breakpoint: '560px',
           numVisible: 1,
           numScroll: 1
        }
     ];
  }

  ngOnInit() {
     this.lazyLoadEvent = new Object();
     this.lazyLoadEvent.first = 0;
     this.lazyLoadEvent.rows = 6 ;
     this.loadLists();
     this.token = CommonData.getCurrentToken();
  }

  async loadLists() {
     this.itemClasses = await this.itemClassProducts.getAllLL(null , this.lazyLoadEvent);
  }


  
  
}
