
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { HeaderModule } from './header/header.module';
import { InvestmentResultModule } from './investment-result/investment-result.module';
import { UserModule } from './user-input/user-input.module';

@NgModule({
  declarations: [
    AppComponent,
  ],
    imports: [
     BrowserModule,HeaderModule,UserModule,InvestmentResultModule
    ],
    bootstrap: [AppComponent] 
  
  })

export class AppModule{


}