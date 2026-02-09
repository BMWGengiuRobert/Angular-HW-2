import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { PassengerData } from '../../../../shared/models/titanic-data.model';
import { PassengersService } from '../../../../services/passengers.service';
import { Subscription } from 'rxjs';
import { SortParams } from '../../../../shared/models/sortParam.data';
import { Router } from '@angular/router';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
  standalone: false,
})
export class TableComponent implements OnInit, OnDestroy {
  public dataOfPassengers: PassengerData[] = [];
  private passengersSubscription = new Subscription();
  public paginationInfo: { currentPage: number; totalPages: number } = { currentPage: 1, totalPages: 0 };
  public sortParam: SortParams = 'NONE';

  // Inject Service
  private passengersService: PassengersService = inject(PassengersService);
  private router = inject(Router);

  ngOnInit(): void {
    this.passengersSubscription = this.passengersService.allPassengers$.subscribe({
      next: (passengers) => {
        this.dataOfPassengers = passengers;
        this.paginationInfo = this.passengersService.getPaginationInfo();
        console.log('Passengers data updated:', this.dataOfPassengers);
      },
      error: (err) => {
        console.error('Error fetching passengers data:', err);
      },
      complete: () => {
        console.log('Passengers data subscription completed.');
      }

    });

  }

  goToNextPage(): void {
    this.passengersService.goToNextPage();
    this.paginationInfo = this.passengersService.getPaginationInfo();
  }

  goToPreviousPage(): void {
    this.passengersService.goToPreviousPage();
    this.paginationInfo = this.passengersService.getPaginationInfo();
  }

  goToFirstPage(): void {
    this.passengersService.goToFirstPage();
    this.paginationInfo = this.passengersService.getPaginationInfo();
  }

  goToLastPage(): void {
    this.passengersService.goToLastPage();
    this.paginationInfo = this.passengersService.getPaginationInfo();
  }

  changeSortParam(): void {
    switch (this.sortParam) {
      case 'NONE':
        this.sortParam = 'ASC';
        break;
      case 'ASC':
        this.sortParam = 'DESC';
        break;
      case 'DESC':
        this.sortParam = 'NONE';
        break;
      default:
        this.sortParam = 'NONE';
    }

    this.passengersService.sortByName(this.sortParam);
  }

  redirectToPassengerDetails(passengerId: number): void {
    this.router.navigate(['/passenger', passengerId]);
  }

  ngOnDestroy(): void {
    this.passengersSubscription.unsubscribe();
  }
}
