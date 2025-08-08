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
import { Customer } from "../models";
import { CommonData } from "src/app/services/CommonData.service";
import { CustomerService } from "src/app/services";

@Component({
  selector: "change-phone",
  templateUrl: "./change-phone.component.html",
  styleUrls: ["./change-phone.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class ChangePhoneComponent extends BasePageComponent implements OnInit {
  @Input() displayPhoneForm = false;
  customer: Customer;
  isVerified = false;
  @Output() onClose = new EventEmitter();
  @Output() onChange = new EventEmitter();

  constructor(protected customerService: CustomerService) {
    super();
  }
  ngOnInit() {
    this.customer = CommonData.getCurrentCustomer();
  }
  showResponse(event) {
    this.isVerified = true;
  }

  async changePhone() {
    let response: any = await this.customerService.updatePhone({
      CustomerPhone1: this.customer.CustomerPhone1,
    });
    console.log(response);
    if (response && response.status.code == 0) {
      CommonData.setCurrentCustomer(this.customer);
      this.messageService.add({
        key: "change-phone",
        severity: "success",
        summary: "Phone Changed Successfully!",
        detail: "",
      });
      if (response.result && response.result.length > 0) {
        this.onChange.emit(response.result[0].CustomerPhone1);
      }
      this.onClose.emit();
    } else {
      this.messageService.add({
        key: "change-phone",
        severity: "error",
        summary: "Error!",
        detail: "Phone can not be changed.",
      });
    }
  }
  
  closePopup() {
    this.onClose.emit();
  }
}
