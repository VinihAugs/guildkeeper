import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestNew } from './quest-new';

describe('QuestNew', () => {
  let component: QuestNew;
  let fixture: ComponentFixture<QuestNew>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestNew]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuestNew);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
