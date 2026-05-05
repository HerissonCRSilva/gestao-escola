import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { NotasComponent } from './notas.component';
import { NotasService } from '@core/services';
import { Nota } from '@core/models';

describe('NotasComponent', () => {
  let component: NotasComponent;
  let fixture: ComponentFixture<NotasComponent>;
  const notasMock: Nota[] = [
    { id: 1, alunoId: 1, turmaId: 1, disciplina: 'Mat', bimestre: 1, valor: 8, dataLancamento: '' },
    { id: 2, alunoId: 1, turmaId: 1, disciplina: 'Por', bimestre: 1, valor: 6, dataLancamento: '' },
  ];
  const notasServiceMock = {
    listar: jest.fn(() => of(notasMock)),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotasComponent],
      providers: [{ provide: NotasService, useValue: notasServiceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(NotasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve calcular a média geral corretamente', () => {
    component.notas = [
      { id: 1, alunoId: 1, turmaId: 1, disciplina: 'Mat', bimestre: 1, valor: 8, dataLancamento: '' },
      { id: 2, alunoId: 1, turmaId: 1, disciplina: 'Por', bimestre: 1, valor: 6, dataLancamento: '' },
    ];
    expect(component.mediaGeral).toBe(7);
  });

  it('deve carregar notas no ngOnInit', () => {
    expect(notasServiceMock.listar).toHaveBeenCalled();
    expect(component.carregando).toBe(false);
  });

  it('deve retornar 0 quando não houver notas', () => {
    component.notas = [];
    expect(component.mediaGeral).toBe(0);
  });

  it('situacao deve retornar Aprovado para nota >= 7', () => {
    expect(component.situacao(7)).toBe('Aprovado');
    expect(component.situacao(10)).toBe('Aprovado');
  });

  it('situacao deve retornar Recuperação para nota entre 5 e 6.9', () => {
    expect(component.situacao(5)).toBe('Recuperação');
    expect(component.situacao(6.9)).toBe('Recuperação');
  });

  it('situacao deve retornar Reprovado para nota < 5', () => {
    expect(component.situacao(4.9)).toBe('Reprovado');
    expect(component.situacao(0)).toBe('Reprovado');
  });
});
