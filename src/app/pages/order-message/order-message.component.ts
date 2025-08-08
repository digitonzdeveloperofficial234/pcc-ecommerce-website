import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { SystemUser, Customer, Order, CustomerShopingList } from 'src/app/shared/models';
import { Router, ActivatedRoute } from '@angular/router';
import { CustomerService } from 'src/app/services';
import { CommonData, OrderTypeIds } from 'src/app/services/CommonData.service';
import { BasePageComponent } from 'src/app/shared/base.page.component';

@Component({
  selector: 'order-message',
  templateUrl: './order-message.component.html',
  styleUrls: ['./order-message.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class OrderMessageComponent extends BasePageComponent implements OnInit {
   customer: Customer;
   order: any;
   constructor(private acivatedRoute: ActivatedRoute, private router: Router) {
      super();
    }
   ngOnInit() {
      this.customer = CommonData.getCurrentCustomer(); 
      this.acivatedRoute.params.subscribe(data => {
      console.log(data);
         
         if(data) {
            this.order = data;
            console.log(this.order);
            // if (data.OrderId) {
            //    this.order = new Order(data);
            // } else {
            //    this.order = new CustomerShopingList(data);
            // }
         }
      });
    }

    getOrderDeliveryType(id) {
       if (+id == OrderTypeIds.HomeDelivery) return "Home Delivery"
       else return "Takeaway" 
    }

  
}
