import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlertComponent } from './alert.component';

describe('AlertComponent', () => {
  let fixture: ComponentFixture<AlertComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AlertComponent);
  });

  it('deve criar o componente', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('deve exibir a mensagem quando informada', () => {
    fixture.componentRef.setInput('mensagem', 'Operacao ok');
    fixture.componentRef.setInput('tipo', 'sucesso');
    fixture.detectChanges();

    const el = fixture.nativeElement.querySelector('.alert');
    expect(el).toBeTruthy();
    expect(el.textContent).toContain('Operacao ok');
  });
});
