import { Component, Input, OnInit, OnChanges, SimpleChanges, SimpleChange, Output } from '@angular/core';
import { LazyLoadEvent } from 'primeng/api';
import { EventEmitter } from '@angular/core';
import { PaginationData } from '../../utility/response';
import { BasePageComponent } from '../../base.page.component';

@Component({
  selector: 'paginator',
  templateUrl: './paginator.component.html',
  styleUrls: ['./paginator.component.scss']
})

export class PaginatorComponent extends BasePageComponent implements OnInit {
  
  @Input() paginationData: PaginationData;
  _paginationData: PaginationData;

  @Input() lazyLoadEvent: LazyLoadEvent;
  _lazyLoadEvent: LazyLoadEvent;

  totalPages: number;
  currentPage: number;

  @Output() onPageChanged = new EventEmitter();

  constructor() { 
    super();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes && changes.paginationData) {
      const paginationData: SimpleChange = changes.paginationData;
      this._paginationData = paginationData.currentValue;
    }
    
    if (changes && changes.lazyLoadEvent) {
      const lazyLoadEvent: SimpleChange = changes.lazyLoadEvent;
      this._lazyLoadEvent = lazyLoadEvent.currentValue;
    }

    this.updatePage();
  }

  ngOnInit() { }
  
  updatePage() {
    this.totalPages = Math.ceil(this._paginationData.totalRecords / this._lazyLoadEvent.rows); 
    this.currentPage = (this._lazyLoadEvent.first / this._lazyLoadEvent.rows) + 1;
  }

  counter(i: number) {
    return new Array(i);
  }

  pageClicked(pageNo) {
    this.onPageChanged.emit(pageNo);
  }

  pageLastClicked() {
    if ( this.currentPage != this.totalPages ) {
      this.onPageChanged.emit(this.totalPages);

    }
  }

  pagePreviousClicked() {
    if ( this.currentPage > 1 ) {
      this.onPageChanged.emit(this.currentPage - 1);
    }
  }

  pageFirstClicked() {
    if ( this.currentPage != 1) {
      this.onPageChanged.emit(1);
    }
  }

  pageNextClicked() {
    if ( this.currentPage < this.totalPages ) {
      this.onPageChanged.emit(this.currentPage + 1);
    }
  }

}
