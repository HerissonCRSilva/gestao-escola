import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { AlertComponent } from '@shared/components/alert/alert.component';
import { mensagemErroHttp } from '@shared/utils/http-error-message';
import { Professor } from '../../core/models';
import { ProfessoresService } from '@core/services';

@Component({
  selector: 'app-professores',
  standalone: true,
  imports: [CommonModule, FormsModule, PageHeaderComponent, AlertComponent],
  templateUrl: './professores.component.html',
  styleUrl: './professores.component.scss',
})
export class ProfessoresComponent implements OnInit {
  professores: Professor[] = [];
  carregando = true;
  erro = '';
  modalAberto = false;
  modalExcluirAberto = false;
  professorSelecionado: Professor | null = null;
  emEdicao = false;
  formProfessor: Omit<Professor, 'id'> = this.getProfessorInicial();
  feedbackOperacao = '';
  feedbackTipo: 'sucesso' | 'erro' | '' = '';

  constructor(private readonly professoresService: ProfessoresService) {}

  ngOnInit(): void {
    this.carregarProfessores();
  }

  carregarProfessores(): void {
    this.carregando = true;
    this.erro = '';
    this.professoresService.listar().subscribe({
      next: (dados) => {
        this.professores = dados;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Nao foi possivel carregar os professores.';
        this.carregando = false;
      },
    });
  }

  private getProfessorInicial(): Omit<Professor, 'id'> {
    return {
      nome: '',
      email: '',
      disciplina: '',
      ativo: true,
    };
  }

  abrirNovoProfessor(): void {
    this.emEdicao = false;
    this.professorSelecionado = null;
    this.formProfessor = this.getProfessorInicial();
    this.modalAberto = true;
  }

  abrirEditarProfessor(professor: Professor): void {
    this.emEdicao = true;
    this.professorSelecionado = professor;
    this.formProfessor = {
      nome: professor.nome,
      email: professor.email,
      disciplina: professor.disciplina,
      ativo: professor.ativo,
    };
    this.modalAberto = true;
  }

  fecharModalProfessor(): void {
    this.modalAberto = false;
  }

  private definirFeedback(tipo: 'sucesso' | 'erro', texto: string): void {
    this.feedbackTipo = tipo;
    this.feedbackOperacao = texto;
  }

  limparFeedback(): void {
    this.feedbackOperacao = '';
    this.feedbackTipo = '';
  }

  salvarProfessor(): void {
    if (this.emEdicao && this.professorSelecionado) {
      this.professoresService.atualizar(this.professorSelecionado.id, this.formProfessor).subscribe({
        next: () => {
          this.modalAberto = false;
          this.definirFeedback('sucesso', 'Professor atualizado com sucesso.');
          this.carregarProfessores();
        },
        error: (err: HttpErrorResponse) => {
          this.definirFeedback('erro', mensagemErroHttp(err));
        },
      });
      return;
    }

    this.professoresService.criar(this.formProfessor).subscribe({
      next: () => {
        this.modalAberto = false;
        this.definirFeedback('sucesso', 'Professor cadastrado com sucesso.');
        this.carregarProfessores();
      },
      error: (err: HttpErrorResponse) => {
        this.definirFeedback('erro', mensagemErroHttp(err));
      },
    });
  }

  abrirExcluirProfessor(professor: Professor): void {
    this.professorSelecionado = professor;
    this.modalExcluirAberto = true;
  }

  fecharExcluirProfessor(): void {
    this.modalExcluirAberto = false;
  }

  confirmarExclusaoProfessor(): void {
    if (!this.professorSelecionado) return;
    this.professoresService.remover(this.professorSelecionado.id).subscribe({
      next: () => {
        this.modalExcluirAberto = false;
        this.definirFeedback('sucesso', 'Professor excluido com sucesso.');
        this.carregarProfessores();
      },
      error: (err: HttpErrorResponse) => {
        this.definirFeedback('erro', mensagemErroHttp(err));
      },
    });
  }
}
