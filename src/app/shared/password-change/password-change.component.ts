import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
  SimpleChanges,
  Output
} from "@angular/core";
import { SystemUser, CartDetail, Item } from "src/app/shared/models";
import { Router } from "@angular/router";
import { CustomerService, CartService } from "src/app/services";
import { CommonData } from "src/app/services/CommonData.service";
import { BasePageComponent } from 'src/app/shared/base.page.component';
import { NavbarService } from 'src/app/pages/nav-bar/nav-bar.service';

@Component({
  selector: "password-change",
  templateUrl: "./password-change.component.html",
  styleUrls: ["./password-change.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class PasswordChangeComponent extends BasePageComponent implements OnInit {
  systemUser: SystemUser;
  OldPassword: string;
  NewPassword: string;
  @Input()displayForm: boolean;

  @Output() onDialogClosed = new EventEmitter();
  constructor(
    protected customerService: CustomerService,
  ) {
    super();
  }
  ngOnInit() {
    this.systemUser = new SystemUser();
  }

  async udpatePassword(data: any) {

    let response: any = await this.customerService.updatePassword(data);
    console.log(response);
    if (
      response &&
      response.status.code == 0 &&
      response.result &&
      response.result.length
    ) {

      this.displayForm = false;
      this.onDialogClosed.emit();
    }
  }
}
