import { Injectable } from '@angular/core';
import { OutputData as outputData } from '../app/user-input/user-input.component';

@Injectable({ providedIn: 'root' })
export class InvestmentService {
  resultdata: any;

  calculateInvestmentResults(data: outputData) {
    const annualData = [];
    let investmentValue = data.initialInvestment;

    for (let i = 0; i < data.yearsToGrow; i++) {
      const year = i + 1;
      const interestEarnedInYear =
        investmentValue * (data.expectedReturn / 100);
      investmentValue += interestEarnedInYear + data.annualContribution;
      const totalInterest =
        investmentValue -
        data.annualContribution * year -
        data.initialInvestment;
      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: data.annualContribution,
        totalInterest: totalInterest,
        totalAmountInvested:
          data.initialInvestment + data.annualContribution * year,
      });
    }

    this.resultdata = annualData;
  }
}
