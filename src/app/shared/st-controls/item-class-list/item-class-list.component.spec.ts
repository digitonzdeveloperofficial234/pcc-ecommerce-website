import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemClassListComponent } from './item-class-list.component';

describe('ItemClassListComponent', () => {
  let component: ItemClassListComponent;
  let fixture: ComponentFixture<ItemClassListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ItemClassListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ItemClassListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
