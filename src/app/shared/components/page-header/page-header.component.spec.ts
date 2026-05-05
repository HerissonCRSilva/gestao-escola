import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageHeaderComponent } from './page-header.component';

describe('PageHeaderComponent', () => {
  let component: PageHeaderComponent;
  let fixture: ComponentFixture<PageHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageHeaderComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PageHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve exibir o título informado', () => {
    component.titulo = 'Dashboard';
    fixture.detectChanges();
    const titulo = fixture.nativeElement.querySelector('.page-header__titulo');
    expect(titulo.textContent).toContain('Dashboard');
  });

  it('deve exibir o subtítulo quando informado', () => {
    component.subtitulo = 'Visão geral do sistema';
    fixture.detectChanges();
    const subtitulo = fixture.nativeElement.querySelector('.page-header__subtitulo');
    expect(subtitulo).toBeTruthy();
    expect(subtitulo.textContent).toContain('Visão geral do sistema');
  });

  it('não deve exibir subtítulo quando não informado', () => {
    component.subtitulo = '';
    fixture.detectChanges();
    const subtitulo = fixture.nativeElement.querySelector('.page-header__subtitulo');
    expect(subtitulo).toBeFalsy();
  });
});
