import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CipaFormComponent } from './cipa-form.component';

describe('CipaFormComponent', () => {
  let component: CipaFormComponent;
  let fixture: ComponentFixture<CipaFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CipaFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CipaFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
