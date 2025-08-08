import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input
} from "@angular/core";
import { CommonData } from "src/app/services/CommonData.service";
import { AuthService } from "src/app/shared/utility/auth/auth.service";
import { CartService, CartDetailService, ItemClassService } from "src/app/services";
import { BasePageComponent } from "../../shared/base.page.component";
import { environment } from 'src/environments/environment';
import { Router } from '@angular/router';
import { CartDetail } from 'src/app/shared/models';
import { LocationService } from 'src/app/services/LocationService';
import { Observable, Subject } from 'rxjs';

@Component({
  selector: "st-mega-navbar",
  templateUrl: "./mega-navbar.component.html",
  styleUrls: ["./mega-navbar.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class MegaNavbarComponent extends BasePageComponent implements OnInit {
  
  constructor(
  ) {
    super();
  }

  ngOnInit() {
  
  }
}
