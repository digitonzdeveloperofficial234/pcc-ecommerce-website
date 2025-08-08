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
  selector: "navbar3",
  templateUrl: "./navbar3.component.html",
  styleUrls: ["./navbar3.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class Navbar3Component extends BasePageComponent implements OnInit {
  // @Input() itemClasses: any[];
  constructor(
  ) {
    super();
  }
  ngOnInit() { }
}