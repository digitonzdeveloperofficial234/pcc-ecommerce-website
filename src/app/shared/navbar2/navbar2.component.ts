import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
  SimpleChanges,
  Output
} from "@angular/core";
import { BasePageComponent } from 'src/app/shared/base.page.component';
import { Router } from '@angular/router';
import { NavbarService } from 'src/app/pages/nav-bar/nav-bar.service';

@Component({
  selector: "navbar2",
  templateUrl: "./navbar2.component.html",
  styleUrls: ["./navbar2.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class Navbar2Component extends BasePageComponent implements OnInit {
  searchText = '';
  constructor(
    private router: Router,
    public navbarService: NavbarService,
  ) {
    super();
  }
  ngOnInit() { }

  pStyle100percent: Object = {
    // 'width':'70%'
  };
  pInputStyle100percent: Object = {
    'width': '17rem',
    'border': '2px solid rgb(3, 87, 181)',
    'border-radius': '7px'
  };
    // 'width':'100%', 
    // 'border':'none',
    // 'width': '100%',
    //'border': '1px solid #d5d5d5'


  onItemChanged($event) {
    this.navbarService.filterItemProduct = null;
    if( $event && $event.ItemId) {
      this.router.navigate(['product-detail', $event.ItemId])
    }
  }

  onEnterKeySearch() {
    this.navbarService.filterItemProduct = this.searchText;
    this.searchText = '';
    if (this.router.url == "/shop/item-class" || this.router.url == "/shop" || this.router.url == "/shop/my-item-list") {
      this.navbarService.onSearch.next(this.navbarService.filterItemProduct);
    } else {
      this.router.navigate(["/shop"]);
    }
  }

  goToItemList() {
    this.router.navigateByUrl("/my-list");
  }
}