import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContentUs } from './content-us';

describe('ContentUs', () => {
  let component: ContentUs;
  let fixture: ComponentFixture<ContentUs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContentUs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContentUs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
