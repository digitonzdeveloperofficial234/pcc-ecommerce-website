import {BaseModel} from './BaseModel';
import { environment } from 'src/environments/environment';
import { CommonData } from 'src/app/services/CommonData.service';

export class JobCandidateImage extends BaseModel{

   public JobCandidateImageId:number;
   public JobCandidateImageJobCandidateId:number;
   public JobCandidateImageViewId:number;
   public JobCandidateImageSafeFileName:string;
   public JobCandidateImageDiskPath:string;
   public JobCandidateImageRelativeURL:string;
   public JobCandidateImageSize:number;
   public JobCandidateImageType:string;
   public JobCandidateImageAddBy:number;
   public JobCandidateImageAddTime:Date;

   public JobCandidateImageURL:string;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.JobCandidateImageId = obj && obj.JobCandidateImageId || null;
       this.JobCandidateImageJobCandidateId = obj && obj.JobCandidateImageJobCandidateId || null;
       this.JobCandidateImageViewId = obj && obj.JobCandidateImageViewId || null;
       this.JobCandidateImageSafeFileName = obj && obj.JobCandidateImageSafeFileName || null;
       this.JobCandidateImageDiskPath = obj && obj.JobCandidateImageDiskPath || null;
       this.JobCandidateImageRelativeURL = obj && obj.JobCandidateImageRelativeURL || null;
       this.JobCandidateImageSize = obj && obj.JobCandidateImageSize || null;
       this.JobCandidateImageType = obj && obj.JobCandidateImageType || null;
       this.JobCandidateImageAddBy = obj && obj.JobCandidateImageAddBy || null;
       this.JobCandidateImageAddTime = obj && obj.JobCandidateImageAddTime && new Date(obj.JobCandidateImageAddTime) || null;

       this.JobCandidateImageAddTime = obj && obj.JobCandidateImageAddTime && new Date(obj.JobCandidateImageAddTime) || null;
       
       this.JobCandidateImageURL = environment.serverAPIURL + this.JobCandidateImageRelativeURL + this.JobCandidateImageSafeFileName+"?token=" + CommonData.getCurrentToken();
       console.log(this.JobCandidateImageURL);
}

    getKeyFieldName():string{
        return "JobCandidateImageId";
    }


    public static bodyToObjectArray(body){
        var list:JobCandidateImage[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var jobCandidateimage = JobCandidateImage.bodyToObject(body[i]);
            list.push(jobCandidateimage);
        }
        return list;
    }

    public static bodyToObject(res){
        return new JobCandidateImage(res);
    }
    
    
}

