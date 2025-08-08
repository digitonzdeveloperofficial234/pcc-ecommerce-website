import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class Customer extends BaseModel{

   public CustomerId:number;
   public CustomerBusinessEntityId:number;
   public CustomerCode:string;
   public CustomerMapCode:string;
   public CustomerCustomerTypeId:number;
   public CustomerPrefix:string;
   public CustomerTitle:string;
   public CustomerName:string;
   public CustomerMapName:string;
   public CustomerFirstName:string;
   public CustomerMiddleName:string;
   public CustomerLastName:string;
   public CustomerGender:unknown;
   public CustomerLeadSourceId:number;
   public CustomerLeadSourceDate:Date;
   public CustomerVendorLeadActivityId:number;
   public CustomerRegistrationDate:Date;
   public CustomerPhoneTypeId1:number;
   public CustomerPhone1:string;
   public CustomerPhoneTypeId2:number;
   public CustomerPhone2:string;
   public CustomerPhoneTypeId3:number;
   public CustomerPhone3:string;
   public CustomerEmail1:string;
   public CustomerEmail2:string;
   public CustomerSalesPersonId:number;
   public CustomerNationalityId:number;
   public CustomerIdTypeId:number;
   public CustomerIdNumber:string;
   public CustomerDesignationId:number;
   public CustomerEducationId:number;
   public CustomerExperienceYears:number;
   public CustomerDOB:Date;
   public CustomerAddress1:string;
   public CustomerAddress2:string;
   public CustomerCityId:number;
   public CustomerAreaId:number;
   public CustomerComments:string;
   public CustomerContactPerson:string;
   public CustomerCustomerCompanyId:number;
   public CustomerPostalAddressId:number;
   public CustomerTaxNo:string;
   public CustomerGSTNo:string;
   public CustomerOpeningBalance:number;
   public CustomerAddBy:number;
   public CustomerAddTime:Date;
   public CustomerEditBy:number;
   public CustomerEditTime:Date;
   public CustomerDOBText = '';
   public CustomerSecretPhoneNo: string;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.CustomerId = obj && obj.CustomerId || null;
       this.CustomerBusinessEntityId = obj && obj.CustomerBusinessEntityId || null;
       this.CustomerCode = obj && obj.CustomerCode || null;
       this.CustomerMapCode = obj && obj.CustomerMapCode || null;
       this.CustomerCustomerTypeId = obj && obj.CustomerCustomerTypeId || null;
       this.CustomerPrefix = obj && obj.CustomerPrefix || null;
       this.CustomerTitle = obj && obj.CustomerTitle || null;
       this.CustomerName = obj && obj.CustomerName || null;
       this.CustomerMapName = obj && obj.CustomerMapName || null;
       this.CustomerFirstName = obj && obj.CustomerFirstName || null;
       this.CustomerMiddleName = obj && obj.CustomerMiddleName || null;
       this.CustomerLastName = obj && obj.CustomerLastName || null;
       this.CustomerGender = obj && obj.CustomerGender || null;
       this.CustomerLeadSourceId = obj && obj.CustomerLeadSourceId || null;
       this.CustomerLeadSourceDate = obj && obj.CustomerLeadSourceDate && new Date(obj.CustomerLeadSourceDate) || null;
       this.CustomerVendorLeadActivityId = obj && obj.CustomerVendorLeadActivityId || null;
       this.CustomerRegistrationDate = obj && obj.CustomerRegistrationDate && new Date(obj.CustomerRegistrationDate) || null;
       this.CustomerPhoneTypeId1 = obj && obj.CustomerPhoneTypeId1 || null;
       this.CustomerPhone1 = obj && obj.CustomerPhone1 || null;
       this.CustomerPhoneTypeId2 = obj && obj.CustomerPhoneTypeId2 || null;
       this.CustomerPhone2 = obj && obj.CustomerPhone2 || null;
       this.CustomerPhoneTypeId3 = obj && obj.CustomerPhoneTypeId3 || null;
       this.CustomerPhone3 = obj && obj.CustomerPhone3 || null;
       this.CustomerEmail1 = obj && obj.CustomerEmail1 || null;
       this.CustomerEmail2 = obj && obj.CustomerEmail2 || null;
       this.CustomerSalesPersonId = obj && obj.CustomerSalesPersonId || null;
       this.CustomerNationalityId = obj && obj.CustomerNationalityId || null;
       this.CustomerIdTypeId = obj && obj.CustomerIdTypeId || null;
       this.CustomerIdNumber = obj && obj.CustomerIdNumber || null;
       this.CustomerDesignationId = obj && obj.CustomerDesignationId || null;
       this.CustomerEducationId = obj && obj.CustomerEducationId || null;
       this.CustomerExperienceYears = obj && obj.CustomerExperienceYears || null;
       this.CustomerDOB = obj && obj.CustomerDOB && new Date(obj.CustomerDOB) || null;
       this.CustomerAddress1 = obj && obj.CustomerAddress1 || null;
       this.CustomerAddress2 = obj && obj.CustomerAddress2 || null;
       this.CustomerCityId = obj && obj.CustomerCityId || null;
       this.CustomerComments = obj && obj.CustomerComments || null;
       this.CustomerContactPerson = obj && obj.CustomerContactPerson || null;
       this.CustomerAreaId = obj && obj.CustomerAreaId || null;
       this.CustomerCustomerCompanyId = obj && obj.CustomerCustomerCompanyId || null;
       this.CustomerPostalAddressId = obj && obj.CustomerPostalAddressId || null;
       this.CustomerTaxNo = obj && obj.CustomerTaxNo || null;
       this.CustomerGSTNo = obj && obj.CustomerGSTNo || null;
       this.CustomerOpeningBalance = obj && obj.CustomerOpeningBalance || null;
       this.CustomerAddBy = obj && obj.CustomerAddBy || null;
       this.CustomerAddTime = obj && obj.CustomerAddTime && new Date(obj.CustomerAddTime) || null;
       this.CustomerEditBy = obj && obj.CustomerEditBy || null;
       this.CustomerEditTime = obj && obj.CustomerEditTime && new Date(obj.CustomerEditTime) || null;

       if (this.CustomerPhone1) {
        this.CustomerSecretPhoneNo = "********" + this.CustomerPhone1.slice(8, this.CustomerPhone1.length);
       }
}

    getKeyFieldName():string{
        return "CustomerId";
    }


    public static bodyToObjectArray(body){
        var list:Customer[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var customer = Customer.bodyToObject(body[i]);
            list.push(customer);
        }
        return list;
    }

    public static bodyToObject(res){
        return new Customer(res);
    }
    
    
    public getSTFields():STField[]{
        return [

        ]
    }    

}

