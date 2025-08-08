import {BaseModel} from './BaseModel';
import { JobCandidateImage } from './JobCandidateImage';
import { JobCandidateExperience } from './JobCandidateExperience';
import { JobTitle, Nationality, EmploymentStatus, BusinessEntity } from '.';
import { Location } from './Location';
import { JobCandidateContact } from './JobCandidateContact';

export class JobCandidate extends BaseModel{
    public JobCandidateDOBString:string;
    
    public JobCandidateId: number;
    public JobCandidatePrefix:string;
    public JobCandidateOfficeId: number;    
    public JobCandidateBiometricUserCode: string;
    
    public JobCandidateName:string;
    public JobCandidateFirstName:string;
    public JobCandidateMiddleName:string;
    public JobCandidateLastName:string;
    public JobCandidateBusinessEntityId:number;
    public Name:string;
    public NameWithPrefix:string;
    public JobCandidateDOB:Date;
    public JobCandidateDateOfJoining:Date;
    public JobCandidatePassportNo:string;
    public JobCandidatePlaceOfBirth:string;    
    public JobCandidateNationalityId:number;
    public JobCandidateNationalIdNo:string;
    public JobCandidateNationalIdExpiryDate:Date;
    public JobCandidateGender:string;
    public JobCandidateMaritalStatus:string;
    public JobCandidateCurrentLocationId:number;
    
    public JobCandidateCurrentJobTitleId:number;
    public JobCandidateCurrentCategoryId:number;
    
    public JobCandidateEmploymentStatusId:number;   
    
 

    public JobCandidateWOSODOType:string;
    public JobCandidateWOSODOName:string;
    public JobCandidateProbationEndDate:Date;
    public JobCandidateBloodGroup:string;
    
    public JobCandidateSalaryMOPId:number;    
    public JobCandidateSalaryAccountNo:string;
    public JobCandidateSalaryBankId:number;
    public JobCandidateSalaryBankBranchId:number;
    public JobCandidateReligionId:number;
    
    public JobCandidateIsActive:boolean;
    public JobCandidateIsActiveDate:Date;
    
    public JobCandidateCommisionIsPercentage:boolean;    
    public JobCandidateCommision:number;    
    public JobCandidateImageId:number;
    public JobCandidateContractEndDate:Date;    
    public JobCandidateIsPost : boolean;
    public JobCandidatePostTime:Date;
    public JobCandidatePostBy:number;

    public JobCandidateEducation: string;

    public JobCandidateAddTime:Date;
    public JobCandidateAddBy:number;
    public JobCandidateEditTime:Date;
    public JobCandidateEditBy:number;

    
    
    public JobCandidateContact: JobCandidateContact;
    public JobCandidateExperiences:JobCandidateExperience[];
    public CurrentJobTitle:JobTitle;
    public CurrentLocation:Location;
    public Nationality:Nationality;
    public EmploymentStatus:EmploymentStatus;
    public BusinessEntity:BusinessEntity;

    public JobCandidateImage: JobCandidateImage;
    public JobCandidateImages: JobCandidateImage[];

    public DisplayText: string;
    

    constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
        this.JobCandidateId = obj && obj.JobCandidateId || null;
        this.JobCandidateOfficeId = obj && obj.JobCandidateOfficeId || null;
        this.JobCandidateBiometricUserCode = obj && obj.JobCandidateBiometricUserCode || null;
        
        this.JobCandidatePrefix = obj && obj.JobCandidatePrefix || null;
        this.JobCandidateFirstName = obj && obj.JobCandidateFirstName || null;
        this.JobCandidateMiddleName = obj && obj.JobCandidateMiddleName || null;
        this.JobCandidateLastName = obj && obj.JobCandidateLastName || null;
        this.JobCandidateName = obj && obj.JobCandidateName || null;
        this.JobCandidateBusinessEntityId = obj && obj.JobCandidateBusinessEntityId || null;
        this.JobCandidateDOB = obj && obj.JobCandidateDOB && new Date(obj.JobCandidateDOB) || null;
        this.JobCandidateDateOfJoining = obj && obj.JobCandidateDateOfJoining && new Date(obj.JobCandidateDateOfJoining) || null;
        this.JobCandidatePassportNo = obj && obj.JobCandidatePassportNo || null;
        this.JobCandidatePlaceOfBirth = obj && obj.JobCandidatePlaceOfBirth || null;
        this.JobCandidateNationalityId = obj && obj.JobCandidateNationalityId || null;
        this.JobCandidateNationalIdNo = obj && obj.JobCandidateNationalIdNo || null;
        this.JobCandidateNationalIdExpiryDate = obj && obj.JobCandidateNationalIdExpiryDate && new Date(obj.JobCandidateNationalIdExpiryDate) || null;
        this.JobCandidateGender = obj && obj.JobCandidateGender || null;
        this.JobCandidateMaritalStatus = obj && obj.JobCandidateMaritalStatus || null;
        this.JobCandidateCurrentJobTitleId = obj && obj.JobCandidateCurrentJobTitleId || null;
        this.JobCandidateCurrentCategoryId = obj && obj.JobCandidateCurrentCategoryId || null;
        this.JobCandidateEmploymentStatusId = obj && obj.JobCandidateEmploymentStatusId || null;
        this.JobCandidateCurrentLocationId = obj && obj.JobCandidateCurrentLocationId || null;
        this.JobCandidateWOSODOType = obj && obj.JobCandidateWOSODOType || null;
        this.JobCandidateWOSODOName = obj && obj.JobCandidateWOSODOName || null;
        this.JobCandidateProbationEndDate = obj && obj.JobCandidateProbationEndDate && new Date(obj.JobCandidateProbationEndDate) || null;
        this.JobCandidateBloodGroup = obj && obj.JobCandidateBloodGroup || null;
        

