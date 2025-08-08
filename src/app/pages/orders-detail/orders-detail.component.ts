import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
  OnDestroy,
} from "@angular/core";
import { SystemUser, OrderDetail, Order, Item } from "src/app/shared/models";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import {
  CustomerService,
  OrderDetailService,
  OrderService,
} from "src/app/services";
import {
  CommonData,
  OrderStatusIds,
} from "src/app/services/CommonData.service";
import { Subscription } from "rxjs";
import { environment } from "src/environments/environment";
import { NavbarService } from "../nav-bar/nav-bar.service";
import { BasePageComponent } from "../../shared/base.page.component";

@Component({
  selector: "order-detail",
  templateUrl: "./orders-detail.component.html",
  styleUrls: ["./orders-detail.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class OrderDetailComponent extends BasePageComponent implements OnInit {
  order = new Order();

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    public orderService: OrderService,
    private navbarService: NavbarService
  ) {
    super();
  }

  ngOnInit() {
    this.activatedRoute.params.subscribe((data) => {
      console.log(data);
      if (data && data.id) {
        this.getOrderById(data.id);
      }
    });
  }

  async getOrderById(id) {
    this.order = await this.orderService.getCustomerOrder(id);
    console.log(this.order);
  }

  isCancelAllowed(order) {
    if (
      order &&
      order.OrderStatusId &&
      order.OrderStatusId !== OrderStatusIds.Completed &&
      order.OrderStatusId !== OrderStatusIds.Canceled
    ) {
      return true;
    } else {
      return false;
    }
  }

  isCompleteAllowed(order) {
    if (
      order &&
      order.OrderStatusId &&
      order.OrderStatusId == OrderStatusIds.Completed
    ) {
      return true;
    } else {
      return false;
    }
  }

  confirmCancel() {
    this.confirmationService.confirm({
      message: "Are you sure that you want to cancel order?",
      accept: () => {
        //Actual logic to perform a confirmation
      },
    });
  }

  confirmReorder() {
    this.confirmationService.confirm({
      message: "Are you sure that you want to Re-order?",
      accept: () => {
        //Actual logic to perform a confirmation
      },
    });
  }
}
