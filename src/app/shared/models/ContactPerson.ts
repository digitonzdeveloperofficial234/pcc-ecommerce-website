import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class ContactPerson extends BaseModel{

   public ContactPersonId:number;
   public ContactPersonName:string;
   public ContactPersonPostalAddressId:number;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.ContactPersonId = obj && obj.ContactPersonId || null;
       this.ContactPersonName = obj && obj.ContactPersonName || null;
       this.ContactPersonPostalAddressId = obj && obj.ContactPersonPostalAddressId || null;
}

    getKeyFieldName():string{
        return "ContactPersonId";
    }


    public static bodyToObjectArray(body){
        var list:ContactPerson[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var contactperson = ContactPerson.bodyToObject(body[i]);
            list.push(contactperson);
        }
        return list;
    }

    public static bodyToObject(res){
        return new ContactPerson(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("ContactPersonName", "ContactPersonName", true),
             new STField("ContactPersonPostalAddressId", "ContactPersonPostalAddressId", true),

        ]
    }    

}

