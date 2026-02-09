import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AppComponent } from './app.component';
import { HeaderComponent } from './feature/passengers/components/header/header.component';
import { TableComponent } from './feature/passengers/components/table/table.component';
import { AppRoutingModule } from './app-routing.module';
import { RowComponent } from './feature/passengers/components/row/row.component';
import { SurvivorPipe } from './feature/passengers/pipes/survivor.pipe';
import { CityPipe } from './feature/passengers/pipes/city.pipe';
import { PassengerNamePipe } from './feature/passengers/pipes/passengerName.pipe';
import { PassengerDetailsComponent } from './feature/passengers/components/passenger-details/passenger-details.component';

const routes: Routes = [];

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    TableComponent,
    RowComponent,
    SurvivorPipe,
    CityPipe,
    PassengerNamePipe,
    PassengerDetailsComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule,
  ],
  providers: [provideBrowserGlobalErrorListeners(), provideZonelessChangeDetection()],
  bootstrap: [AppComponent],
})
export class AppModule {}
