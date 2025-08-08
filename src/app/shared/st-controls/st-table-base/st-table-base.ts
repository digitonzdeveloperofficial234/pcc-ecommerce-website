import { Component, OnInit, Input, Output, EventEmitter, ViewChild, ElementRef, AfterViewInit, Directive } from '@angular/core';
import { environment } from '../../../../environments/environment';
// import { AppInjector } from '../../app.module';
@Directive()
export abstract class StTableBaseComponent {
    @Input() data: any;
    @Input() cols: any;
    @Input() isShowFooter?: boolean = false;
    @Input() isReorderable?: boolean = false;
    @Input() isResizable?: boolean = false;
    @Input() isResponsive?: boolean = false;
    @Input() id?: any = 0;
    numberFormat = environment.numberFormat;
    dateFormat = environment.dateFormat;
    dateTimeFormat = environment.dateTimeFormat;
    constructor() {

    }

}