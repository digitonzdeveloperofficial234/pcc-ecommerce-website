import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input
} from "@angular/core";
import { BasePageComponent } from "src/app/shared/base.page.component";
import { MenuItem, LazyLoadEvent } from 'primeng/api';
import { TableData, TableDataCols } from "src/app/shared/st-controls/models";
import { OrderService } from "src/app/services";
import { AppInjector } from "src/app/app.module";
import { Order } from "src/app/shared/models";
import { OrderStatusIds, CommonData } from 'src/app/services/CommonData.service';


@Component({
  selector: "orders",
  templateUrl: "./orders.component.html",
  styleUrls: ["./orders.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class OrdersComponent extends BasePageComponent implements OnInit {
  currentStatus = null;
  lazyLoadEvent: LazyLoadEvent;

  orderTable: TableData;

  orderService: OrderService;
  constructor() {
    super();
    this.orderService = AppInjector.get(OrderService);
  }

  async ngOnInit() {
    this.lazyLoadEvent = new Object();
    this.lazyLoadEvent.first = 0;
    this.lazyLoadEvent.rows = 10;

    this.orderTable = new TableData();
    this.orderTable = this.setTableDataObject(
      1,
      this.setAndReturnCols(),
      await this.getOrders(),
      true,
      true,
      false
    );
  }

  setTableDataObject(
    id: number,
    cols: TableDataCols[],
    data: any[],
    isReorderable?: boolean,
    isResizable?: boolean,
    isResponsive?: boolean
  ) {
    let tableDataObj = new TableData();
    tableDataObj.id = id;
    tableDataObj.cols = cols;
    tableDataObj.data = data;
    tableDataObj.isReorderable = isReorderable ? isReorderable : false;
    tableDataObj.isResizable = isResizable ? isResizable : false;
    tableDataObj.isResponsive = isResponsive ? isResponsive : false;
    return tableDataObj;
  }

  setAndReturnCols(): TableDataCols[] {
    let topCols = [];
    topCols.push({
      Label: "Order No",
      Name: "OrderNo",
      fieldType: "TEXT",
      fontSize: "10px",
      width: "150px"
    });

    topCols.push({
      Label: "Order Date",
      Name: "OrderDate",
      width: "150px",
      fontSize: "10px",
      fieldType: "DATE"
    });
    topCols.push({
      Label: "Amount",
      Name: "OrderNetAmountTotal",
      fieldType: "TEXT",
      fontSize: "10px",
      width: "250px"
    });
    topCols.push({
      Label: "Order Status",
      Name: "OrderStatusId",
      width: "150px",
      fontSize: "10px",
      fieldType: "TEXT",
      isLOV: true,
      LOVs: CommonData.getOrderStatusList()
    });
    // topCols.push({
    //   Label: "Action",
    //   Name: "",
    //   width: "150px",
    //   fontSize: "10px",
    //   fieldType: "TEXT"
    // });

    return topCols;
  }

  async getOrders() {
    let response = await this.orderService.getAllLL(null, this.lazyLoadEvent);
    // let data: any[] = this.changeOrderStatus(response);
    let data: any[] = response;
    return data;
  }

  onTabChange($event) {
    switch ($event.index) {
      case 0:
        this.currentStatus = null;
        break;
      case 1:
        this.currentStatus = OrderStatusIds.Placed;
        break;
      case 2:
        this.currentStatus = OrderStatusIds.UnderProcessed;
        break;
      case 3:
        this.currentStatus = OrderStatusIds.Ready;
        break;
      case 4:
        this.currentStatus = OrderStatusIds.InTransit;
        break;
      case 5:
        this.currentStatus = OrderStatusIds.InDispute;
        break;
      case 6:
        this.currentStatus = OrderStatusIds.Completed;
        break;
      case 7:
        this.currentStatus = OrderStatusIds.Canceled;
          break;
      default:
        break;
    }
    this.getOrdersByStatuses();
  }

  async getOrdersByStatuses() {
    let params = {};
    if (this.currentStatus) {
      params["OrderStatusId"] = this.currentStatus;
    }
    let response = await this.orderService.getAllLL(params, this.lazyLoadEvent);
    let data: any[] = response;
    this.orderTable.data = data;
    console.log(this.orderTable.data);
  }

  changeOrderStatus(orders: Order[]) {
    // orders.forEach(order => {
    //   if (order.OrderStatus == OrderStatuses.Complete) {
    //     order["OrderStatusName"] = "Complete/Close";
    //   } else if (order.OrderStatus == OrderStatuses.InDispute) {
    //     order["OrderStatusName"] = "In Dispute";
    //   } else if (order.OrderStatus == OrderStatuses.ToBeConfirmed) {
    //     order["OrderStatusName"] = "To be confirmed";
    //   }else if (order.OrderStatus == OrderStatuses.ToBeReceipt) {
    //     order["OrderStatusName"] = "To be receipt";
    //   } else if (order.OrderStatus == OrderStatuses.ToBeShipped) {
    //     order["OrderStatusName"] = "To be shipped";
    //   } else if (order.OrderStatus == OrderStatuses.Unpaid) {
    //     order["OrderStatusName"] = "Unpaid";
    //   }
    // });
    return orders;
  }

 orderSelected($event) {
   console.log($event);
 }

}
