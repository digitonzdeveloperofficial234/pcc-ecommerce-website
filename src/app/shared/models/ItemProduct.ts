import {BaseModel} from './BaseModel';
import { BusinessEntity } from '../models';
import { STField } from '../utility/STField';
import { Item } from './Item';

export class ItemProduct extends BaseModel{

    public ItemProductId: number;
    public ItemProductAutoNo :number;
    public ItemProductItemId :number;
    public ItemProductCode: string;
    public ItemProductDefCombinationId :number;
    public ItemProductDefCombination2Id :number; 
    public ItemProductItemCode:string;
    public ItemProductComb1UniqueCode:string;
    public ItemProductQTYOB :number;
    public ItemProductQTYOBPack :number;
    public ItemProductQTYStock :number;
    public ItemProductQTYOBPackStock :number;
    public ItemProductReorderLevel :number;
    public ItemProductStockLocationId :number;
    public ItemProductStockLocationCode:string;
    public ItemProductAddTime: Date;
    public ItemProductAddBy: number;
    public ItemProductEditTime: Date;
    public ItemProductEditBy: number;

    public ItemName:string;    
    public BusinessEntity: BusinessEntity;

    public Item: Item;
    constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj?: any){

        this.ItemProductId = obj && obj.ItemProductId || null;
        this.ItemProductAutoNo = obj && obj.ItemProductAutoNo || null;
        this.ItemProductItemId = obj && obj.ItemProductItemId || null;
        this.ItemProductCode = obj && obj.ItemProductCode || null;
        this.ItemProductDefCombinationId = obj && obj.ItemProductDefCombinationId || null;
        this.ItemProductDefCombination2Id = obj && obj.ItemProductDefCombination2Id || null;
        this.ItemProductItemCode = obj && obj.ItemProductItemCode || null;
        this.ItemProductComb1UniqueCode = obj && obj.ItemProductComb1UniqueCode || null;
        this.ItemProductQTYOB = obj && obj.ItemProductQTYOB || null;
        this.ItemProductQTYOBPack = obj && obj.ItemProductQTYOBPack || null;
        this.ItemProductQTYStock = obj && obj.ItemProductQTYStock || null;
        this.ItemProductQTYOBPackStock = obj && obj.ItemProductQTYOBPackStock || null;
        this.ItemProductReorderLevel = obj && obj.ItemProductReorderLevel || null;
        this.ItemProductStockLocationId = obj && obj.ItemProductStockLocationId || null;
        this.ItemProductStockLocationCode = obj && obj.ItemProductStockLocationCode || null;
        this.ItemProductReorderLevel = obj && obj.ItemProductReorderLevel || null;

        this.ItemProductAddTime = obj && obj.ItemProductAddTime || null;
        this.ItemProductAddBy = obj && obj.ItemProductAddBy || null;
        this.ItemProductEditTime = obj && obj.ItemProductEditTime || null;
        this.ItemProductEditBy = obj && obj.ItemProductEditBy || null;

        this.BusinessEntity = obj && obj.BusinessEntity && BusinessEntity.bodyToObject(obj.BusinessEntity) || null;
        this.Item = obj && obj.Item && Item.bodyToObject(obj.Item) || null;

        this.ItemName = obj && obj.ItemName || null;

        if(this.Item){
            this.ItemName = this.Item.ItemName;
        }
    }

    getKeyFieldName():string{
        return "ItemProductId";
    }

    public static bodyToObjectArray(body)
    {
        var itemProducts:ItemProduct[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var itemProduct = new ItemProduct(body[i]);
            itemProducts.push(itemProduct);
        }
        return itemProducts;
    }

    public static bodyToObject(res){
        return new ItemProduct(res);
    }


    getFieldsForLabel():string[]{
        return ["ItemProductId", "ItemProductCode","ItemProductName"];
    }

    isFieldCentrallyManaged(field):Boolean{
        return ["ItemProductId", "ItemProductCode","ItemProductName"
        ].includes(field);
    }

    public getSTFields():STField[]{
        return [

        ]
    }   
}