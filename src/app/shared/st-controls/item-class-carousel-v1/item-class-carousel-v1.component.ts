import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
  SimpleChanges,
  Output
} from "@angular/core";
import { LazyLoadEvent } from 'primeng/api';
import { environment } from "src/environments/environment";
import { CommonData } from "src/app/services/CommonData.service";
import { BasePageComponent } from "../../base.page.component";
import { Router } from "@angular/router";

@Component({
  selector: "item-class-carousel-v1",
  templateUrl: "./item-class-carousel-v1.component.html",
  styleUrls: ["./item-class-carousel-v1.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class ItemClassCarouselV1Component extends BasePageComponent
  implements OnInit {
  @Input() itemClasses: any[] = [];
  @Output() onItemClicked =  new EventEmitter();

  responsiveOptions: any;
  serverPath = environment.serverAPIURL;
  uploadedFiles: any[] = [];
  token = "";
  constructor(private router: Router) {
    super();
    this.responsiveOptions = [
      {
        breakpoint: "1024px",
        numVisible: 7,
        numScroll: 7
      },
      {
        breakpoint: "768px",
        numVisible: 6,
        numScroll: 5
      },
      {
        breakpoint: "560px",
        numVisible: 1,
        numScroll: 1
      }
    ];
  }

  ngOnInit() {
    this.token = CommonData.getCurrentToken();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes && changes.itemClasses) {
      this.itemClasses = changes.itemClasses.currentValue;
    }
  }

  onItemClassClicked($event) {
   this.onItemClicked.emit($event);
    /*if($event.ItemClassId) {
      const url = `shop/item-class`;
      let route = this.router.config.find(r => r.path === 'shop/item-class');
      route.data = { itemClassId: $event.ItemClassId, itemClassName: $event.ItemClassName };
      this.router.navigateByUrl(url);
   }*/
  }
}
