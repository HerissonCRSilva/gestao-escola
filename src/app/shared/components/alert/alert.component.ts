import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
} from '@angular/core';

export type AlertTipo = 'sucesso' | 'erro' | '';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.scss',
})
export class AlertComponent implements OnChanges, OnDestroy {
  @Input() mensagem = '';
  @Input() tipo: AlertTipo = '';
  /** <= 0 desativa ocultacao automatica */
  @Input() autoOcultarMs = 5000;
  @Output() fechar = new EventEmitter<void>();

  private timer: ReturnType<typeof setTimeout> | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['mensagem']) {
      this.agendarOcultacaoAutomatica();
    }
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearTimeout(this.timer);
    }
  }

  private agendarOcultacaoAutomatica(): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (!this.mensagem.trim() || this.autoOcultarMs <= 0) {
      return;
    }
    this.timer = setTimeout(() => {
      this.timer = null;
      this.fechar.emit();
    }, this.autoOcultarMs);
  }
}
