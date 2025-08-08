import { BaseModel } from "./BaseModel";
import { BusinessEntity } from "../models";
import { Brand } from "./Brand";
import { Manufacturer } from "./Manufacturer";
import { ItemImage } from "./ItemImage";

export class Item extends BaseModel {
  public ItemId: number;
  public ItemAutoNo: number;
  public ItemAuthorityReference: string;
  public ItemCode: string;
  public ItemName: string;
  public ItemName2: string;
  public ItemName3: string;
  public ItemItemClassId: number;
  public ItemCategoryId: number;
  public ItemCategoryCode: string;
  public ItemCategoryName: string;
  public ItemSubCategoryId: number;
  public ItemSubCategoryCode: string;
  public ItemSubCategoryName: string;
  public ItemCategoryThirdLevelId: number;
  public ItemCategoryThirdLevelCode: string;
  public ItemCategoryThirdLevelName: string;
  public ItemQuality: string;
  public ItemBrandId: number;
  public ItemManufacturerId: number;
  public ItemSupplierId: number;
  public ItemDepartmentId: number;
  public ItemMaterialId: number;
  public ItemLocation: string;
  public ItemGender: string;
  public ItemSeasonId: number;
  public ItemHQId: string;
  public ItemCartonCode: string;
  public ItemRefCode: string;
  public ItemMFId: string;
  public ItemDescription: string;
  public ItemMapDescription: string;
  public ItemItemTypeId: number;
  public ItemCostCode: string;
  public ItemShelfLife: string;
  public ItemReorderLevel: number;
  public ItemMaxQty: number;
  public ItemLeadTime: number;
  public ItemSalesCommissionPercentage: number;
  public ItemSalesCommission: number;
  public ItemIncentivePercentage: number;
  public ItemIsDiscount: boolean;
  public ItemIsPrintBarcode: boolean;
  public ItemIsSMS: boolean;
  public ItemIsQuota: boolean;
  public ItemIsServices: boolean;
  public ItemButtonColor: string;
  public ItemComments: string;
  public ItemIsStamplable: boolean;
  public ItemIsActive: boolean;
  public ItemSize: number;
  public ItemUnitSize: string;
  public ItemUOM: string;
  public ItemPackingWeight: number;
  public ItemWeightInKG: number;
  public ItemOBCost: number;
  public ItemOBSale: number;
  //public ItemCurCost: number;
  public ItemCurSale: number;
  public ItemCurWholeSale: number;
  public ItemWarehouseCostPrice: number;
  public ItemWarehouseSalePrice: number;
  public ItemMinPrice: number;
  public ItemMaxPrice: number;
  public ItemMarket: number;
  public ItemLastCost: number;
  public ItemLastSale: number;
  public ItemMarginPercentage: number;
  public ItemEmployee: number;
  public ItemTP: number;
  public ItemRP: number;
  public ItemListPrice: number;
  public ItemQDQuantity: number;
  public ItemQDPrice: number;
  public ItemReplacementCost: number;
  public ItemDiscountIsPercentage: boolean;
  public ItemDiscountValuePercentage: number;
  public ItemGSTIsAllowed: boolean;
  public ItemGSTTypeId: number;
  public ItemGSTCalculationOn: number;
  public ItemGSTPercentage: number;
  public ItemITaxPercentage: number;
  public ItemWHTaxPercentage: number;
  public ItemSalesTaxPercentage: number;
  public ItemFEDuty: number;
  public ItemVATIsAllowed: boolean;
  public ItemVAT: number;
  public ItemShelfRent: number;
  public ItemCCChargesPercentage: number;
  public ItemAdvTaxPercentage: number;
  public ItemWeightValue: number;
  public ItemWeightUnit: string;
  public ItemIsTaxable: boolean;
  public ItemSizeW: number;
  public ItemSizeH: number;
  public ItemSizeL: number;
  public ItemSizeUnit: number;
  public ItemPackingUnit: string;

