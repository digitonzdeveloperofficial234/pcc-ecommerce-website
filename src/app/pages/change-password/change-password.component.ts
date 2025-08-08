import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
} from "@angular/core";
import { SystemUser, Customer } from "src/app/shared/models";
import { Router } from "@angular/router";
import { CustomerService } from "src/app/services";
import { CommonData } from "src/app/services/CommonData.service";
import { BasePageComponent } from "src/app/shared/base.page.component";

import { config } from "rxjs";
import { Helper } from "src/app/shared/utility/helper";
import { NavbarService } from '../nav-bar/nav-bar.service';

@Component({
  selector: "change-password",
  templateUrl: "./change-password.component.html",
  styleUrls: ["./change-password.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class ChangePasswordComponent extends BasePageComponent
  implements OnInit {
  customer: Customer;
  OldPassword: string;
  NewPassword: string;
  ConfirmPassword: string;

  constructor(
    protected customerService: CustomerService,
    public navbarService: NavbarService,
    protected router: Router
  ) {
    super();
  }
  async ngOnInit() {}

  async udpatePassword() {
    let response: any = await this.customerService.updatePassword({
      OldPassword: this.OldPassword,
      NewPassword: this.NewPassword,
    });
    if (response && response.status.code == 0) {
      this.NewPassword = null;
      this.OldPassword = null;
      this.ConfirmPassword = null;
      this.messageService.add({
        key: "apptst2",
        severity: "success",
        summary: "Password Changed Successfully!",
        detail: "",
      });
      setTimeout(() => {
        this.logout();
       },1000)
    } else {
      this.messageService.add({
        key: "apptst2",
        severity: "error",
        summary: "Error!",
        detail:
          "Password can not be changed. Kindly enter the correct old password",
      });
    }
  }

  logout() {
    this.navbarService.setLoginOptionStatus(false);
    CommonData.removeCurrentToken();
    CommonData.removeCurrentCustomer();
    CommonData.removeCurrentUser();
    CommonData.removeCurrentCart();
    CommonData.clearSessionStorage();
    CommonData.clearLocalStorage();
    this.router.navigateByUrl("/home");
  }
}
