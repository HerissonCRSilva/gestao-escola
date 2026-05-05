import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { DashboardCard } from '@core/models';
import { DashboardService } from '@core/services';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, PageHeaderComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  estatisticas: DashboardCard[] = [];
  carregando = true;
  erro = '';

  constructor(private readonly dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.dashboardService.listarCards().subscribe({
      next: (dados) => {
        this.estatisticas = dados;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Nao foi possivel carregar os dados do dashboard.';
        this.carregando = false;
      },
    });
  }
}
