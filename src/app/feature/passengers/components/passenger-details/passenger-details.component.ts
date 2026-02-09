import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PassengersService } from '../../../../services/passengers.service';
import { PassengerData } from '../../../../shared/models/titanic-data.model';

@Component({
  selector: 'app-passenger-details',
  standalone: false,
  templateUrl: './passenger-details.component.html',
  styleUrl: './passenger-details.component.scss',
})
export class PassengerDetailsComponent {

  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private passengersService = inject(PassengersService);

  passengerId: number | null = null;
  passengerData: PassengerData | undefined = undefined;

  ngOnInit() {
    this.passengerData = this.displayPassengerData();

    if (this.passengerData === undefined) {
      this.router.navigate(['/']);
    }
  }

  private displayPassengerData() {
    const idParam = this.activatedRoute.snapshot.paramMap.get('id');
    this.passengerId = idParam ? +idParam : null;

    if (this.passengerId === null) {
      this.router.navigate(['/']);
      return undefined;
    }

    const passenger = this.passengersService.getPassengerById(this.passengerId);
    if (!passenger) {
      this.router.navigate(['/']);
      return undefined;
    }

    return passenger;
  }

  capitalizeFirstLetter(value: string | undefined): string {
    if (!value) return '';
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  computeTotalFamilyMembers(): number {
    if (!this.passengerData) return 0;
    const siblingsSpouses = this.passengerData.sibsp || 0;
    const parentsChildren = this.passengerData.parch || 0;
    return siblingsSpouses + parentsChildren;
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