  public ItemPacking: number;
  public ItemPackedUnit: string;

  public ItemPacking2: number;
  public ItemPackedUnit2: string;

  public ItemPacking3: number;
  public ItemPackedUnit3: string;

  public ItemPackOf: number;
  public ItemMeasuringUnit: string;
  public ItemCBMWeight: number;
  public ItemQTYOB: number;
  public ItemFCPrice: number;
  public ItemProductCombGroupId: number;
  public ItemProductComb2GroupId: number;
  public ItemCityId: number;
  public ItemBusinessEntityId: number;
  public ItemCountryId: number;
  public ItemGenericName: string;
  public ItemIsfridgeItem: boolean;
  public ItemStoringInstructions: string;
  public ItemAddTime: Date;
  public ItemAddBy: number;
  public ItemEditTime: Date;
  public ItemEditBy: number;
  public ItemCodeOld: string;
  public AutoOld: number;

  public BusinessEntity: BusinessEntity;
  public Brand: Brand;
  public Manufacturer: Manufacturer;
  public disabled: boolean;
  public label: string;
  public value: number;

  public Name: string;
  public isFavourite: boolean;
  // public BrandName:string;
  // public ManufacturerName:string;

  public DefProductCombinationList: number[] = [];
  public DefProductCombination2List: number[] = [];

  public ItemImages: ItemImage[];

  public ItemLimitedNameHome: string;
  public ItemLimitedNameShop: string;
  public ItemNameProper: string = "";

  constructor(obj?: any) {
    super(obj);
    this.initialize(obj);
    //this.calculateCourseDuration();
  }

