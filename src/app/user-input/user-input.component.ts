import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentService } from '../../services/investment.service';
@Component({
  selector: 'app-user-input',
  standalone:false,
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css',
})
export class UserInputComponent {
  userinvestementinput: UserInput;

  constructor(private investmentservice: InvestmentService) {
    this.userinvestementinput = {
    initialInvestment: '', // Fixed property names and syntax
    annualContribution: '',
    yearsToGrow: '',
    expectedReturn: ''
  };
  }

  onSubmit() {
    // Handle form submission logic here
    const data : OutputData =  {
      initialInvestment: Number(this.userinvestementinput.initialInvestment),
      annualContribution: Number(this.userinvestementinput.annualContribution),
      yearsToGrow: Number(this.userinvestementinput.yearsToGrow),
      expectedReturn: Number(this.userinvestementinput.expectedReturn)

    } 
    this.investmentservice.calculateInvestmentResults(data);
    
  }
}

interface UserInput {
  initialInvestment: string;
  annualContribution: string;
  yearsToGrow: string;
  expectedReturn: string;
}
export interface OutputData {
  initialInvestment: number;
  annualContribution: number;
  yearsToGrow: number;
  expectedReturn: number;
}
