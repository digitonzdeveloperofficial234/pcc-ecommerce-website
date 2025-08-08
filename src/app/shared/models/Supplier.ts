import {BaseModel} from './BaseModel';

export class Supplier extends BaseModel{
    public SupplierId:number;
    public SupplierCode:string;
    public SupplierMapCode:string;
    public SupplierSupplierTypeId:number;
    public SupplierName:string;
    public SupplierMapName:string;
    public SupplierRegisterationYear:number;
    public SupplierNumberOfEmployees:number;
    public SupplierContactPersonLandline:string;
    public SupplierContactPersonTelephoneExtension:string;
    public SupplierContactPersonMobile:string;
    public SupplierContactPersonFax:string;
    public SupplierContactPersonEmail:string;
    public SupplierContactPersonDesignation:string;
    public SupplierContactPerson2:string;
    public SupplierContactPerson2Landline:string;
    public SupplierContactPerson2TelephoneExtension:string;
    public SupplierContactPerson2Mobile:string;
    public SupplierContactPerson2Fax:string;
    public SupplierContactPerson2Email:string;
    public SupplierContactPerson2Designation:string;
    public SupplierAddress1:string;
    public SupplierAddress2:string;
    public SupplierContactNo:string;
    public SupplierProvince:string;
    public SupplierCity:string;
    public SupplierCountry:string;
    public SupplierCityId:number;
    public SupplierPostalAddressId:number;
    public SupplierTaxNo:string;
    public SupplierGSTNo:string;
    public SupplierCNICProprietor:string;
    public SupplierDrugRegAuthority:string;
    public SupplierDrugRegNo:string;
    public SupplierDrugRegDate:Date;
    public SupplierDrugRegExpiryDate:Date;
    public SupplierOtherRegAuthority:string;
    public SupplierOtherRegNo:string;
    public SupplierOtherRegDate:Date;
    public SupplierOtherRegExpiryDate:Date;
    public SupplierTurnOver:number;
    public SupplierTurnOverYear:string;
    public SupplierContactPerson:string;
    public SupplierOpeningBalance:number;
    public SupplierAddBy:number;
    public SupplierAddTime:Date;
    public SupplierEditBy:number;
    public SupplierEditTime:Date;

    public tempField1: string;
    public tempField2: string;


    // public SupplierExperiences:SupplierExperience[];
    // public SupplierAuthorizedDistributors:SupplierAuthorizedDistributor[];

    public isALreadyExist:boolean;

    public label:string;
    public value:number;
    public disabled:boolean;
    
    constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
        this.SupplierId = obj && obj.SupplierId || null;
        this.SupplierCode = obj && obj.SupplierCode || null;
        this.SupplierMapCode = obj && obj.SupplierMapCode || null;
        this.SupplierSupplierTypeId = obj && obj.SupplierSupplierTypeId || null;
        this.SupplierName = obj && obj.SupplierName || null;
        this.SupplierMapName = obj && obj.SupplierMapName || null;
        this.SupplierRegisterationYear = obj && obj.SupplierRegisterationYear || null;
        this.SupplierNumberOfEmployees = obj && obj.SupplierNumberOfEmployees || null;
        this.SupplierContactPersonLandline = obj && obj.SupplierContactPersonLandline || null;
        this.SupplierContactPersonTelephoneExtension = obj && obj.SupplierContactPersonTelephoneExtension || null;
        this.SupplierContactPersonMobile = obj && obj.SupplierContactPersonMobile || null;
        this.SupplierContactPersonFax = obj && obj.SupplierContactPersonFax || null;
        this.SupplierContactPersonEmail = obj && obj.SupplierContactPersonEmail || null;
        this.SupplierContactPersonDesignation = obj && obj.SupplierContactPersonDesignation || null;
        this.SupplierContactPerson2 = obj && obj.SupplierContactPerson2 || null;
        this.SupplierContactPerson2Landline = obj && obj.SupplierContactPerson2Landline || null;
        this.SupplierContactPerson2TelephoneExtension = obj && obj.SupplierContactPerson2TelephoneExtension || null;
        this.SupplierContactPerson2Mobile = obj && obj.SupplierContactPerson2Mobile || null;
        this.SupplierContactPerson2Fax = obj && obj.SupplierContactPerson2Fax || null;
        this.SupplierContactPerson2Email = obj && obj.SupplierContactPerson2Email || null;
        this.SupplierContactPerson2Designation = obj && obj.SupplierContactPerson2Designation || null;
        this.SupplierAddress1 = obj && obj.SupplierAddress1 || null;
        this.SupplierAddress2 = obj && obj.SupplierAddress2 || null;
        this.SupplierContactNo = obj && obj.SupplierContactNo || null;
        this.SupplierProvince = obj && obj.SupplierProvince || null;
        this.SupplierCity = obj && obj.SupplierCity || null;
        this.SupplierCountry = obj && obj.SupplierCountry || null;
        this.SupplierCityId = obj && obj.SupplierCityId || null;
        this.SupplierPostalAddressId = obj && obj.SupplierPostalAddressId || null;
        this.SupplierTaxNo = obj && obj.SupplierTaxNo || null;
        this.SupplierGSTNo = obj && obj.SupplierGSTNo || null;
        this.SupplierCNICProprietor = obj && obj.SupplierCNICProprietor || null;
        this.SupplierDrugRegAuthority = obj && obj.SupplierDrugRegAuthority || null;
        this.SupplierDrugRegNo = obj && obj.SupplierDrugRegNo || null;
        this.SupplierDrugRegDate = obj && obj.SupplierDrugRegDate && new Date(obj.SupplierDrugRegDate) || null;
        this.SupplierDrugRegExpiryDate = obj && obj.SupplierDrugRegExpiryDate && new Date(obj.SupplierDrugRegExpiryDate) || null;
        this.SupplierOtherRegAuthority = obj && obj.SupplierOtherRegAuthority || null;
        this.SupplierOtherRegNo = obj && obj.SupplierOtherRegNo || null;
        this.SupplierOtherRegDate = obj && obj.SupplierOtherRegDate && new Date(obj.SupplierOtherRegDate) || null;
        this.SupplierOtherRegExpiryDate = obj && obj.SupplierOtherRegExpiryDate && new Date(obj.SupplierOtherRegExpiryDate) || null;
        this.SupplierTurnOver = obj && obj.SupplierTurnOver || null;
        this.SupplierTurnOverYear = obj && obj.SupplierTurnOverYear || null;
        this.SupplierContactPerson = obj && obj.SupplierContactPerson || null;
        this.SupplierOpeningBalance = obj && obj.SupplierOpeningBalance || null;
        this.SupplierAddBy = obj && obj.SupplierAddBy || null;
        this.SupplierAddTime = obj && obj.SupplierAddTime && new Date(obj.SupplierAddTime) || null;
        this.SupplierEditBy = obj && obj.SupplierEditBy || null;
        this.SupplierEditTime = obj && obj.SupplierEditTime && new Date(obj.SupplierEditTime) || null;
        
        // this.SupplierExperiences = obj && obj.SupplierExperiences && SupplierExperience.bodyToObjectArray(obj.SupplierExperiences) || [];
        // this.SupplierAuthorizedDistributors = obj && obj.SupplierAuthorizedDistributors && SupplierAuthorizedDistributor.bodyToObjectArray(obj.SupplierAuthorizedDistributors) || [];

        this.label = this.SupplierName;
        this.value = this.SupplierId;
    }

    getKeyFieldName():string{
        return "SupplierId";
    }

    public static bodyToObjectArray(body)
    {
        var suppliers:Supplier[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var Supplier = new Supplier(body[i]);
            suppliers.push(Supplier);
        }
        return suppliers;
    }

    public static bodyToObject(body)
    {
        return new Supplier(body);
    }


    public getLabel():string{
        return this.SupplierCode + " - " + this.SupplierName;
    }

    getFieldsForLabel():string[]{
        return ["SupplierId", "SupplierCode","SupplierName"];
    }

    isFieldCentrallyManaged(field):Boolean{
        return ["SupplierId", "SupplierCode","SupplierName", "SupplierSupplierTypeId"].includes(field);
    }


}