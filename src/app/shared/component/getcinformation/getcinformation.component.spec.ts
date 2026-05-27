import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetcinformationComponent } from './getcinformation.component';

describe('GetcinformationComponent', () => {
  let component: GetcinformationComponent;
  let fixture: ComponentFixture<GetcinformationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GetcinformationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetcinformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
