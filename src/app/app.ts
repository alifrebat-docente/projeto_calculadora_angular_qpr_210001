import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MensagemComponent }from './mensagem/mesagem.componet'
import { Calculadora }from './calculadora/calculadora'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MensagemComponent, Calculadora],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('calculadora');
}
