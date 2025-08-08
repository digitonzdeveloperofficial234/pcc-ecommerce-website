import {BaseModel} from './BaseModel';
import { ItemClass } from '.';

export class ContactUsType extends BaseModel{
    public ContactUsTypeId: number;
    public ContactUsTypeCode:string;
    public ContactUsTypeName:string;
    public ContactUsTypeMapName:string;
    public ContactUsTypeItemClassId:number;
    public ContactUsTypeAddBy : number;
    public ContactUsTypeAddTime : Date;
    public ContactUsTypeEditBy : number;
    public ContactUsTypeEditTime : Date;

    public ItemClass : ItemClass;
    
    public disabled: boolean;
    
    public label:string;
    public value:any;


    constructor(obj?: any){
        super(obj);
        this.initialize(obj);        
    }
    initialize(obj?:any){
        this.ContactUsTypeId = obj && obj.ContactUsTypeId || null;
        this.ContactUsTypeCode = obj && obj.ContactUsTypeCode || null;
        this.ContactUsTypeName = obj && obj.ContactUsTypeName || null;
        this.ContactUsTypeMapName = obj && obj.ContactUsTypeMapName || null;
        this.ContactUsTypeItemClassId = obj && obj.ContactUsTypeItemClassId || null;
        this.ContactUsTypeAddBy = obj && obj.ContactUsTypeAddBy || null;
        this.ContactUsTypeAddTime = obj && obj.ContactUsTypeAddTime || null;
        this.ContactUsTypeEditBy = obj && obj.ContactUsTypeEditBy || null;
        this.ContactUsTypeEditTime = obj && obj.ContactUsTypeEditTime || null;        

        this.ItemClass = obj && obj.ItemClass && ItemClass.bodyToObject(obj.ItemClass) || null;

        this.label = this.ContactUsTypeName;
        this.value = this.ContactUsTypeId;
    }

    getKeyFieldName():string{
        return "ContactUsTypeId";
    }

    public static bodyToObjectArray(body)
    {
        var list:ContactUsType[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var contactUsType = ContactUsType.bodyToObject(body[i]);
            list.push(contactUsType);
        }
        return list;
    }

    public static bodyToObject(res){
        return new ContactUsType(res);
    }
 
    
    

    getFieldsForLabel():string[]{
        return ["ContactUsTypeId", "ContactUsTypeCode","ContactUsTypeName"];
    }

    isFieldCentrallyManaged(field):Boolean{
        return ["ContactUsTypeId", "ContactUsTypeCode","ContactUsTypeName"].includes(field);
    }    
}