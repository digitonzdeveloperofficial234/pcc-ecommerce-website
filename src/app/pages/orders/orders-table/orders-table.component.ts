import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
  SimpleChanges
} from "@angular/core";
import { TableData, TableDataCols } from "src/app/shared/st-controls/models";
import { OrderService } from 'src/app/services';
import { AppInjector } from 'src/app/app.module';
import { LazyLoadEvent } from 'primeng/api';
import { BasePageComponent } from 'src/app/shared/base.page.component';
import { Router } from '@angular/router';

@Component({
  selector: "orders-table",
  templateUrl: "./orders-table.component.html",
  encapsulation: ViewEncapsulation.None
})
export class OrdersTableComponent extends BasePageComponent  implements OnInit {
  @Input() orderTable:any;
  constructor(private router: Router){
    super();
  }
  ngOnInit() {

  }

  ngOnChanges(changes: SimpleChanges){
    if(changes && changes.orderTable) {
      if(changes.orderTable.currentValue){
        this.orderTable = changes.orderTable.currentValue;
      }
    }
  }

  orderSelected($event) {
    if ($event && $event.OrderId) {
      this.router.navigateByUrl(`/orders-detail/${$event.OrderId}`);
    }
  }
}
