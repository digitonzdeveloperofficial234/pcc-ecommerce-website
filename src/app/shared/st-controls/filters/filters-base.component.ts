import { Input, Directive } from '@angular/core';
import { BasePageComponent } from '../../base.page.component';

@Directive()
export abstract class FilterBaseComponent extends BasePageComponent{
  @Input() filterLabel: string;
  filterValueChanged: EventListener;
  constructor() {
    super();
  }
}
