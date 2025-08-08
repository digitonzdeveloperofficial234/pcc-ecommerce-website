import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
  SimpleChanges,
  Output,
} from "@angular/core";
import { BasePageComponent } from "src/app/shared/base.page.component";
import { Router } from "@angular/router";
import { NavbarService } from "src/app/pages/nav-bar/nav-bar.service";
import { Customer } from '../models';
import { CommonData } from 'src/app/services/CommonData.service';

@Component({
  selector: "greeting",
  templateUrl: "./greeting.component.html",
  styleUrls: ["./greeting.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class GreetingComponent extends BasePageComponent implements OnInit {
  customer: Customer;
  constructor(private router: Router, public navbarService: NavbarService) {
    super();
  }
  ngOnInit() {
  }

  getTime() {
    let today = new Date();
    let curHr = today.getHours();

    if (curHr < 12) {
      return "Good Morning";
    } else if (curHr < 18) {
      return "Good Afternoon";
    } else {
      return "Good Evening";
    }
  }

  getCustomerName() {
    this.customer = CommonData.getCurrentCustomer();
    if (this.customer && this.customer.CustomerFirstName) {
      return this.customer.CustomerFirstName;
    } else {
      return '';
    }
  }
}
