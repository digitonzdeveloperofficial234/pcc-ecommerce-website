import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
} from "@angular/core";
import {
  SystemUser,
  JobCandidate,
  JobTitle,
  JobCandidateExperience,
} from "src/app/shared/models";
import { Router } from "@angular/router";
import {
  CustomerService,
  JobTitleService,
  JobCandidateService,
} from "src/app/services";
import { CommonData } from "src/app/services/CommonData.service";
import { BasePageComponent } from "src/app/shared/base.page.component";

import { environment } from "src/environments/environment";
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SelectItem } from 'primeng/api';

@Component({
  selector: "career",
  templateUrl: "./career.component.html",
  styleUrls: ["./career.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class CareerComponent extends BasePageComponent implements OnInit {
  name: string = "";
  options: SelectItem[] = [
    { label: "Cashier", value: 1 },
    { label: "Customer Care", value: 2 },
  ];
  genderList: SelectItem[] = [
    { label: "Male", value: "M" },
    { label: "Female", value: "F" },
  ];
  career: JobCandidate;

  uploadedFiles: any[] = [];
  serverPath = environment.serverAPIURL;
  token = "";
  fileToUpload: File = null;

  constructor(
    protected jobTitleService: JobTitleService,
    protected jobCandidateService: JobCandidateService,
    protected httpClient: HttpClient
  ) {
    super();
  }
  ngOnInit() {
    this.loadLists();
    this.createJobCandidateForm();
    this.token = CommonData.getCurrentToken();
  }

  jobTitleList: JobTitle[];
  async loadLists() {
    this.jobTitleList = await this.jobTitleService.getSelectItems();
  }

  filterItems: any;

  isApplyNow: boolean;
  applyNow() {
    this.isApplyNow = true;
  }
  cancelApplyNow() {
    this.isApplyNow = false;
  }

  createJobCandidateForm() {
    this.career = new JobCandidate();
    //this.career.JobCandidateDOB = new Date();
    
    this.creteJobExperiences();
  }

  creteJobExperiences() {
    for (let i = 0; i < 3; i++) {
      this.createJobCandidateExperience();
    }
  }

  createJobCandidateExperience() {
    this.career.JobCandidateExperiences.push(new JobCandidateExperience());
  }

  incrementItemCount(index) {
    if (index >= 5 || index >= this.career.JobCandidateExperiences.length - 1) {
      this.createJobCandidateExperience();
    }
  }

  durationTypeList: SelectItem[] = [{ label: "Year", value: "Year" },{ label: "Month", value: "Month" }];

  async addCareer() {
    console.log(this.career);
    console.log(this.career.JobCandidateDOBString);

    let dayArray = this.career.JobCandidateDOBString.split("/").map(x=>Number(x));
    if(dayArray.length < 3){
      this.messageService.add({
        key: "apply",
        severity: "error",
        summary: "Error",
        detail: "Invalid Date",
      });
      return;
    }

    this.career.JobCandidateDOB = new Date(dayArray[2],dayArray[1]-1,dayArray[0]);
    if(!(this.career.JobCandidateDOB instanceof Date)){
      this.messageService.add({
        key: "apply",
        severity: "error",
        summary: "Error",
        detail: "Invalid Date",
      });
      return;
    }

    let response = await this.jobCandidateService.apply(this.career);
    if (response) {
       if (this.jobCandidateService.postFile(response, this.fileData)) {
         this.messageService.add({
            key: "apply",
            severity: "success",
            summary: "Success",
            detail: "Application is submitted!.",
          });
          this.createJobCandidateForm();    
       }
    } else {
      this.messageService.add({
        key: "apply",
        severity: "error",
        summary: "Error",
        detail: "Application is not submieted!.",
      });
      return;
    }
  }

  handleFileInput(files: FileList) {
    this.fileToUpload = files.item(0);
  }

  async postFile(response?: JobCandidate){
     let header = new HttpHeaders();
   //   header.set('Content-Type', 'multipart/form-data');
   //  const endpoint = `${this.serverPath}/api/JobCandidate/uploadImage?Id=${response.JobCandidateId}&token=${this.token}`;
   //  const url = `${this.serverPath}/api/JobCandidate/uploadImage?Id=18&token=${this.token}`;
   const url = `${this.serverPath}/api/JobCandidate/apply`
   /*console.log(url);
    console.log(this.fileToUpload);
   const formData: FormData = new FormData();
    formData.append("file", this.fileToUpload, this.fileToUpload.name);*/
    return  this.httpClient
      .post(url, {}, {})
      .map((res) => {
         console.log(res);
        return true;
      })
      // .catch((e) => this.handleError(e));
  }
   handleError(e: any) {
      throw new Error("Method not implemented.");
   }


   fileData: File = null;
   previewUrl:any = null;
   fileUploadProgress: string = null;
   uploadedFilePath: string = null;

   fileProgress(fileInput: any) {
      this.fileData = <File>fileInput.target.files[0];
      // this.preview();
      console.log(this.fileData);
  }
}
