import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { TurmasComponent } from './turmas.component';
import { TurmasService } from '@core/services';
import { Turma } from '@core/models';

describe('TurmasComponent', () => {
  let component: TurmasComponent;
  let fixture: ComponentFixture<TurmasComponent>;
  const turmasMock: Turma[] = [
    { id: 1, nome: '9 Ano A', serie: '9 Ano', turno: 'matutino', professorId: 1, anoLetivo: 2025, ativa: true },
    { id: 2, nome: '8 Ano B', serie: '8 Ano', turno: 'vespertino', professorId: 2, anoLetivo: 2025, ativa: true },
  ];
  const turmasServiceMock = {
    listar: jest.fn(() => of(turmasMock)),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TurmasComponent],
      providers: [{ provide: TurmasService, useValue: turmasServiceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(TurmasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve listar as turmas cadastradas', () => {
    expect(component.turmas.length).toBeGreaterThan(0);
  });

  it('deve carregar turmas no ngOnInit', () => {
    expect(turmasServiceMock.listar).toHaveBeenCalled();
    expect(component.carregando).toBe(false);
  });

  it('turnoLabels deve mapear todos os turnos possíveis', () => {
    expect(component.turnoLabels['matutino']).toBeTruthy();
    expect(component.turnoLabels['vespertino']).toBeTruthy();
    expect(component.turnoLabels['noturno']).toBeTruthy();
  });

  it('cada turma deve ter anoLetivo definido', () => {
    component.turmas.forEach((t) => {
      expect(t.anoLetivo).toBeGreaterThan(0);
    });
  });
});
