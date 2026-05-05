import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { DashboardComponent } from './dashboard.component';
import { DashboardService } from '@core/services';
import { DashboardCard } from '@core/models';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  const dashboardCardsMock: DashboardCard[] = [
    { id: 1, titulo: 'Alunos Matriculados', valor: 342, cor: '#1a237e', rota: '/alunos', variacao: '+12 no mes' },
    { id: 2, titulo: 'Professores Ativos', valor: 28, cor: '#1b5e20', rota: '/professores', variacao: '+2 no mes' },
    { id: 3, titulo: 'Turmas em Andamento', valor: 14, cor: '#e65100', rota: '/turmas', variacao: '1 encerrada' },
    { id: 4, titulo: 'Media Geral', valor: '7,8', cor: '#880e4f', rota: '/notas', variacao: '+0,3 bimestre' },
  ];
  const dashboardServiceMock = {
    listarCards: jest.fn(() => of(dashboardCardsMock)),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent, RouterTestingModule],
      providers: [{ provide: DashboardService, useValue: dashboardServiceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve conter 4 cards de estatísticas', () => {
    expect(component.estatisticas.length).toBe(4);
  });

  it('deve carregar cards do dashboard no ngOnInit', () => {
    expect(dashboardServiceMock.listarCards).toHaveBeenCalled();
    expect(component.carregando).toBe(false);
    expect(component.erro).toBe('');
  });

  it('deve exibir o título Dashboard', () => {
    const titulo = fixture.nativeElement.querySelector('app-page-header');
    expect(titulo).toBeTruthy();
  });

  it('cada card deve ter titulo, valor, cor e rota definidos', () => {
    component.estatisticas.forEach((card) => {
      expect(card.titulo).toBeTruthy();
      expect(card.valor).toBeDefined();
      expect(card.cor).toBeTruthy();
      expect(card.rota).toBeTruthy();
    });
  });
});
