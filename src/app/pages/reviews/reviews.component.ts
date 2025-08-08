import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input
} from "@angular/core";
import { SystemUser, CartDetail, Cart, OrderDetail } from "src/app/shared/models";
import { Router } from "@angular/router";
import { CustomerService, CartService, OrderDetailService } from "src/app/services";
import { CommonData, MOP, LOB } from "src/app/services/CommonData.service";
import { BasePageComponent } from "src/app/shared/base.page.component";
import { SelectItem } from 'primeng/api';
import { AppInjector } from 'src/app/app.module';
import { environment } from 'src/environments/environment';

@Component({
  selector: "review",
  templateUrl: "./reviews.component.html",
  styleUrls: ["./reviews.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class ReviewComponent extends BasePageComponent implements OnInit {
  
  isToBeReviewed = true;
  isHistory = false;

  toBeReviewedList: OrderDetail[] = []; 
  historyReviewList: OrderDetail[] = []; 
  
  ratingValues = [{ id: 1, value: 'Extremely Sad' },{id: 2, value: 'Dissatisfied'},{id: 3, value: 'Fair'},{id: 4, value: 'Satisfied'},{id:5 , value: 'Delighted'}]
  

  orderDetailService: OrderDetailService;  
  customerService: CustomerService;
  
  serverPath = environment.serverAPIURL;
  token = "";  
  
  constructor(private router: Router) {
    super();
    this.orderDetailService = AppInjector.get(OrderDetailService);
    this.customerService = AppInjector.get(CustomerService);
  }

  async ngOnInit() {
    this.token = CommonData.getCurrentToken();
    this.loadLists();
  }

  async loadLists() {
    this.toBeReviewedList = await this.customerService.getToBeReviewed();
    this.historyReviewList = await this.customerService.getHistoryReviews();
  }

  addReview($event: OrderDetail) {
      this.router.navigateByUrl(`reviews/write-review/${$event.OrderDetailId}`);
  }
}
