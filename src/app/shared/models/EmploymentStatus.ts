import {BaseModel} from './BaseModel';

export class EmploymentStatus extends BaseModel{
    public EmploymentStatusId: number;
    public EmploymentStatusName:string;
    public EmploymentStatusAddBy : number;
    public EmploymentStatusAddTime : Date;
    public EmploymentStatusEditBy : number;
    public EmploymentStatusEditTime : Date;

    constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    public initialize(obj?: any){
        this.EmploymentStatusId = obj && obj.EmploymentStatusId || null;
        this.EmploymentStatusName = obj && obj.EmploymentStatusName || null;
        this.EmploymentStatusAddBy = obj && obj.EmploymentStatusAddBy || null;
        this.EmploymentStatusAddTime = obj && obj.EmploymentStatusAddTime || null;
        this.EmploymentStatusEditBy = obj && obj.EmploymentStatusEditBy || null;
        this.EmploymentStatusEditTime = obj && obj.EmploymentStatusEditTime || null;        
    }
    
    getKeyFieldName():string{
        return "EmploymentStatusId";
    }

    public static bodyToObjectArray(body)
    {
        var employmentStatuses:EmploymentStatus[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var employmentStatus = EmploymentStatus.bodyToObject(body[i]);
            employmentStatuses.push(employmentStatus);
        }
        return employmentStatuses;
    }

    public static bodyToObject(res){
        return new EmploymentStatus(res);
    }    


    getFieldsForLabel():string[]{
        return ["EmploymentStatusId", "EmploymentStatusName"];
    }

    isFieldCentrallyManaged(field):Boolean{
        return ["EmploymentStatusId", "EmploymentStatusName"].includes(field);
    }


}