        this.JobCandidateEducation = obj && obj.JobCandidateEducation || null;
        

        this.JobCandidateReligionId = obj && obj.JobCandidateReligionId || null;
        this.JobCandidateIsActive = obj && obj.JobCandidateIsActive == 1 || false;
        this.JobCandidateIsActiveDate = obj && obj.JobCandidateIsActiveDate && new Date(obj.JobCandidateIsActiveDate) || null;
        this.JobCandidateContractEndDate = obj && obj.JobCandidateContractEndDate && new Date(obj.JobCandidateContractEndDate) || null;
        this.JobCandidateCommisionIsPercentage = obj && obj.JobCandidateCommisionIsPercentage == 1 || false;
        this.JobCandidateCommision = obj && obj.JobCandidateCommision || null;
        this.JobCandidateImageId = obj && obj.JobCandidateImageId || null;

        this.JobCandidateIsPost = obj && obj.JobCandidateIsPost == 1 || false;
        this.JobCandidatePostBy = obj && obj.JobCandidatePostBy || null;
        this.JobCandidatePostTime = obj && obj.JobCandidatePostTime && new Date(obj.JobCandidatePostTime) || null;

        this.JobCandidateAddTime = obj && obj.JobCandidateAddTime && new Date(obj.JobCandidateAddTime) || null;
        this.JobCandidateAddBy = obj && obj.JobCandidateAddBy || null;
        this.JobCandidateEditTime = obj && obj.JobCandidateEditTime && new Date(obj.JobCandidateEditTime) || null;
        this.JobCandidateEditBy = obj && obj.JobCandidateEditBy || null;
        



        this.Name = "";
        this.DisplayText = "";
        
        if(obj && obj.JobCandidateFirstName){
            this.Name = obj.JobCandidateFirstName;
        }
        if(obj && obj.JobCandidateMiddleName){
            this.Name = this.Name + " " + obj.JobCandidateMiddleName;
        }
        if(obj && obj.JobCandidateLastName){
            this.Name = this.Name + " " + obj.JobCandidateLastName;
        }

        this.NameWithPrefix = "";
        if(obj && obj.JobCandidatePrefix){
            this.NameWithPrefix = obj.JobCandidatePrefix + " ";
        }
        this.NameWithPrefix = this.NameWithPrefix + this.Name;

        if(!this.NameWithPrefix){
            
        }
        

        this.JobCandidateContact = obj && obj.JobCandidateContact && JobCandidateContact.bodyToObject(obj.JobCandidateContact) || new JobCandidateContact();
        this.CurrentJobTitle = obj && obj.CurrentJobTitle && JobTitle.bodyToObject(obj.CurrentJobTitle) || null;
        this.CurrentLocation = obj && obj.CurrentLocation && Location.bodyToObject(obj.CurrentLocation) || null;
        this.Nationality = obj && obj.Nationality && Nationality.bodyToObject(obj.Nationality) || null;
        this.BusinessEntity = obj && obj.BusinessEntity && BusinessEntity.bodyToObject(obj.BusinessEntity) || null;
        
        this.JobCandidateImage = obj && obj.JobCandidateImages && obj.JobCandidateImages.length && JobCandidateImage.bodyToObject(obj.JobCandidateImages[0]) || null;
        this.JobCandidateImages = obj && obj.JobCandidateImages && JobCandidateImage.bodyToObjectArray(obj.JobCandidateImages) || [];
        this.JobCandidateExperiences = obj && obj.JobCandidateExperiences && JobCandidateExperience.bodyToObjectArray(obj.JobCandidateExperiences) || [];
        

        
    }

    getKeyFieldName():string{
        return "JobCandidateId";
    }

    public static bodyToObjectArray(body)
    {
        var JobCandidateList:JobCandidate[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var jobCandidate = JobCandidate.bodyToObject(body[i]);
            JobCandidateList.push(jobCandidate);
        }
        return JobCandidateList;
    }

    public static bodyToObject(res){
        return new JobCandidate(res);
    }

    
    getFieldsForLabel():string[]{
        return ["JobCandidateId", "JobCandidateOfficeId", "JobCandidateName"];
    }

    isFieldCentrallyManaged(field):Boolean{
        return ["JobCandidateId", 
        "JobCandidateOfficeId", 
        "JobCandidateName",
        "JobCandidateBiometricUserCode",
        "JobCandidateDOB",
        "JobCandidatePassportNo",
        "JobCandidateGender",
        "JobCandidateNationalIdNo"
        ].includes(field);
    }
}