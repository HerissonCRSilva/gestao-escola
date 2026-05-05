import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { AlertComponent } from '@shared/components/alert/alert.component';
import { mensagemErroHttp } from '@shared/utils/http-error-message';
import { Aluno } from '../../core/models';
import { AlunosService } from '@core/services';

@Component({
  selector: 'app-alunos',
  standalone: true,
  imports: [CommonModule, FormsModule, PageHeaderComponent, AlertComponent],
  templateUrl: './alunos.component.html',
  styleUrl: './alunos.component.scss',
})
export class AlunosComponent implements OnInit {
  alunos: Aluno[] = [];
  carregando = true;
  erro = '';
  modalAberto = false;
  modalExcluirAberto = false;
  alunoSelecionado: Aluno | null = null;
  emEdicao = false;
  formAluno: Omit<Aluno, 'id'> = this.getAlunoInicial();
  feedbackOperacao = '';
  feedbackTipo: 'sucesso' | 'erro' | '' = '';

  constructor(private readonly alunosService: AlunosService) {}

  ngOnInit(): void {
    this.carregarAlunos();
  }

  carregarAlunos(): void {
    this.carregando = true;
    this.erro = '';
    this.alunosService.listar().subscribe({
      next: (dados) => {
        this.alunos = dados;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Nao foi possivel carregar os alunos.';
        this.carregando = false;
      },
    });
  }

  private getAlunoInicial(): Omit<Aluno, 'id'> {
    return {
      nome: '',
      email: '',
      matricula: '',
      dataNascimento: '2008-01-01',
      turmaId: 1,
      ativo: true,
    };
  }

  abrirNovoAluno(): void {
    this.emEdicao = false;
    this.alunoSelecionado = null;
    this.formAluno = this.getAlunoInicial();
    this.modalAberto = true;
  }

  abrirEditarAluno(aluno: Aluno): void {
    this.emEdicao = true;
    this.alunoSelecionado = aluno;
    this.formAluno = {
      nome: aluno.nome,
      email: aluno.email,
      matricula: aluno.matricula,
      dataNascimento: aluno.dataNascimento,
      turmaId: aluno.turmaId,
      ativo: aluno.ativo,
    };
    this.modalAberto = true;
  }

  fecharModalAluno(): void {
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

  salvarAluno(): void {
    if (this.emEdicao && this.alunoSelecionado) {
      this.alunosService.atualizar(this.alunoSelecionado.id, this.formAluno).subscribe({
        next: () => {
          this.modalAberto = false;
          this.definirFeedback('sucesso', 'Aluno atualizado com sucesso.');
          this.carregarAlunos();
        },
        error: (err: HttpErrorResponse) => {
          this.definirFeedback('erro', mensagemErroHttp(err));
        },
      });
      return;
    }

    this.alunosService.criar(this.formAluno).subscribe({
      next: () => {
        this.modalAberto = false;
        this.definirFeedback('sucesso', 'Aluno cadastrado com sucesso.');
        this.carregarAlunos();
      },
      error: (err: HttpErrorResponse) => {
        this.definirFeedback('erro', mensagemErroHttp(err));
      },
    });
  }

  abrirExcluirAluno(aluno: Aluno): void {
    this.alunoSelecionado = aluno;
    this.modalExcluirAberto = true;
  }

  fecharExcluirAluno(): void {
    this.modalExcluirAberto = false;
  }

  confirmarExclusaoAluno(): void {
    if (!this.alunoSelecionado) return;
    this.alunosService.remover(this.alunoSelecionado.id).subscribe({
      next: () => {
        this.modalExcluirAberto = false;
        this.definirFeedback('sucesso', 'Aluno excluido com sucesso.');
        this.carregarAlunos();
      },
      error: (err: HttpErrorResponse) => {
        this.definirFeedback('erro', mensagemErroHttp(err));
      },
    });
  }

  get alunosAtivos(): Aluno[] {
    return this.alunos.filter((a) => a.ativo);
  }
}
