import { Component, signal } from '@angular/core';
import { CoinCalculator } from './features/coin-calculator/coin-calculator';

@Component({
  selector: 'app-root',
  imports: [CoinCalculator],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Wechselgeldproblem - .NET / Angular');
}
