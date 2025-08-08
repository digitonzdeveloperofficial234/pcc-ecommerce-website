import {BaseModel} from './BaseModel';

export class JobCandidateContact extends BaseModel{
    public JobCandidateContactId: number;
    public JobCandidateContactName:string;
    public JobCandidateContactJobCandidateId:number;
    public JobCandidateContactAddress1:string;
    public JobCandidateContactAddress2:string;
    public JobCandidateContactCityId:number;
    public JobCandidateContactMobileNo:string;

    public JobCandidateContactBankName:string;
    public JobCandidateContactBankIBAN:string;
    public JobCandidateContactPOBox:string;
    public JobCandidateContactZIPCode:string;
    public JobCandidateContactBranchCode:string;
    public JobCandidateContactBranchName:string;
    public JobCandidateContactSwiftCode:string;
    public JobCandidateContactRoutingNumber:string;

    public JobCandidateContactHomePhoneNo:string;
    public JobCandidateContactWorkEmail:string;
    public JobCandidateContactPersonalEmail:string;
    public JobCandidateContactAddTime:Date;
    public JobCandidateContactAddBy:number;
    public JobCandidateContactEditTime:Date;
    public JobCandidateContactEditBy:number;

    public JobCandidatePermanentContactAddress1:string;
    public JobCandidatePermanentContactAddress2:string;
    public JobCandidatePermanentContactCityId:number;
    
    constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
        this.JobCandidateContactId = obj && obj.JobCandidateContactId || null;
        this.JobCandidateContactName = obj && obj.JobCandidateContactName || null;
        this.JobCandidateContactJobCandidateId = obj && obj.JobCandidateContactJobCandidateId || null;
        this.JobCandidateContactAddress1 = obj && obj.JobCandidateContactAddress1 || null;
        this.JobCandidateContactAddress2 = obj && obj.JobCandidateContactAddress2 || null;
        this.JobCandidateContactCityId = obj && obj.JobCandidateContactCityId || null;
        this.JobCandidateContactMobileNo = obj && obj.JobCandidateContactMobileNo || null;

        this.JobCandidateContactBankName = obj && obj.JobCandidateContactBankName || null;
        this.JobCandidateContactBankIBAN = obj && obj.JobCandidateContactBankIBAN || null;
        this.JobCandidateContactPOBox = obj && obj.JobCandidateContactPOBox || null;
        this.JobCandidateContactZIPCode = obj && obj.JobCandidateContactZIPCode || null;
        this.JobCandidateContactBranchCode = obj && obj.JobCandidateContactBranchCode || null;
        this.JobCandidateContactBranchName = obj && obj.JobCandidateContactBranchName || null;
        this.JobCandidateContactSwiftCode = obj && obj.JobCandidateContactSwiftCode || null;
        this.JobCandidateContactRoutingNumber = obj && obj.JobCandidateContactRoutingNumber || null;
            
        this.JobCandidateContactHomePhoneNo = obj && obj.JobCandidateContactHomePhoneNo || null;
        this.JobCandidateContactWorkEmail = obj && obj.JobCandidateContactWorkEmail || null;
        this.JobCandidateContactPersonalEmail = obj && obj.JobCandidateContactPersonalEmail || null;
        this.JobCandidateContactAddTime = obj && obj.JobCandidateContactAddTime || null;
        this.JobCandidateContactAddBy = obj && obj.JobCandidateContactAddBy || null;
        this.JobCandidateContactEditTime = obj && obj.JobCandidateContactEditTime || null;
        this.JobCandidateContactEditBy = obj && obj.JobCandidateContactEditBy || null;
        this.JobCandidatePermanentContactAddress1 = obj && obj.JobCandidatePermanentContactAddress1 || null;
        this.JobCandidatePermanentContactAddress2 = obj && obj.JobCandidatePermanentContactAddress2 || null;
        this.JobCandidatePermanentContactCityId = obj && obj.JobCandidatePermanentContactCityId || null;
        
    }

    getKeyFieldName():string{
        return "JobCandidateContactId";
    }

    public static bodyToObjectArray(body)
    {
        var jobCandidateContacts:JobCandidateContact[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var jobCandidateContact = new JobCandidateContact(body[i]);
            jobCandidateContacts.push(jobCandidateContact);
        }
        return jobCandidateContacts;
    }

    public static bodyToObject(res){
        return new JobCandidateContact(res);
    }

    
 
}