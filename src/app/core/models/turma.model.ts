export interface Turma {
  id: number;
  nome: string;
  serie: string;
  turno: 'matutino' | 'vespertino' | 'noturno';
  professorId: number;
  anoLetivo: number;
  ativa: boolean;
}
