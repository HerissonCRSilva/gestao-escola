import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  rota: string;
  icone: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  navItems: NavItem[] = [
    { label: 'Dashboard', rota: '/dashboard', icone: '📊' },
    { label: 'Alunos', rota: '/alunos', icone: '👨‍🎓' },
    { label: 'Professores', rota: '/professores', icone: '👩‍🏫' },
    { label: 'Turmas', rota: '/turmas', icone: '📚' },
    { label: 'Notas', rota: '/notas', icone: '📝' },
  ];
}
