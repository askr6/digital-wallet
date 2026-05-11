import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { SecureDataMaskComponent } from './secure-data-mask.component';

describe('SecureDataMaskComponent', () => {
  let component: SecureDataMaskComponent;
  let fixture: ComponentFixture<SecureDataMaskComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecureDataMaskComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(SecureDataMaskComponent);
    component = fixture.componentInstance;
    component.sensitiveValue = '1234-5678-9012';
    component.maskedValue    = 'XXXX-XXXX-9012';
    component.label          = 'Aadhaar number';
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should show masked value by default', () => {
    const value = fixture.debugElement.query(By.css('.secure-mask__value'));
    expect(value.nativeElement.textContent.trim()).toBe('XXXX-XXXX-9012');
  });

  it('should have isRevealed as false by default', () => {
    expect(component.isRevealed).toBe(false);
  });

  it('should reveal value on button click', () => {
    const btn = fixture.debugElement.query(By.css('.secure-mask__btn'));
    btn.nativeElement.click();
    fixture.detectChanges();
    const value = fixture.debugElement.query(By.css('.secure-mask__value'));
    expect(value.nativeElement.textContent.trim()).toBe('1234-5678-9012');
  });

  it('should set isRevealed to true after reveal', () => {
    component.reveal();
    fixture.detectChanges();
    expect(component.isRevealed).toBe(true);
  });

  it('should set isRevealed to false after mask', () => {
    component.reveal();
    fixture.detectChanges();
    component.mask();
    fixture.detectChanges();
    expect(component.isRevealed).toBe(false);
  });

  it('should show masked value after manual hide', () => {
    component.reveal();
    fixture.detectChanges();
    const btn = fixture.debugElement.query(By.css('.secure-mask__btn'));
    btn.nativeElement.click();
    fixture.detectChanges();
    const value = fixture.debugElement.query(By.css('.secure-mask__value'));
    expect(value.nativeElement.textContent.trim()).toBe('XXXX-XXXX-9012');
  });

  it('should auto mask after 10 seconds', async () => {
    component.reveal();
    fixture.detectChanges();
    expect(component.isRevealed).toBe(true);

    await new Promise(resolve => setTimeout(resolve, 10500));
    fixture.detectChanges();

    expect(component.isRevealed).toBe(false);
    const value = fixture.debugElement.query(By.css('.secure-mask__value'));
    expect(value.nativeElement.textContent.trim()).toBe('XXXX-XXXX-9012');
  }, 15000);

  it('should have aria-live region in DOM', () => {
    const live = fixture.debugElement.query(By.css('[aria-live="assertive"]'));
    expect(live).not.toBeNull();
  });

  it('should show countdown when revealed', () => {
    component.reveal();
    fixture.detectChanges();
    const countdown = fixture.debugElement.query(By.css('.secure-mask__countdown'));
    expect(countdown).not.toBeNull();
  });

  it('should not show countdown when masked', () => {
    const countdown = fixture.debugElement.query(By.css('.secure-mask__countdown'));
    expect(countdown).toBeNull();
  });

  it('should clear timer on destroy without errors', () => {
    component.reveal();
    fixture.detectChanges();
    expect(() => fixture.destroy()).not.toThrow();
  });

  afterEach(() => {
    fixture.destroy();
  });
});