import { BaseModel } from "./BaseModel";
import { ItemClassImage } from "./ItemClassImage";

export class ItemClass extends BaseModel {
  public ItemClassId: number;
  public ItemClassCode: string;
  public ItemClassCodeOld: string;
  public ItemClassName: string;
  public ItemClassNameMap: string;
  public ItemClassParentId: number;
  public ItemClassLevel: number;
  public ItemClassDepreciationRate: number;
  public ItemClassLifeYear: number;
  public ItemClassLifeMonth: number;
  public ItemClassItemCOAId: number;
  public ItemClassItemCOACode: string;
  public ItemClassDepreciationCOAId: number;
  public ItemClassDepreciationCOACode: string;
  public ItemClassDamageCOAId: number;
  public ItemClassDamageCOACode: string;
  public ItemClassLossCOAId: number;
  public ItemClassLossCOACode: string;
  public ItemClassGainCOAId: number;
  public ItemClassGainCOACode: string;
  public ItemClassDepreciationMethodId: number;
  public ItemClassAddBy: number;
  public ItemClassAddTime: Date;
  public ItemClassEditBy: number;
  public ItemClassEditTime: Date;

  public label: string;
  public data: any;
  public icon: string;
  public expandedIcon: string;
  public collapsedIcon: string;
  public children: ItemClass[];

  public value: number;
  public disabled: boolean;

  public ItemClassNameLimited: string;

  public ItemClassImages: ItemClassImage[];

  constructor(obj?: any) {
    super(obj);
    this.initialize(obj);
  }

  initialize(obj) {
    this.ItemClassId = (obj && obj.ItemClassId) || null;
    this.ItemClassCode = (obj && obj.ItemClassCode) || null;
    this.ItemClassCodeOld = (obj && obj.ItemClassCodeOld) || null;
    this.ItemClassName = (obj && obj.ItemClassName) || null;
    this.ItemClassNameMap = (obj && obj.ItemClassNameMap) || null;
    this.ItemClassParentId = (obj && obj.ItemClassParentId) || null;
    this.ItemClassLevel = (obj && obj.ItemClassLevel) || null;
    this.ItemClassDepreciationRate =
      (obj && obj.ItemClassDepreciationRate) || null;
    this.ItemClassLifeYear = (obj && obj.ItemClassLifeYear) || null;
    this.ItemClassLifeMonth = (obj && obj.ItemClassLifeMonth) || null;
    this.ItemClassItemCOAId = (obj && obj.ItemClassItemCOAId) || null;
    this.ItemClassItemCOACode = (obj && obj.ItemClassItemCOACode) || null;
    this.ItemClassDepreciationCOAId =
      (obj && obj.ItemClassDepreciationCOAId) || null;
    this.ItemClassDepreciationCOACode =
      (obj && obj.ItemClassDepreciationCOACode) || null;
    this.ItemClassDamageCOAId = (obj && obj.ItemClassDamageCOAId) || null;
    this.ItemClassDamageCOACode = (obj && obj.ItemClassDamageCOACode) || null;
    this.ItemClassLossCOAId = (obj && obj.ItemClassLossCOAId) || null;
    this.ItemClassLossCOACode = (obj && obj.ItemClassLossCOACode) || null;
    this.ItemClassGainCOAId = (obj && obj.ItemClassGainCOAId) || null;
    this.ItemClassGainCOACode = (obj && obj.ItemClassGainCOACode) || null;
    this.ItemClassDepreciationMethodId =
      (obj && obj.ItemClassDepreciationMethodId) || null;
    this.ItemClassAddBy = (obj && obj.ItemClassAddBy) || null;
    this.ItemClassAddTime =
      (obj && obj.ItemClassAddTime && new Date(obj.ItemClassAddTime)) || null;
    this.ItemClassEditBy = (obj && obj.ItemClassEditBy) || null;
    this.ItemClassEditTime =
      (obj && obj.ItemClassEditTime && new Date(obj.ItemClassEditTime)) || null;

    this.ItemClassImages =
      (obj &&
        obj.ItemClassImages &&
        ItemClassImage.bodyToObjectArray(obj.ItemClassImages)) ||
      [];

    this.label = this.ItemClassName;
    this.value = this.ItemClassId;
    //this.label = obj && obj.label || null;
    this.data = (obj && obj.data) || null;

    if (this.ItemClassLevel == 2) {
      //this.icon = "fa fa-file-image-o";
    } else {
      //this.icon = "fa fa-file-image-o";
    }
    this.expandedIcon = "fa fa-folder-open";
    this.collapsedIcon = "fa fa-folder";
    this.children =
      (obj && obj.children && ItemClass.bodyToObjectArray(obj.children)) || [];

    if (this.ItemClassName && this.ItemClassName.length > 20) {
      this.ItemClassNameLimited = this.ItemClassName.slice(0, 17).concat("...");
    } else {
      this.ItemClassNameLimited = this.ItemClassName;
    }
  }

  getKeyFieldName(): string {
    return "ItemClassId";
  }

  public static bodyToObjectArray(body) {
    var list: ItemClass[] = [];
    for (var i = 0; i < body.length; i++) {
      var itemclass = ItemClass.bodyToObject(body[i]);
      list.push(itemclass);
    }
    return list;
  }

  public static bodyToObject(res) {
    return new ItemClass(res);
  }

  getFieldsForLabel(): string[] {
    return ["ItemClassId", "ItemClassCode", "ItemClassName"];
  }

  isFieldCentrallyManaged(field): Boolean {
    return ["ItemClassId", "ItemClassCode", "ItemClassName"].includes(field);
  }
}
