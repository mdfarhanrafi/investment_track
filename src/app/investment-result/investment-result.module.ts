
import { NgModule } from "@angular/core";
import { InvestmentResultComponent } from "./investment-result.component";
import { CurrencyPipe } from "@angular/common";
import { CommonModule } from "@angular/common";

@NgModule({
    declarations: [InvestmentResultComponent],
    imports: [CommonModule,CurrencyPipe],
    exports: [InvestmentResultComponent]
})

export class InvestmentResultModule{

}   