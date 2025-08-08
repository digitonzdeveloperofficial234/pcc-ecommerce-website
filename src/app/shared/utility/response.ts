//import { PermissionInfo } from '../models';

export class PaginationData{

    totalRecords:number;
    recordFetched:number;
    recordLimit:number;
    recordOffset:number;
    totalPages:number;
    currentPageNumber:number;
    startRecordNumber:number;
    endRecordNumber:number;
    startRecordId:number;
    endRecordId:number;

    constructor(obj?: any){
        this.totalRecords = obj && obj.totalRecords || null;
        this.recordFetched = obj && obj.recordFetched || null;
        this.recordLimit = obj && obj.recordLimit || null;
        this.recordOffset = obj && obj.recordOffset || null;
        if(obj && obj.totalPages){
            this.totalPages = obj.totalPages;
        }else{
            if(this.totalRecords && this.recordLimit){
                this.totalPages = Math.ceil(this.totalRecords/this.recordLimit);
            }
        }

        this.currentPageNumber = obj && obj.currentPageNumber || null;
        this.startRecordNumber = obj && obj.startRecordNumber || null;
        this.endRecordNumber = obj && obj.endRecordNumber || null;
        this.startRecordId = obj && obj.startRecordId || null;
        this.endRecordId = obj && obj.endRecordId || null;
    }
}

export class Status{
    public code: number;
    public message:string;
    public detailError: string;
    public resultCount: number;
    public metadata: any;
    public otherdata: any;
    public paginationData: PaginationData;
    //public permissionInfo: PermissionInfo[];
    constructor(obj?: any){
        this.code = obj && obj.code || null;
        this.message = obj && obj.message || null;
        this.detailError = obj && obj.detailError || null;
        this.resultCount = obj && obj.resultCount || null;
        //this.permissionInfo = obj && obj.PermissionInfo;
        this.paginationData = obj && obj.paginationData || null;
        this.metadata = obj && obj.metadata || null;
        this.otherdata = obj && obj.otherdata || null;
    }
}

export class Response{
    public status: Status;
    public result:any[];
    constructor(obj?: any){
        this.status = obj && obj.status || null;
        this.result = obj && obj.result || null;
    }
}