import { HttpErrorResponse } from '@angular/common/http';

export function mensagemErroHttp(err: HttpErrorResponse): string {
  if (err.status === 0) {
    return 'Sem conexao com a API. Rode npm run api ou npm run dev.';
  }
  return `Nao foi possivel concluir a operacao (HTTP ${err.status}).`;
}
