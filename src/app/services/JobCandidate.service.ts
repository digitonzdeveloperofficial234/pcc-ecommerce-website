import { map } from "rxjs/operators";
import { BaseDataService } from "./base.service";
import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { Response } from "../shared/utility/response";
import { JobCandidate } from "../shared/models";

@Injectable({ providedIn: "root" })
export class JobCandidateService extends BaseDataService {
  constructor(http: HttpClient) {
    super(http, "JobCandidate", environment.serverAPIURL + "/api/JobCandidate");
  }

  async apply(data: any) {
    return await this.http
      .post(environment.serverAPIURL + "/api/JobCandidate/apply", data, {
        withCredentials: true,
      })
      .pipe(
        map((res) => {
          let response = new Response(res);
          if (response && response.result && response.result.length > 0) {
            return this.createInstance(response.result[0]);
          } else {
            return null;
          }
        })
      )
      .toPromise();
  }

  async postFile(response: JobCandidate, fileToUpload: any) {
    let headers = new HttpHeaders();
    headers.set('Content-Type', 'multipart/form-data')
    const formData: FormData = new FormData();
    formData.append("file", fileToUpload);
    return await this.http
      .post(
        environment.serverAPIURL + `/api/JobCandidate/uploadImage?Id=${response.JobCandidateId}`,
        formData,
      //  {headers: headers}
      )
      .pipe(
        map((res) => {
          let response = new Response(res);
          if (response && response.result && response.result.length > 0) {
            //  return this.createInstance(response.result[0]);
          } else {
            return null;
          }
        })
      )
      .toPromise();
  }
}
