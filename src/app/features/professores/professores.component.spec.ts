import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ProfessoresComponent } from './professores.component';
import { ProfessoresService } from '@core/services';
import { Professor } from '@core/models';

describe('ProfessoresComponent', () => {
  let component: ProfessoresComponent;
  let fixture: ComponentFixture<ProfessoresComponent>;
  const professoresMock: Professor[] = [
    { id: 1, nome: 'Maria', email: 'maria@escola.edu.br', disciplina: 'Matematica', ativo: true },
    { id: 2, nome: 'Joao', email: 'joao@escola.edu.br', disciplina: 'Portugues', ativo: true },
  ];
  const professoresServiceMock = {
    listar: jest.fn(() => of(professoresMock)),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfessoresComponent],
      providers: [{ provide: ProfessoresService, useValue: professoresServiceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(ProfessoresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve listar professores cadastrados', () => {
    expect(component.professores.length).toBeGreaterThan(0);
  });

  it('deve carregar professores no ngOnInit', () => {
    expect(professoresServiceMock.listar).toHaveBeenCalled();
    expect(component.carregando).toBe(false);
  });

  it('cada professor deve ter disciplina definida', () => {
    component.professores.forEach((p) => {
      expect(p.disciplina).toBeTruthy();
    });
  });

  it('deve renderizar linhas na tabela', () => {
    const linhas = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(linhas.length).toBe(component.professores.length);
  });
});
