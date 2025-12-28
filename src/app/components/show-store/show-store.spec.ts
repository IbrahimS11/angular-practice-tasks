import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowStore } from './show-store';

describe('ShowStore', () => {
  let component: ShowStore;
  let fixture: ComponentFixture<ShowStore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowStore]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowStore);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
