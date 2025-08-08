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
  selector: "forget-password",
  templateUrl: "./forget-password.component.html",
  styleUrls: ["./forget-password.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class ForgetPasswordComponent extends BasePageComponent implements OnInit {
  isVerified = false;
  @Input() displayForgetPasswordForm = false;
  @Output() onClose = new EventEmitter();
  Email = '';

  constructor(protected customerService: CustomerService) {
    super();
  }

  ngOnInit() {

  }

  showResponse(event) {
    this.isVerified = true;
  }

  async sendResetLink(Email: string) {

    //console.log(this.Email);
    //console.log(Email);
    let isEmailValid = CommonData.isValidEmail(this.Email);
    if(!isEmailValid){
       this.messageService.add({ key: 'forget-password2', severity: 'error', summary: 'Email Address', detail: 'Invalid Email Address!' });
       return;
    }

    this.onClose.emit(this.Email);

  }

  closePopup() {
    this.isLoading = false;
    this.Email = '';
    this.onClose.emit();
  }

}