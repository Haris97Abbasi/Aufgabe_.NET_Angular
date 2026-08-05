import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoinCalculator } from './coin-calculator';

describe('CoinCalculator', () => {
  let component: CoinCalculator;
  let fixture: ComponentFixture<CoinCalculator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoinCalculator],
    }).compileComponents();

    fixture = TestBed.createComponent(CoinCalculator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
