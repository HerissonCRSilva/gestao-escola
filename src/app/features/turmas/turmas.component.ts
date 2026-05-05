import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { AlertComponent } from '@shared/components/alert/alert.component';
import { mensagemErroHttp } from '@shared/utils/http-error-message';
import { Turma } from '../../core/models';
import { TurmasService } from '@core/services';

@Component({
  selector: 'app-turmas',
  standalone: true,
  imports: [CommonModule, FormsModule, PageHeaderComponent, AlertComponent],
  templateUrl: './turmas.component.html',
  styleUrl: './turmas.component.scss',
})
export class TurmasComponent implements OnInit {
  turmas: Turma[] = [];
  carregando = true;
  erro = '';

  readonly turnoLabels: Record<string, string> = {
    matutino: 'Matutino',
    vespertino: 'Vespertino',
    noturno: 'Noturno',
  };
  modalAberto = false;
  modalExcluirAberto = false;
  turmaSelecionada: Turma | null = null;
  emEdicao = false;
  formTurma: Omit<Turma, 'id'> = this.getTurmaInicial();
  feedbackOperacao = '';
  feedbackTipo: 'sucesso' | 'erro' | '' = '';

  constructor(private readonly turmasService: TurmasService) {}

  ngOnInit(): void {
    this.carregarTurmas();
  }

  carregarTurmas(): void {
    this.carregando = true;
    this.erro = '';
    this.turmasService.listar().subscribe({
      next: (dados) => {
        this.turmas = dados;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Nao foi possivel carregar as turmas.';
        this.carregando = false;
      },
    });
  }

  private getTurmaInicial(): Omit<Turma, 'id'> {
    return {
      nome: '',
      serie: '',
      turno: 'matutino',
      professorId: 1,
      anoLetivo: 2025,
      ativa: true,
    };
  }

  abrirNovaTurma(): void {
    this.emEdicao = false;
    this.turmaSelecionada = null;
    this.formTurma = this.getTurmaInicial();
    this.modalAberto = true;
  }

  abrirEditarTurma(turma: Turma): void {
    this.emEdicao = true;
    this.turmaSelecionada = turma;
    this.formTurma = {
      nome: turma.nome,
      serie: turma.serie,
      turno: turma.turno,
      professorId: turma.professorId,
      anoLetivo: turma.anoLetivo,
      ativa: turma.ativa,
    };
    this.modalAberto = true;
  }

  fecharModalTurma(): void {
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

  salvarTurma(): void {
    if (this.emEdicao && this.turmaSelecionada) {
      this.turmasService.atualizar(this.turmaSelecionada.id, this.formTurma).subscribe({
        next: () => {
          this.modalAberto = false;
          this.definirFeedback('sucesso', 'Turma atualizada com sucesso.');
          this.carregarTurmas();
        },
        error: (err: HttpErrorResponse) => {
          this.definirFeedback('erro', mensagemErroHttp(err));
        },
      });
      return;
    }

    this.turmasService.criar(this.formTurma).subscribe({
      next: () => {
        this.modalAberto = false;
        this.definirFeedback('sucesso', 'Turma cadastrada com sucesso.');
        this.carregarTurmas();
      },
      error: (err: HttpErrorResponse) => {
        this.definirFeedback('erro', mensagemErroHttp(err));
      },
    });
  }

  abrirExcluirTurma(turma: Turma): void {
    this.turmaSelecionada = turma;
    this.modalExcluirAberto = true;
  }

  fecharExcluirTurma(): void {
    this.modalExcluirAberto = false;
  }

  confirmarExclusaoTurma(): void {
    if (!this.turmaSelecionada) return;
    this.turmasService.remover(this.turmaSelecionada.id).subscribe({
      next: () => {
        this.modalExcluirAberto = false;
        this.definirFeedback('sucesso', 'Turma excluida com sucesso.');
        this.carregarTurmas();
      },
      error: (err: HttpErrorResponse) => {
        this.definirFeedback('erro', mensagemErroHttp(err));
      },
    });
  }
}
