import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecruitDialog } from './recruit-dialog';

describe('RecruitDialog', () => {
  let component: RecruitDialog;
  let fixture: ComponentFixture<RecruitDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecruitDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecruitDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
