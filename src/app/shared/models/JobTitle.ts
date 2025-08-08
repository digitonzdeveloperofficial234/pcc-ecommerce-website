import {BaseModel} from './BaseModel';



export class JobTitle extends BaseModel{
    public JobTitleId: number;
    public JobTitleName:string;
    public JobTitleAddBy : number;
    public JobTitleAddTime : Date;
    public JobTitleEditBy : number;
    public JobTitleEditTime : Date;

    constructor(obj?: any){
        super(obj);
        this.initialize(obj);


    }

    public initialize(obj?: any){
        this.JobTitleId = obj && obj.JobTitleId || null;
        this.JobTitleName = obj && obj.JobTitleName || null;
        this.JobTitleAddBy = obj && obj.JobTitleAddBy || null;
        this.JobTitleAddTime = obj && obj.JobTitleAddTime || null;
        this.JobTitleEditBy = obj && obj.JobTitleEditBy || null;
        this.JobTitleEditTime = obj && obj.JobTitleEditTime || null;        
    }
    
    getKeyFieldName():string{
        return "JobTitleId";
    }

    public static bodyToObjectArray(body)
    {
        var jobTitleList:JobTitle[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var jobTitle = JobTitle.bodyToObject(body[i]);
            jobTitleList.push(jobTitle);
        }
        return jobTitleList;
    }

    public static bodyToObject(res){
        return new JobTitle(res);
    }

    getFieldsForLabel():string[]{
        return ["JobTitleId", "JobTitleName"];
    }

    isFieldCentrallyManaged(field):Boolean{
        return ["JobTitleId", "JobTitleName"].includes(field);
    }




}