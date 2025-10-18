import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ParagraphComponent } from './paragraph.component';
import { ComponentRef } from '@angular/core';
import { By } from '@angular/platform-browser';

describe('ParagraphComponent', () => {
  let component: ParagraphComponent;
  let fixture: ComponentFixture<ParagraphComponent>;

  let componentRef: ComponentRef<ParagraphComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [IonicModule.forRoot(), ParagraphComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ParagraphComponent);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;

    componentRef.setInput('subtitle', 'Para comenzar, ingresa tus datos.');
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

   it('should render default subtitle', () => {
    const subtitleElement = fixture.debugElement.query(By.css('.subtitle'));
    expect(subtitleElement.nativeElement.textContent.trim()).toBe('Para comenzar, ingresa tus datos.');
  });

  it('should render custom title when provided', () => {
    componentRef.setInput('subtitle', 'Título personalizado');
    fixture.detectChanges();

    const titleElement = fixture.debugElement.query(By.css('.subtitle'));
    expect(titleElement.nativeElement.textContent.trim()).toBe('Título personalizado');
  });

});
