import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BlogbycatComponent } from './blogbycat.component';

describe('BlogbycatComponent', () => {
  let component: BlogbycatComponent;
  let fixture: ComponentFixture<BlogbycatComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BlogbycatComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BlogbycatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
