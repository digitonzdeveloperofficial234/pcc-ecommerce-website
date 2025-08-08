import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
} from "@angular/core";
import { SystemUser, CartDetail, Cart, Customer, Area, City, Location } from "src/app/shared/models";
import { Router } from "@angular/router";
import { CustomerService, CartService, CityService, AreaService } from "src/app/services";
import {
  CommonData,
  MOP,
  LOB,
  OrderTypeIds,
} from "src/app/services/CommonData.service";
import { BasePageComponent } from "src/app/shared/base.page.component";

import { LocationService } from 'src/app/services/LocationService';
import { SelectItem } from 'primeng/api';

@Component({
  selector: "checkout",
  templateUrl: "./checkout.component.html",
  styleUrls: ["./checkout.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class CheckoutComponent extends BasePageComponent implements OnInit {
  customer: Customer;
  modeOfPayments: SelectItem[] = [];
  cities: City[] = [];
  areas: Area[] = [];
  defaultAreas: Area[] = [];
  province: SelectItem[] = [];
  banks: SelectItem[] = [];
  orderType = "takeaway";
  bankType = null;

  isHomeDelivery = true;
  isTakeAway = false;

  isShowAddress = true;
  isEditAddress = true;
  isShowConfirmationModal = false;

  storeList: any[];
  //cartData:Cart;
  currentLocation;// =
    //"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106234.85166000231!2d72.96394046467!3d33.687229842523834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbe31fc46e901%3A0x549e3a25fbd5bc10!2sPunjab%20Cash%20and%20Carry!5e0!3m2!1sen!2s!4v1588845576285!5m2!1sen!2s";

  constructor(
    public cartService: CartService,
    private router: Router,
    protected cityService: CityService,
    protected locationService: LocationService,
    protected areaService: AreaService,
  ) {
    super();
  }

  async ngOnInit() {
    //this.cartData = new Cart();
    this.customer = CommonData.getCurrentCustomer();
    console.log(this.customer);
    if(!this.customer){
      this.router.navigate(["/login"]);
      return;
    }
    this.banks.push(
      { label: "HBL", value: LOB.HBL },
      { label: "ABL", value: LOB.ABL },
      { label: "BOP", value: LOB.BOP }
    );
    this.modeOfPayments.push(
      { label: "Cash", value: MOP.CASH },
      { label: "Bank", value: MOP.BANK }
    );
    this.province.push(
      { label: "Islamabad", value: "Islamabad" },
      { label: "Punjab", value: "Punjab" }
    );



    // this.cartData.CartCustomerId = this.customer.CustomerId;
    // this.cartData.CartId = this.cartService.cart.CartId;
    // this.cartData.CartDeliveryAddress1 = this.customer.CustomerAddress1;
    // this.cartData.CartDeliveryPhone1 = this.customer.CustomerPhone1;
    // this.cartData.CartDeliveryPhone2 = this.customer.CustomerPhone2;
    // this.cartData.CartMOPId = this.cartService.cart.CartMOPId;
    // this.cartData.CartType = this.isHomeDelivery ? "HD" : "TA";
    // this.cartData.CartTypeId = this.isHomeDelivery
    //   ? OrderTypeIds.HomeDelivery
    //   : OrderTypeIds.TakeAway;
    // this.cartData.CartLocationId = this.currentSelectedStore
    //   ? this.currentSelectedStore.id
    //   : null;
    // this.cartData.CartDeliveryCity = this.getListItemName(this.cities, this.customer.CustomerCityId);




    this.loadLists();
    this.locationList = await this.locationService.getAll(3, null);
    

    this.storeList = [];
    for (let i = 0; i < this.locationList.length; i++) {
      const element = this.locationList[i];
      this.storeList.push({
        
        id: element.LocationId,
        isActive: false,
        label: element.LocationNameMap,
        src:  element.LocationMapLink,
      });
        
    }
    if(this.storeList.length){
      //this.currentSelectedStore = this.storeList[0];
      //this.currentSelectedStore.LocationIsActive = true;
      this.setCurrentStoreLocation(this.storeList[0]);
    }else{
      this.currentSelectedStore = null;
    }
    //this.createStoreList();
  }

  locationList:Location[];

  async loadLists() {
    this.cities = await this.cityService.getAll({CityIsActive: true});
    this.defaultAreas = await this.areaService.getAll({AreaIsActive: true});
    //this.defaultAreas = CommonData.cloneObject() this.areas.;
    //this.defaultAreas = [];
    this.areas = [];
  }

  createStoreList() {
    this.storeList = [];
    this.storeList.push({
      id: 1003,
      isActive: true,
      label: "G9-Markaz",
      src:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106234.85166000231!2d72.96394046467!3d33.687229842523834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbe31fc46e901%3A0x549e3a25fbd5bc10!2sPunjab%20Cash%20and%20Carry!5e0!3m2!1sen!2s!4v1588845576285!5m2!1sen!2s",
    });

    this.storeList.push({
      id: 1004,
      isActive: false,
      label: "DHA II",
      src:
        "https://www.google.com/maps/embed?pb=!1m26!1m12!1m3!1d106435.732512508!2d73.07635686019825!3d33.52435288965786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m11!3e6!4m3!3m2!1d33.524496!2d73.1463947!4m5!1s0x38dfed9c9ca1994f%3A0x55c78409f1ffa51f!2spunjab%20cash%20and%20carry%20Dha%202!3m2!1d33.5243726!2d73.146397!5e0!3m2!1sen!2s!4v1588846246615!5m2!1sen!2s",
    });

    this.storeList.push({
      id: 1005,
      isActive: false,
      label: "G13",
      src:
        "https://www.google.com/maps/embed?pb=!1m26!1m12!1m3!1d106287.33393123352!2d72.88893386350175!3d33.64474365475716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m11!3e6!4m3!3m2!1d33.6448866!2d72.9586284!4m5!1s0x38df97df429e0e33%3A0x50453e141d5b516!2spunjab%20cash%20and%20carry%20G13!3m2!1d33.644763399999995!2d72.958974!5e0!3m2!1sen!2s!4v1588846312120!5m2!1sen!2s",
    });

    this.storeList.push({
      id: 1006,
      isActive: false,
      label: "PWD",
      src:
        "https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d106379.85967291667!2d73.07206536144204!3d33.569725376463694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x38dfec50dccd55c7%3A0x2b13d780911a2585!2spunjab%20cash%20and%20carry%20pwd!3m2!1d33.5697451!2d73.1421055!5e0!3m2!1sen!2s!4v1588846362542!5m2!1sen!2s",
    });

    this.storeList.push({
      id: 1007,
      isActive: false,
      label: "PARK ROAD",
      src:
        "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13282.581051970858!2d73.1518439!3d33.6663524!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xee2f136ef5a2081e!2sPunjab%20Cash%20and%20Carry!5e0!3m2!1sen!2s!4v1588846429177!5m2!1sen!2s",
    });

    this.storeList.push({
      id: 1008,
      isActive: false,
      label: "BHARA KAHU",
      src:
        "https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d106162.87158751283!2d73.11852206627228!3d33.7454234258383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x38dfc3d385836f51%3A0x81958e4bc47c86dc!2spunjab%20cash%20and%20carry%20Bhara%20Kahu!3m2!1d33.7454432!2d73.18856219999999!5e0!3m2!1sen!2s!4v1588846463721!5m2!1sen!2s",
    });

    this.storeList.push({
      id: 1009,
      isActive: false,
      label: "BAHRIA TOWN",
      src:
        "https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d106402.04033143546!2d73.05337576094827!3d33.551719681693775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x38dfed04b4de421d%3A0xea0b86cefb507d50!2spunjab%20cash%20and%20carry%20Bahria%20Town!3m2!1d33.551739399999995!2d73.1234159!5e0!3m2!1sen!2s!4v1588846508067!5m2!1sen!2s",
    });

    this.storeList.push({
      id: 1010,
      isActive: false,
      label: "RANGE ROAD",
      src:
        "https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d106345.12588186716!2d72.95185086221527!3d33.597904268294265!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x38df94720ff78d69%3A0x1f48c0dc753b7bd7!2spunjab%20cash%20and%20carry%20Range%20road!3m2!1d33.597924!2d73.021891!5e0!3m2!1sen!2s!4v1588846539957!5m2!1sen!2s",
    });

    this.storeList.push({
      id: 1011,
      isActive: false,
      label: "ASKARI VII",
      src:
        "https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d106391.18272152076!2d72.99368206118997!3d33.56053467913232!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x38df931803fd5567%3A0xd3bf7711fdd34cd3!2spunjab%20cash%20and%20carry%20Askari%207!3m2!1d33.5605544!2d73.0637222!5e0!3m2!1sen!2s!4v1588846579161!5m2!1sen!2s",
    });

    this.storeList.push({
      id: 1012,
      isActive: false,
      label: "MORGAH",
      src:
        "https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d106398.97298855986!2d73.00797196101657!3d33.55421018096989!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x38df93265a488e8f%3A0x447a8681e1f74397!2spunjab%20cash%20and%20carry%20Morgha!3m2!1d33.554229899999996!2d73.0780121!5e0!3m2!1sen!2s!4v1588846640460!5m2!1sen!2s",
    });

    this.storeList.push({
      id: 1013,
      isActive: false,
      label: "IQBAL TOWN",
      src:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.460480180593!2d73.09695651520433!3d33.64522848071875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfebabce38637d%3A0xd2a35ac9eef7ff6c!2sPunjab%20Cash%20%26%20Carry!5e0!3m2!1sen!2s!4v1588846681735!5m2!1sen!2s",
    });
    this.currentSelectedStore = this.storeList[0];
  }

  currentSelectedStore: any;

  setCurrentStoreLocation(store: any) {
    this.currentLocation = store.src;

    this.storeList.map((x) => {
      if (x.label == store.label) {
        x.isActive = true;
      } else {
        x.isActive = false;
      }
    });
    this.currentSelectedStore = store;
  }

  isBank(value) {
    if (value == MOP.BANK) {
      return true;
    } else {
      false;
    }
  }

  async toggle(type: "homeDelivery" | "takeaway") {
    if (type == "homeDelivery") {
      this.isHomeDelivery = true;
      this.isTakeAway = false;
    } else if (type == "takeaway") {
      this.isHomeDelivery = false;
      this.isTakeAway = true;
    }

    this.cartService.cart.CartType = this.isHomeDelivery ? "HD" : "TA";
    this.cartService.cart.CartCustomerId = this.customer.CustomerId;
    //this.cartService.cart.CartId = this.cartService.cart.CartId;
    this.cartService.cart.CartDeliveryAddress1 = this.customer.CustomerAddress1;
    this.cartService.cart.CartDeliveryPhone1 = this.customer.CustomerPhone1;
    this.cartService.cart.CartDeliveryPhone2 = this.customer.CustomerPhone2;
    //this.cartService.cart.CartMOPId = this.cartService.cart.CartMOPId;
    this.cartService.cart.CartDeliveryCity = this.getListItemName(this.cities, this.customer.CustomerCityId);
    this.cartService.cart.CartDeliveryAreaId = this.customer.CustomerAreaId;
    this.cartService.cart.CartType = this.isHomeDelivery ? "HD" : "TA";
    this.cartService.cart.CartTypeId = this.isHomeDelivery
      ? OrderTypeIds.HomeDelivery
      : OrderTypeIds.TakeAway;
      this.cartService.cart.CartLocationId = this.currentSelectedStore
      ? this.currentSelectedStore.id
      : null;
    
    let cartData = new Cart(this.cartService.cart);
    const cartResponse = await this.cartService.updateCartTotal({CartTypeId:cartData.CartTypeId});

  }

  async checkout() {
    //let cartData: Cart = new Cart();

    if (!this.customer.CustomerPhone1 && this.isHomeDelivery) {
      this.messageService.add({
        key: "checkout",
        severity: "error",
        summary: "Error",
        detail: "Phone is required!.",
      });
      return;
    }

    if(this.isHomeDelivery){
      if (!this.customer.CustomerAddress1) {
        this.messageService.add({
          key: "checkout",
          severity: "error",
          summary: "Error",
          detail: "Address is required!.",
        });
        return;
      }

      if (this.customer.CustomerAddress1.trim().length < 5) {
        this.messageService.add({
          key: "checkout",
          severity: "error",
          summary: "Error",
          detail: "Address is too short!",
        });
        return;
      }
      

      if (!this.customer.CustomerCityId) {
        this.messageService.add({
          key: "checkout",
          severity: "error",
          summary: "Error",
          detail: "Select your city please!",
        });
        return;
      }
      if (!this.customer.CustomerAreaId && this.isHomeDelivery) {
        this.messageService.add({
          key: "checkout",
          severity: "error",
          summary: "Error",
          detail: "Select the delivery area from the list",
        });
        return;
      }
    }

    if (this.isTakeAway && !this.currentSelectedStore) {
      this.messageService.add({
        key: "checkout",
        severity: "error",
        summary: "Error",
        detail: "Select the store you want to pick from!.",
      });
      return;
    }


    if (this.isTakeAway && !this.currentSelectedStore) {
      this.messageService.add({
        key: "checkout",
        severity: "error",
        summary: "Error",
        detail: "Select the store you want to pick from!.",
      });
      return;
    }


    if (!this.cartService.cart.CartMOPId) {
      this.messageService.add({
        key: "checkout",
        severity: "error",
        summary: "Error",
        detail: "Please select the payment method.",
      });
      return;
    }

    this.cartService.cart.CartCustomerId = this.customer.CustomerId;
    //this.cartService.cart.CartId = this.cartService.cart.CartId;
    this.cartService.cart.CartDeliveryAddress1 = this.customer.CustomerAddress1;
    this.cartService.cart.CartDeliveryPhone1 = this.customer.CustomerPhone1;
    this.cartService.cart.CartDeliveryPhone2 = this.customer.CustomerPhone2;
    //this.cartService.cart.CartMOPId = this.cartService.cart.CartMOPId;
    this.cartService.cart.CartDeliveryCity = this.getListItemName(this.cities, this.customer.CustomerCityId);
    this.cartService.cart.CartDeliveryAreaId = this.customer.CustomerAreaId;
    this.cartService.cart.CartType = this.isHomeDelivery ? "HD" : "TA";
    this.cartService.cart.CartTypeId = this.isHomeDelivery
      ? OrderTypeIds.HomeDelivery
      : OrderTypeIds.TakeAway;
      this.cartService.cart.CartLocationId = this.currentSelectedStore
      ? this.currentSelectedStore.id
      : null;
    
    try {
      this.isLoading = true;
      let cartData = new Cart(this.cartService.cart);
      const cartResponse = await this.cartService.checkoutCart(cartData);
      this.isLoading = false;
      if (cartResponse) {
        this.cartService.setCart(new Cart());
        this.router.navigate(["/order-message",cartResponse]);
      } else {
        this.messageService.add({
          key: "checkout",
          severity: "error",
          summary: "Error",
          detail: "Order not sent!.",
        });
      }

    } catch (error) {
      this.isLoading = false;
      console.log(error);
      this.messageService.add({
        key: "checkout",
        severity: "error",
        summary: "Error",
        detail: "Order not sent!.",
      });

    }

  }

  getPhoneValidation(val: any) {
    console.log(val);
    let strValue;
    if (val) {
      strValue = val.toString();
    }
    if (strValue && strValue.length !== 11) {
      return true;
    } else {
      return false;
    }
  }

  isAnyItemInCart() {
    return (
      this.cartService.cart &&
      this.cartService.cartDetailList &&
      this.cartService.cartDetailList.length
    );
  }

  getListItemName(list: any[] ,id: number) {
    let name = list.find((x) => x.value == id);
    if (name) {
      return name.label;
    } else return null;
  }

  getCityAreas(id) {
    this.messageService.clear();    
    console.log(id);
    if (this.defaultAreas) {
      this.areas = this.defaultAreas.filter(area => area.AreaCityId == id);
    }else{
      this.areas = [];
    }
    this.customer.CustomerAreaId = null;
    let selectedCity:City;
    if(this.cities){
      selectedCity = this.cities.find(x=>x.CityId == id);
    }
    let cityName = "Selected city"
    if(selectedCity){
      cityName = selectedCity.CityName;
    }

    if(!this.areas || !this.areas.length){
      this.messageService.add({
        key: "checkout",
        severity: "info",
        summary: "No Home Delivery",
        detail: "Currently there is no Home Delivery facility in " + cityName,
        life: 10000
      });

    }
  }
}
