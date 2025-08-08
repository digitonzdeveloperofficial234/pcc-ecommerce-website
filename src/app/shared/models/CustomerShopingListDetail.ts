import {BaseModel} from './BaseModel';

export class CustomerShopingListDetail extends BaseModel{
    public CustomerShopingListDetailId:number;
    public CustomerShopingListDetailCustomerShopingListId:number;
    public CustomerShopingListDetailItem:string;
    public CustomerShopingListDetailAddBy : number;
    public CustomerShopingListDetailAddTime : Date;
    public CustomerShopingListDetailEditBy : number;
    public CustomerShopingListDetailEditTime : Date;

    constructor(obj?: any){
        super(obj);
        this.initialize(obj);        
    }
    initialize(obj?:any){
        this.CustomerShopingListDetailId = obj && obj.CustomerShopingListDetailId || null;
        this.CustomerShopingListDetailCustomerShopingListId = obj && obj.CustomerShopingListDetailCustomerShopingListId || null;
        this.CustomerShopingListDetailItem = obj && obj.CustomerShopingListDetailItem || null;
        this.CustomerShopingListDetailAddBy = obj && obj.CustomerShopingListDetailAddBy || null;
        this.CustomerShopingListDetailAddTime = obj && obj.CustomerShopingListDetailAddTime || null;
        this.CustomerShopingListDetailEditBy = obj && obj.CustomerShopingListDetailEditBy || null;
        this.CustomerShopingListDetailEditTime = obj && obj.CustomerShopingListDetailEditTime || null;        

        
    }

    getKeyFieldName():string{
        return "CustomerShopingListDetailId";
    }

    public static bodyToObjectArray(body)
    {
        var list:CustomerShopingListDetail[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var customerShopingList = CustomerShopingListDetail.bodyToObject(body[i]);
            list.push(customerShopingList);
        }
        return list;
    }

    public static bodyToObject(res){
        if(!res){
            return null;
        }
        return new CustomerShopingListDetail(res);
    }
}