import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { AlertComponent } from '@shared/components/alert/alert.component';
import { mensagemErroHttp } from '@shared/utils/http-error-message';
import { Nota } from '../../core/models';
import { NotasService } from '@core/services';

@Component({
  selector: 'app-notas',
  standalone: true,
  imports: [CommonModule, FormsModule, PageHeaderComponent, AlertComponent],
  templateUrl: './notas.component.html',
  styleUrl: './notas.component.scss',
})
export class NotasComponent implements OnInit {
  notas: Nota[] = [];
  carregando = true;
  erro = '';
  modalAberto = false;
  modalExcluirAberto = false;
  notaSelecionada: Nota | null = null;
  emEdicao = false;
  formNota: Omit<Nota, 'id'> = this.getNotaInicial();
  feedbackOperacao = '';
  feedbackTipo: 'sucesso' | 'erro' | '' = '';

  constructor(private readonly notasService: NotasService) {}

  ngOnInit(): void {
    this.carregarNotas();
  }

  carregarNotas(): void {
    this.carregando = true;
    this.erro = '';
    this.notasService.listar().subscribe({
      next: (dados) => {
        this.notas = dados;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Nao foi possivel carregar as notas.';
        this.carregando = false;
      },
    });
  }

  private getNotaInicial(): Omit<Nota, 'id'> {
    return {
      alunoId: 1,
      turmaId: 1,
      disciplina: '',
      bimestre: 1,
      valor: 0,
      dataLancamento: new Date().toISOString().slice(0, 10),
    };
  }

  abrirNovaNota(): void {
    this.emEdicao = false;
    this.notaSelecionada = null;
    this.formNota = this.getNotaInicial();
    this.modalAberto = true;
  }

  abrirEditarNota(nota: Nota): void {
    this.emEdicao = true;
    this.notaSelecionada = nota;
    this.formNota = {
      alunoId: nota.alunoId,
      turmaId: nota.turmaId,
      disciplina: nota.disciplina,
      bimestre: nota.bimestre,
      valor: nota.valor,
      dataLancamento: nota.dataLancamento,
    };
    this.modalAberto = true;
  }

  fecharModalNota(): void {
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

  salvarNota(): void {
    if (this.emEdicao && this.notaSelecionada) {
      this.notasService.atualizar(this.notaSelecionada.id, this.formNota).subscribe({
        next: () => {
          this.modalAberto = false;
          this.definirFeedback('sucesso', 'Nota atualizada com sucesso.');
          this.carregarNotas();
        },
        error: (err: HttpErrorResponse) => {
          this.definirFeedback('erro', mensagemErroHttp(err));
        },
      });
      return;
    }

    this.notasService.criar(this.formNota).subscribe({
      next: () => {
        this.modalAberto = false;
        this.definirFeedback('sucesso', 'Nota cadastrada com sucesso.');
        this.carregarNotas();
      },
      error: (err: HttpErrorResponse) => {
        this.definirFeedback('erro', mensagemErroHttp(err));
      },
    });
  }

  abrirExcluirNota(nota: Nota): void {
    this.notaSelecionada = nota;
    this.modalExcluirAberto = true;
  }

  fecharExcluirNota(): void {
    this.modalExcluirAberto = false;
  }

  confirmarExclusaoNota(): void {
    if (!this.notaSelecionada) return;
    this.notasService.remover(this.notaSelecionada.id).subscribe({
      next: () => {
        this.modalExcluirAberto = false;
        this.definirFeedback('sucesso', 'Nota excluida com sucesso.');
        this.carregarNotas();
      },
      error: (err: HttpErrorResponse) => {
        this.definirFeedback('erro', mensagemErroHttp(err));
      },
    });
  }

  get mediaGeral(): number {
    if (!this.notas.length) return 0;
    const soma = this.notas.reduce((acc, n) => acc + n.valor, 0);
    return parseFloat((soma / this.notas.length).toFixed(1));
  }

  situacao(valor: number): string {
    if (valor >= 7) return 'Aprovado';
    if (valor >= 5) return 'Recuperação';
    return 'Reprovado';
  }
}
