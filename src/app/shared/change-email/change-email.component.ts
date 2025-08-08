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
  selector: "change-email",
  templateUrl: "./change-email.component.html",
  styleUrls: ["./change-email.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class ChangeEmailComponent extends BasePageComponent implements OnInit {
  @Input() displayEmailForm = false;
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

  async changeEmail() {
    let response: any = await this.customerService.updateEmail({
      CustomerEmail1: this.customer.CustomerEmail1,
    });
    console.log(response);
    if (response && response.status.code == 0) {
      CommonData.setCurrentCustomer(this.customer);
      this.messageService.add({
        key: "change-email",
        severity: "success",
        summary: "Email Changed Successfully!",
        detail: "",
      });
      if (response.result && response.result.length > 0) {
        this.onChange.emit(response.result[0].CustomerEmail1);
      }
      this.onClose.emit();
    } else {
      this.messageService.add({
        key: "change-email",
        severity: "error",
        summary: "Error!",
        detail: "Email can not be changed.",
      });
    }
  }
  closePopup() {
    this.onClose.emit();
  }
}
