import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CipaMenuComponent } from './cipa-menu.component';

describe('CipaMenuComponent', () => {
  let component: CipaMenuComponent;
  let fixture: ComponentFixture<CipaMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CipaMenuComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CipaMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
