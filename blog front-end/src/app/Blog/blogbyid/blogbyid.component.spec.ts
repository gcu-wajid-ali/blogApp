import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BlogbyidComponent } from './blogbyid.component';

describe('BlogbyidComponent', () => {
  let component: BlogbyidComponent;
  let fixture: ComponentFixture<BlogbyidComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BlogbyidComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BlogbyidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
