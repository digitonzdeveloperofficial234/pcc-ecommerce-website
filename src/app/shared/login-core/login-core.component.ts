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
import { CustomerService, CartService, CustomerFavouriteService } from "src/app/services";
import { CommonData } from "src/app/services/CommonData.service";
import { BasePageComponent } from 'src/app/shared/base.page.component';
import { NavbarService } from 'src/app/pages/nav-bar/nav-bar.service';

@Component({
  selector: "login-core",
  templateUrl: "./login-core.component.html",
  styleUrls: ["./login-core.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class LoginCoreComponent extends BasePageComponent implements OnInit {
  systemUser: SystemUser;
  Email: String;
  Password: String;
  
  @Output() onLoginSuccess = new EventEmitter();
  
  @Input() isDialogLogin = false;
  @Input()cartDetailItem: Item = new Item();

  isDialogForgetPassword = false;

  constructor(
    private router: Router,
    protected customerService: CustomerService,
    private navbarService: NavbarService,
    private cartService: CartService,
    private favoriteItemList: CustomerFavouriteService,
  ) {
    super();
  }
  
  ngOnInit() {
    this.systemUser = new SystemUser();
    // this.Email = "awaisnawaz2080@gmail.com";
    // this.Password = "awais";
  }

  async login(user: any) {
    let isEmailValid = CommonData.isValidEmail(this.Email);
    if(!isEmailValid){
       this.messageService.add({ key: 'login', severity: 'error', summary: 'Email Address', detail: 'Invalid Email Address!' });
       return;
    }

    let response: any = await this.customerService.login(user);
    if (
      response &&
      response.status.code == 0 &&
      response.result &&
      response.result.length
    ) {
      let token = response.result[0].token;
      CommonData.setCurrentToken(token);
      let customer = await this.customerService.getByProfile(token);
      if (customer) {
        CommonData.setCurrentCustomer(customer);
        this.navbarService.setLoginOptionStatus(true);
        this.getCustomerCart();
        // this.getCustomerFavouriteItemList();
        if (this.isDialogLogin) {
          this.onLoginSuccess.emit();
          this.cartService.addToCart(this.cartDetailItem);
        } else  {
          this.router.navigateByUrl("/home");
        }
      }
    }
    
    if(!response) { 
      this.messageService.add({ key: 'login', severity: 'error', summary: 'Invalid Credential', detail: 'Password and email are not correct!' });
     }
  }

  async getCustomerCart() {
    const cartItem = await this.cartService.getCustomerCart(CommonData.getCurrentCustomer());
    // CommonData.setCurrentCart(cartItem);
    this.navbarService.setCartItemsTotal(cartItem && cartItem.Detail && cartItem.Detail.length);
  }

  async getCustomerFavouriteItemList() {
    const favList = await this.favoriteItemList.getCustomerFavourites();
    // CommonData.setCurrentFavItemList(favList);
  }

  ngOnchanges(changes: SimpleChanges) {
    if(changes && changes.cartDetailItem) {
      if (changes.cartDetailItem.currentValue) {
        this.cartDetailItem = changes.cartDetailItem.currentValue;
      }
    }
  }

  showPopup() {
    this.isDialogForgetPassword = true;


  }

  async onForgotPasswordDialogClosed($event){

    this.isDialogForgetPassword = false;
    if(!$event){
      return;
    }
    try {
      this.isLoading = true;
      let response: any = await this.customerService.sendResetPasswordLink({
        Email: $event
      });
      this.isLoading = false;
      if (response && response.status.code == 0) {
        // this.displayForgetPasswordForm = false;
        
        this.messageService.add({
          key: "login-core",
          severity: "success",
          summary: "Reset password link send to your email!",
          detail: "",
        });
        //this.onClose.emit();
      } else {
        this.messageService.add({
          key: "login-core",
          severity: "error",
          summary: "Error!",
          detail: "Email can not be verified.",
        });
      }
          
    } catch (error) {
      this.isLoading = false;
      this.messageService.add({
        key: "login-core",
        severity: "error",
        summary: "Error!",
        detail: "Email can not be verified.",
      });

    }

  }
}
