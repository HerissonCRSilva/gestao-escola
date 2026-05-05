import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { AlunosComponent } from './alunos.component';
import { AlunosService } from '@core/services';
import { Aluno } from '@core/models';

describe('AlunosComponent', () => {
  let component: AlunosComponent;
  let fixture: ComponentFixture<AlunosComponent>;
  const alunosMock: Aluno[] = [
    {
      id: 1,
      nome: 'Ana',
      email: 'ana@escola.edu.br',
      matricula: '2024001',
      dataNascimento: '2008-03-15',
      turmaId: 1,
      ativo: true,
    },
    {
      id: 2,
      nome: 'Bruno',
      email: 'bruno@escola.edu.br',
      matricula: '2024002',
      dataNascimento: '2007-11-22',
      turmaId: 1,
      ativo: false,
    },
  ];
  const alunosServiceMock = {
    listar: jest.fn(() => of(alunosMock)),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlunosComponent],
      providers: [{ provide: AlunosService, useValue: alunosServiceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(AlunosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve listar os alunos cadastrados', () => {
    expect(component.alunos.length).toBeGreaterThan(0);
  });

  it('deve carregar alunos no ngOnInit', () => {
    expect(alunosServiceMock.listar).toHaveBeenCalled();
    expect(component.carregando).toBe(false);
  });

  it('deve retornar apenas alunos ativos via getter', () => {
    const ativos = component.alunosAtivos;
    ativos.forEach((a) => expect(a.ativo).toBe(true));
  });

  it('alunosAtivos deve ser subconjunto de alunos', () => {
    expect(component.alunosAtivos.length).toBeLessThanOrEqual(component.alunos.length);
  });

  it('deve renderizar linhas na tabela', () => {
    const linhas = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(linhas.length).toBe(component.alunos.length);
  });
});
