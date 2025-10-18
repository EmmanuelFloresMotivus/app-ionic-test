import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { InputPasswordComponent } from './input-password.component';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { ComponentRef } from '@angular/core';

describe('InputPasswordComponent', () => {
  let component: InputPasswordComponent;
  let fixture: ComponentFixture<InputPasswordComponent>;
  let componentRef: ComponentRef<InputPasswordComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [InputPasswordComponent, IonicModule.forRoot(),FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(InputPasswordComponent);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render default label', () => {
    const labelElement = fixture.debugElement.query(By.css('.input-label'));
    expect(labelElement.nativeElement.textContent.trim()).toBe('Contraseña');
  });

  it('should maintain isPasswordVisible state correctly', () => {
    expect(component.isPasswordVisible()).toBe(false);

    component.toggleVisibility();
    expect(component.isPasswordVisible()).toBe(true);

    component.toggleVisibility();
    expect(component.isPasswordVisible()).toBe(false);
  });

});