  initialize(obj?: any) {
    this.ItemId = (obj && obj.ItemId) || null;
    this.ItemAutoNo = (obj && obj.ItemAutoNo) || null;
    this.ItemAuthorityReference = (obj && obj.ItemAuthorityReference) || null;
    this.ItemCode = (obj && obj.ItemCode) || null;
    this.ItemName = (obj && obj.ItemName) || null;
    this.ItemName2 = (obj && obj.ItemName2) || null;
    this.ItemName3 = (obj && obj.ItemName3) || null;
    this.ItemItemClassId = (obj && obj.ItemItemClassId) || null;
    this.ItemCategoryId = (obj && obj.ItemCategoryId) || null;
    this.ItemCategoryCode = (obj && obj.ItemCategoryCode) || null;
    this.ItemCategoryName = (obj && obj.ItemCategoryName) || null;
    this.ItemSubCategoryId = (obj && obj.ItemSubCategoryId) || null;
    this.ItemSubCategoryCode = (obj && obj.ItemSubCategoryCode) || null;
    this.ItemSubCategoryName = (obj && obj.ItemSubCategoryName) || null;
    this.ItemCategoryThirdLevelId =
      (obj && obj.ItemCategoryThirdLevelId) || null;
    this.ItemCategoryThirdLevelCode =
      (obj && obj.ItemCategoryThirdLevelCode) || null;
    this.ItemCategoryThirdLevelName =
      (obj && obj.ItemCategoryThirdLevelName) || null;
    this.ItemQuality = (obj && obj.ItemQuality) || null;
    this.ItemBrandId = (obj && obj.ItemBrandId) || null;
    this.ItemManufacturerId = (obj && obj.ItemManufacturerId) || null;
    this.ItemSupplierId = (obj && obj.ItemSupplierId) || null;
    this.ItemDepartmentId = (obj && obj.ItemDepartmentId) || null;
    this.ItemMaterialId = (obj && obj.ItemMaterialtId) || null;
    this.ItemSeasonId = (obj && obj.ItemSeasonId) || null;
    this.ItemLocation = (obj && obj.ItemLocation) || null;
    this.ItemGender = (obj && obj.ItemGender) || null;
    this.ItemHQId = (obj && obj.ItemHQId) || null;
    this.ItemCartonCode = (obj && obj.ItemCartonCode) || null;
    this.ItemRefCode = (obj && obj.ItemRefCode) || null;
    this.ItemMFId = (obj && obj.ItemMFId) || null;
    this.ItemDescription = (obj && obj.ItemDescription) || null;
    this.ItemMapDescription = (obj && obj.ItemMapDescription) || null;
    this.ItemItemTypeId = (obj && obj.ItemItemTypeId) || null;
    this.ItemCostCode = (obj && obj.ItemCostCode) || null;
    this.ItemShelfLife = (obj && obj.ItemShelfLife) || null;
    this.ItemReorderLevel = (obj && obj.ItemReorderLevel) || null;
    this.ItemMaxQty = (obj && obj.ItemMaxQty) || null;
    this.ItemLeadTime = (obj && obj.ItemLeadTime) || null;
    this.ItemSalesCommissionPercentage =
      (obj && obj.ItemSalesCommissionPercentage) || null;
    this.ItemSalesCommission = (obj && obj.ItemSalesCommission) || null;
    this.ItemIncentivePercentage = (obj && obj.ItemIncentivePercentage) || null;
    this.ItemIsDiscount = (obj && obj.ItemIsDiscount == 1) || false;
    this.ItemIsPrintBarcode = (obj && obj.ItemIsPrintBarcode == 1) || false;
    this.ItemIsSMS = (obj && obj.ItemIsSMS == 1) || false;
    this.ItemIsQuota = (obj && obj.ItemIsQuota == 1) || false;
    this.ItemIsServices = (obj && obj.ItemIsServices == 1) || false;
    this.ItemButtonColor = (obj && obj.ItemButtonColor) || null;
    this.ItemComments = (obj && obj.ItemComments) || null;
    this.ItemIsStamplable = (obj && obj.ItemIsStamplable == 1) || false;
    this.ItemIsActive = (obj && obj.ItemIsActive == 1) || false;
    this.ItemSize = (obj && obj.ItemSize) || null;
    this.ItemUnitSize = (obj && obj.ItemUnitSize) || null;

    this.ItemPacking = (obj && obj.ItemPacking) || null;
    this.ItemPackedUnit = (obj && obj.ItemPackedUnit) || null;

    this.ItemPacking2 = (obj && obj.ItemPacking2) || null;
    this.ItemPackedUnit2 = (obj && obj.ItemPackedUnit2) || null;

    this.ItemPacking3 = (obj && obj.ItemPacking3) || null;
    this.ItemPackedUnit3 = (obj && obj.ItemPackedUnit3) || null;

    this.ItemUOM = (obj && obj.ItemUOM) || null;
    this.ItemPackingWeight = (obj && obj.ItemPackingWeight) || null;
    this.ItemWeightInKG = (obj && obj.ItemWeightInKG) || null;
    this.ItemOBCost = (obj && obj.ItemOBCost) || null;
    this.ItemOBSale = (obj && obj.ItemOBSale) || null;
    //this.ItemCurCost = (obj && obj.ItemCurCost) || null;
    this.ItemCurSale = (obj && obj.ItemCurSale) || null;
    this.ItemCurWholeSale = (obj && obj.ItemCurWholeSale) || null;
    this.ItemWarehouseCostPrice = (obj && obj.ItemWarehouseCostPrice) || null;
    this.ItemWarehouseSalePrice = (obj && obj.ItemWarehouseSalePrice) || null;
    this.ItemMinPrice = (obj && obj.ItemMinPrice) || null;
    this.ItemMaxPrice = (obj && obj.ItemMaxPrice) || null;
    this.ItemMarket = (obj && obj.ItemMarket) || null;
    this.ItemLastCost = (obj && obj.ItemLastCost) || null;
    this.ItemLastSale = (obj && obj.ItemLastSale) || null;
    this.ItemMarginPercentage = (obj && obj.ItemMarginPercentage) || null;
    this.ItemEmployee = (obj && obj.ItemEmployee) || null;
    this.ItemTP = (obj && obj.ItemTP) || null;
    this.ItemRP = (obj && obj.ItemRP) || null;
    this.ItemListPrice = (obj && obj.ItemListPrice) || null;
    this.ItemQDQuantity = (obj && obj.ItemQDQuantity) || null;
    this.ItemQDPrice = (obj && obj.ItemQDPrice) || null;
    this.ItemReplacementCost = (obj && obj.ItemReplacementCost) || null;
    this.ItemDiscountIsPercentage =
      (obj && obj.ItemDiscountIsPercentage == 1) || false;
    this.ItemDiscountValuePercentage =
      (obj && obj.ItemDiscountValuePercentage) || null;
    this.ItemGSTIsAllowed = (obj && obj.ItemGSTIsAllowed == 1) || false;
    this.ItemGSTTypeId = (obj && obj.ItemGSTTypeId) || null;
    this.ItemGSTCalculationOn = (obj && obj.ItemGSTCalculationOn) || null;
    this.ItemGSTPercentage = (obj && obj.ItemGSTPercentage) || null;
    this.ItemITaxPercentage = (obj && obj.ItemITaxPercentage) || null;
    this.ItemWHTaxPercentage = (obj && obj.ItemWHTaxPercentage) || null;
    this.ItemSalesTaxPercentage = (obj && obj.ItemSalesTaxPercentage) || null;
    this.ItemFEDuty = (obj && obj.ItemFEDuty) || null;
    this.ItemVATIsAllowed = (obj && obj.ItemVATIsAllowed == 1) || false;
    this.ItemVAT = (obj && obj.ItemVAT) || null;
    this.ItemShelfRent = (obj && obj.ItemShelfRent) || null;
    this.ItemCCChargesPercentage = (obj && obj.ItemCCChargesPercentage) || null;
    this.ItemAdvTaxPercentage = (obj && obj.ItemAdvTaxPercentage) || null;
    this.ItemWeightValue = (obj && obj.ItemWeightValue) || null;
    this.ItemWeightUnit = (obj && obj.ItemWeightUnit) || null;
    this.ItemIsTaxable = (obj && obj.ItemIsTaxable == 1) || false;
    this.ItemSizeW = (obj && obj.ItemSizeW) || null;
    this.ItemSizeH = (obj && obj.ItemSizeH) || null;
    this.ItemSizeL = (obj && obj.ItemSizeL) || null;
    this.ItemSizeUnit = (obj && obj.ItemSizeUnit) || null;
    this.ItemPackingUnit = (obj && obj.ItemPackingUnit) || null;
    this.ItemPackOf = (obj && obj.ItemPackOf) || null;
    this.ItemMeasuringUnit = (obj && obj.ItemMeasuringUnit) || null;
    this.ItemCBMWeight = (obj && obj.ItemCBMWeight) || null;
    this.ItemQTYOB = (obj && obj.ItemQTYOB) || null;
    this.ItemFCPrice = (obj && obj.ItemFCPrice) || null;
    this.ItemProductCombGroupId = (obj && obj.ItemProductCombGroupId) || null;
    this.ItemProductComb2GroupId = (obj && obj.ItemProductComb2GroupId) || null;
    this.ItemCityId = (obj && obj.ItemCityId) || null;
    this.ItemBusinessEntityId = (obj && obj.ItemBusinessEntityId) || null;
    this.ItemCountryId = (obj && obj.ItemCountryId) || null;
    this.ItemGenericName = (obj && obj.ItemGenericName) || null;
    this.ItemIsfridgeItem = (obj && obj.ItemIsfridgeItem == 1) || false;
    this.ItemStoringInstructions = (obj && obj.ItemStoringInstructions) || null;
    this.ItemAddTime =
      (obj && obj.ItemAddTime && new Date(obj.ItemAddTime)) || null;
    this.ItemAddBy = (obj && obj.ItemAddBy) || null;
    this.ItemEditTime =
      (obj && obj.ItemEditTime && new Date(obj.ItemEditTime)) || null;
    this.ItemEditBy = (obj && obj.ItemEditBy) || null;
    this.ItemCodeOld = (obj && obj.ItemCodeOld) || null;
    this.AutoOld = (obj && obj.AutoOld) || null;
    this.BusinessEntity =
      (obj &&
        obj.BusinessEntity &&
        BusinessEntity.bodyToObject(obj.BusinessEntity)) ||
      null;
    this.Brand = (obj && obj.Brand && Brand.bodyToObject(obj.Brand)) || null;
    this.Manufacturer =
      (obj &&
        obj.Manufacturer &&
        Manufacturer.bodyToObject(obj.Manufacturer)) ||
      null;

    this.Name = "";
    if (this.ItemName) this.Name = this.ItemName + " ";
    if (this.ItemName2) this.Name = this.Name + this.ItemName2 + " ";
    if (this.ItemName3) this.Name = this.Name + this.ItemName3;

    this.DefProductCombinationList =
      (obj && obj.DefProductCombinationList) || [];
    this.DefProductCombination2List =
      (obj && obj.DefProductCombination2List) || [];

    this.value = this.ItemId;
    this.label = this.Name;

    if (this.ItemName && this.ItemName.length > 25) {
      this.ItemLimitedNameShop = this.ItemName.slice(0, 24).concat("...");
    } else {
      this.ItemLimitedNameShop = this.ItemName;
    }

    if (this.ItemName && this.ItemName.length > 20) {
      this.ItemLimitedNameHome = this.ItemName.slice(0, 15).concat("...");
    } else {
      this.ItemLimitedNameHome = this.ItemName;
    }

    this.ItemImages =
      (obj && obj.ItemImages && ItemImage.bodyToObjectArray(obj.ItemImages)) ||
      [];
    this.isFavourite = (obj && obj.isFavourite == 1) || false;

    this.ItemNameProper = this.ItemName ? this.capitalize(this.ItemName) : "";

    //this.isFavourite = commo
  }

