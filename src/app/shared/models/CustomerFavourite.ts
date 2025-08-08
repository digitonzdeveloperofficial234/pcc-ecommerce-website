import {BaseModel} from './BaseModel';
import { Item } from './Item';

export class CustomerFavourite extends BaseModel{
    public CustomerFavouriteId:number;
    public CustomerFavouriteCustomerId:number;
    public CustomerFavouriteItemId:number;
    public CustomerFavouriteItemCurSale:Date;
    public CustomerFavouriteAddBy : number;
    public CustomerFavouriteAddTime : Date;
    public CustomerFavouriteEditBy : number;
    public CustomerFavouriteEditTime : Date;
    
    public Item: Item;

    constructor(obj?: any){
        super(obj);
        this.initialize(obj);        
    }
    initialize(obj?:any){
        this.CustomerFavouriteId = obj && obj.CustomerFavouriteId || null;
        this.CustomerFavouriteCustomerId = obj && obj.CustomerFavouriteCustomerId || null;
        this.CustomerFavouriteItemId = obj && obj.CustomerFavouriteItemId || null;
        this.CustomerFavouriteItemCurSale = obj && obj.CustomerFavouriteItemCurSale && new Date(obj.CustomerFavouriteItemCurSale) || null;
        this.CustomerFavouriteAddBy = obj && obj.CustomerFavouriteAddBy || null;
        this.CustomerFavouriteAddTime = obj && obj.CustomerFavouriteAddTime || null;
        this.CustomerFavouriteEditBy = obj && obj.CustomerFavouriteEditBy || null;
        this.CustomerFavouriteEditTime = obj && obj.CustomerFavouriteEditTime || null;        
        this.Item = obj && Item.bodyToObject(obj.Item);
    }

    getKeyFieldName():string{
        return "CustomerFavouriteId";
    }

    public static bodyToObjectArray(body)
    {
        var list:CustomerFavourite[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var customerFavourite = CustomerFavourite.bodyToObject(body[i]);
            list.push(customerFavourite);
        }
        return list;
    }

    public static bodyToObject(res){
        if(!res){
            return null;
        }
        return new CustomerFavourite(res);
    }
}