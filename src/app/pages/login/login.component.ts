import {
  Component,
  OnInit,
  ViewEncapsulation,
} from "@angular/core";
import { BasePageComponent } from 'src/app/shared/base.page.component';

@Component({
  selector: "login",
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class LoginComponent extends BasePageComponent implements OnInit {
  constructor(){
    super();
  }
  ngOnInit(){}
}