  getKeyFieldName(): string {
    return "ItemId";
  }

  public static bodyToObjectArray(body) {
    var items: Item[] = [];
    for (var i = 0; i < body.length; i++) {
      var item = new Item(body[i]);
      items.push(item);
    }
    return items;
  }

  public static bodyToObject(res) {
    return new Item(res);
  }

  // public calculateCourseDuration(){
  //     //console.log(this.CourseDuration);
  //     //if(this.ItemStartDate && this.ItemEndDate && (this.ItemStartDate <= this.ItemEndDate)){
  //     if(this.ItemStartDate && this.ItemEndDate){
  //         //console.log(this.CourseDuration);
  //         this.CourseDuration = Helper.timeDifference(this.ItemStartDate, this.ItemEndDate)+1;
  //         //console.log(this.CourseDuration);
  //     }else{
  //         this.CourseDuration = 0;
  //     }

  //     //console.log(this.CourseDuration);
  // }

  getFieldsForLabel(): string[] {
    return ["ItemId", "ItemCode", "ItemName"];
  }

  isFieldCentrallyManaged(field): Boolean {
    return [
      "ItemId",
      "ItemCode",
      "ItemName",
      "ItemItemClassId",
      "ItemCategoryId",
      "ItemPacking",
      "ItemPackingUnit",
      "ItemPackOf",
      "ItemPackedUnit",
      "ItemMeasuringUnit",
    ].includes(field);
  }

  capitalize(string) {
    const firstLetter = string.charAt(0).toUpperCase();
    const remainingString = string.slice(1);
    const str = firstLetter + remainingString.toLowerCase();
    if (str && str.length > 40) {
      return str.slice(0, 40).concat("...");
    } else {
      return str;
    }
  }
}
