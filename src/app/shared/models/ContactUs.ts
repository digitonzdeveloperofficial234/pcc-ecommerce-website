import {BaseModel} from './BaseModel';

export class ContactUs extends BaseModel{

    public ContactUsId:number;
    public ContactUsDate:Date;
    public ContactUsContactUsTypeId:number;
    public ContactUsName:string;
    public ContactUsMobileNumber:string;
    public ContactUsEmail:string;
    public ContactUsLocationId:number;
    public ContactUsMessage:string;
    public ContactUsAddBy:number;
    public ContactUsAddTime:Date;
    public ContactUsEditBy:number;
    public ContactUsEditTime:Date;
    
    constructor(obj?: any){
        super(obj);
        this.initialize(obj);        
    }
    initialize(obj?:any){
        this.ContactUsId = obj && obj.ContactUsId || null;
        this.ContactUsDate = obj && obj.ContactUsDate && new Date(obj.ContactUsDate) || null;
        this.ContactUsContactUsTypeId = obj && obj.ContactUsContactUsTypeId || null;
        this.ContactUsName = obj && obj.ContactUsName || null;
        this.ContactUsMobileNumber = obj && obj.ContactUsMobileNumber || null;
        this.ContactUsEmail = obj && obj.ContactUsEmail || null;
        this.ContactUsLocationId = obj && obj.ContactUsLocationId || null;
        this.ContactUsMessage = obj && obj.ContactUsMessage || null;
        this.ContactUsAddBy = obj && obj.ContactUsAddBy || null;
        this.ContactUsAddTime = obj && obj.ContactUsAddTime && new Date(obj.ContactUsAddTime) || null;
        this.ContactUsEditBy = obj && obj.ContactUsEditBy || null;
        this.ContactUsEditTime = obj && obj.ContactUsEditTime && new Date(obj.ContactUsEditTime) || null;

    }

    getKeyFieldName():string{
        return "ContactUsId";
    }

    public static bodyToObjectArray(body)
    {
        var contactUsList:ContactUs[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var contactUs = new ContactUs(body[i]);
            contactUsList.push(contactUs);
        }
        return contactUsList;
    }

    getFieldsForLabel():string[]{
        return ["ContactUsId", "ContactUsCode","ContactUsName"];
    }

}