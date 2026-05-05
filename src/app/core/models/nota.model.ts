export interface Nota {
  id: number;
  alunoId: number;
  turmaId: number;
  disciplina: string;
  bimestre: 1 | 2 | 3 | 4;
  valor: number;
  dataLancamento: string;
}
