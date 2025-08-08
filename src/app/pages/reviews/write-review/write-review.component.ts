import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
} from "@angular/core";
import {
  SystemUser,
  CartDetail,
  Cart,
  OrderDetail,
  Customer,
} from "src/app/shared/models";
import { Router, ActivatedRoute } from "@angular/router";
import {
  CustomerService,
  CartService,
  OrderDetailService,
} from "src/app/services";
import { CommonData, MOP, LOB } from "src/app/services/CommonData.service";
import { BasePageComponent } from "src/app/shared/base.page.component";

import { environment } from 'src/environments/environment';

@Component({
  selector: "write-review",
  templateUrl: "./write-review.component.html",
  styleUrls: ["./write-review.component.scss", "../reviews.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class WriteReviewComponent extends BasePageComponent implements OnInit {
  orderDetail: OrderDetail;
  ratingValues = [{ id: 1, value: 'Extremely Sad' },{id: 2, value: 'Dissatisfied'},{id: 3, value: 'Fair'},{id: 4, value: 'Satisfied'},{id:5 , value: 'Delighted'}]
  customer: Customer;
  serverPath = environment.serverAPIURL;
  token = '';
  constructor(
    private activeRouter: ActivatedRoute,
    private orderDetailService: OrderDetailService
  ) {
    super();
  }

  async ngOnInit() {
    this.token = CommonData.getCurrentToken();
    this.customer = CommonData.getCurrentCustomer();
    let id = parseInt(this.activeRouter.snapshot.paramMap.get("id"));
    this.orderDetail = await this.orderDetailService.getById(id);
  }

  async updateOrderDetail() {
    const res = await this.orderDetailService.update(this.orderDetail);
    if (res) {
      this.messageService.add({key: 'status', severity: 'success', summary: 'Success', detail: 'Review has been added.!' })
    } else {
      this.messageService.add({key: 'status', severity: 'error', summary: 'Error', detail: 'Reveiw is not added!' })
    }
  }
}
