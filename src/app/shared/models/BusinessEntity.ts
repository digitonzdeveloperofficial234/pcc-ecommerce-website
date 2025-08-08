import {BaseModel} from './BaseModel';

export class BusinessEntity extends BaseModel{
    public BusinessEntityId: number;
    public BusinessEntityTypeId:number;
    public BusinessEntityName:string;
    public BusinessEntityTitle : string;
    public BusinessEntityDescription: string;
    public BusinessEntityAddress: string;
    public BusinessEntityBankAccountId: number;
    public BusinessEntityITaxNo: string;
    public BusinessEntityVATNo: string;
    public BusinessEntityAddBy: number;
    public BusinessEntityAddTime : Date;
    public BusinessEntityEditBy : number;
    public BusinessEntityEditTime : Date;

    constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
        this.BusinessEntityId = obj && obj.BusinessEntityId || null;
        this.BusinessEntityTypeId = obj && obj.BusinessEntityTypeId || null;
        this.BusinessEntityName = obj && obj.BusinessEntityName || null;
        this.BusinessEntityTitle = obj && obj.BusinessEntityTitle || null;
        this.BusinessEntityDescription = obj && obj.BusinessEntityDescription || null;
        this.BusinessEntityAddress = obj && obj.BusinessEntityAddress || null;
        this.BusinessEntityBankAccountId = obj && obj.BusinessEntityBankAccountId || null;
        this.BusinessEntityITaxNo = obj && obj.BusinessEntityITaxNo || null;
        this.BusinessEntityVATNo = obj && obj.BusinessEntityVATNo || null;
        this.BusinessEntityAddBy = obj && obj.BusinessEntityAddBy || null;
        this.BusinessEntityAddTime = obj && obj.BusinessEntityAddTime || null;
        this.BusinessEntityEditBy = obj && obj.BusinessEntityEditBy || null;
        this.BusinessEntityEditTime = obj && obj.BusinessEntityEditTime || null;
    }

    getKeyFieldName():string{
        return "BusinessEntityId";
    }

    public static bodyToObjectArray(body)
    {
        var businessEntities:BusinessEntity[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var businessEntity = BusinessEntity.bodyToObject(body[i]);
            businessEntities.push(businessEntity);
        }
        return businessEntities;
    }

    public static bodyToObject(res)
    {
        return new BusinessEntity(res);
    }    
}