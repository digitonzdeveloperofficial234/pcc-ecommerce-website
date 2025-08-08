import {BaseModel} from './BaseModel';

export class CustomerSearchList extends BaseModel{
    public CustomerSearchListId:number;
    public CustomerSearchListCustomerId:number;
    public CustomerSearchListString:string;
    public CustomerSearchListAddBy : number;
    public CustomerSearchListAddTime : Date;
    public CustomerSearchListEditBy : number;
    public CustomerSearchListEditTime : Date;
    

    constructor(obj?: any){
        super(obj);
        this.initialize(obj);        
    }
    initialize(obj?:any){
        this.CustomerSearchListId = obj && obj.CustomerSearchListId || null;
        this.CustomerSearchListCustomerId = obj && obj.CustomerSearchListCustomerId || null;
        this.CustomerSearchListString = obj && obj.CustomerSearchListString || null;
        this.CustomerSearchListAddBy = obj && obj.CustomerSearchListAddBy || null;
        this.CustomerSearchListAddTime = obj && obj.CustomerSearchListAddTime || null;
        this.CustomerSearchListEditBy = obj && obj.CustomerSearchListEditBy || null;
        this.CustomerSearchListEditTime = obj && obj.CustomerSearchListEditTime || null;        
        
    }

    getKeyFieldName():string{
        return "CustomerSearchListId";
    }

    public static bodyToObjectArray(body)
    {
        var list:CustomerSearchList[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var customerSearchList = CustomerSearchList.bodyToObject(body[i]);
            list.push(customerSearchList);
        }
        return list;
    }

    public static bodyToObject(res){
        if(!res){
            return null;
        }
        return new CustomerSearchList(res);
    }
}