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
  selector: "change-password",
  templateUrl: "./change-password.component.html",
  styleUrls: ["./change-password.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class ChangePasswordComponent extends BasePageComponent
  implements OnInit {
  @Input() displayPasswordForm = false;
  isVerified = false;
  @Output() onClose = new EventEmitter();
  OldPassword: string;
  NewPassword: string;

  constructor(protected customerService: CustomerService) {
    super();
  }
  ngOnInit() {}
  showResponse(event) {
    this.isVerified = true;
  }

  async udpatePassword() {
    let response: any = await this.customerService.updatePassword({
      OldPassword: this.OldPassword,
      NewPassword: this.NewPassword,
    });
    if (response && response.status.code == 0) {
      this.NewPassword = null;
      this.OldPassword = null;
      this.onClose.emit();
      this.messageService.add({
        key: "login",
        severity: "success",
        summary: "Password Changed Successfully!",
        detail: "",
      });
    } else {
      this.messageService.add({
        key: "login",
        severity: "error",
        summary: "Error!",
        detail:
          "Password can not be changed. Kindly enter the correct old password",
      });
    }
  }

  closePopup() {
    this.onClose.emit();
  }
}
