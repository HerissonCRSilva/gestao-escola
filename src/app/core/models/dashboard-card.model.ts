export interface DashboardCard {
  id: number;
  titulo: string;
  valor: number | string;
  cor: string;
  rota: string;
  variacao?: string;
}
