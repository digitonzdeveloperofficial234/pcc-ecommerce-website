
import { Injectable } from "@angular/core";
import { CommonData } from 'src/app/services/CommonData.service';
import { Cart, Location } from 'src/app/shared/models';
import { LocationService } from 'src/app/services/LocationService';
import { SelectItem } from 'primeng/api';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root', })

export class NavbarService {
  cartItemsTotal = 0;
  isLogedIn = false;
  locationList: Location[] = []; 
  filterItemProduct: any;
  onSearch = new Subject<string>();



  constructor(private locationService: LocationService){ 
    this.getLocationByLevel();
  }
  
  setCartItemsTotal(value: number) {
    this.cartItemsTotal = value;
  }

  getCartItemTotal() {
    return this.cartItemsTotal;
  }

  setLoginOptionStatus(status: boolean) {
    this.isLogedIn = status;
  }

  getLoginOpitonStatus() {
    return this.isLogedIn;
  }

  getAndSetCartTotal() {
    // let  cartItem = new Cart();
    // if(CommonData.getCurrentCart()) {
    //   cartItem = CommonData.getCurrentCart();
    // } 
    // this.setCartItemsTotal(this.cartService.getCartDetailItemsTotal());
  }

  async getLocationByLevel() {
    this.locationList = await this.locationService.getAllByLevel(2, 1);
    //console.log(this.locationList);
    if(this.locationList && this.locationList.length > 0 ){
      // CommonData.setCurrentLocation(this.locationList[0]);
    }
  }



  getLocation() {
    return this.locationList || [] ;
  }

}
