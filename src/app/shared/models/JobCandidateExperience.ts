import {BaseModel} from './BaseModel';

export class JobCandidateExperience extends BaseModel{
    public JobCandidateExperienceId: number;
    public JobCandidateExperienceJobCandidateId:number;
    public JobCandidateExperienceCompanyName:string;
    public JobCandidateExperienceJobTitle:string;
    public JobCandidateExperienceFrom:Date;
    public JobCandidateExperienceTo:Date;
    public JobCandidateExperienceComments:string
    public JobCandidateExperienceDurationPeriod: number;
    public JobCandidateExperienceDurationPeriodType: string;;
    public JobCandidateExperienceAddTime:Date;
    public JobCandidateExperienceAddBy:number;
    public JobCandidateExperienceEditTime:Date;
    public JobCandidateExperienceEditBy:number;

    constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
        this.JobCandidateExperienceId = obj && obj.JobCandidateExperienceId || null;
        this.JobCandidateExperienceJobCandidateId = obj && obj.JobCandidateExperienceJobCandidateId || null;
        this.JobCandidateExperienceCompanyName = obj && obj.JobCandidateExperienceCompanyName || null;
        this.JobCandidateExperienceJobTitle = obj && obj.JobCandidateExperienceJobTitle || null;
        this.JobCandidateExperienceFrom = obj && obj.JobCandidateExperienceFrom && new Date(obj.JobCandidateExperienceFrom) || new Date();
        this.JobCandidateExperienceTo = obj && obj.JobCandidateExperienceTo && new Date(obj.JobCandidateExperienceTo) || new Date();
        this.JobCandidateExperienceComments = obj && obj.JobCandidateExperienceComments || null;
        this.JobCandidateExperienceDurationPeriod = obj && obj.JobCandidateExperienceDurationPeriod || null;
        this.JobCandidateExperienceDurationPeriodType = obj && obj.JobCandidateExperienceDurationPeriodType || "Year"; 
        this.JobCandidateExperienceAddTime = obj && obj.JobCandidateExperienceAddTime || null;
        this.JobCandidateExperienceAddBy = obj && obj.JobCandidateExperienceAddBy || null;
        this.JobCandidateExperienceEditTime = obj && obj.JobCandidateExperienceEditTime || null;
        this.JobCandidateExperienceEditBy = obj && obj.JobCandidateExperienceEditBy || null;
    }

    getKeyFieldName():string{
        return "JobCandidateExperienceId";
    }

    public static bodyToObjectArray(body)
    {
        var jobCandidateExperiences:JobCandidateExperience[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var jobCandidateExperience = new JobCandidateExperience(body[i]);
            jobCandidateExperiences.push(jobCandidateExperience);
        }
        return jobCandidateExperiences;
    }
}