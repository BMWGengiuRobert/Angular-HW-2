import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { PassengerData } from "../shared/models/titanic-data.model";
import { TITANIC_PASSENGERS } from "../shared/titanic-data";

@Injectable({
    providedIn: 'root'
})
export class PassengersService {
    readonly rawPassengersData: PassengerData[] = TITANIC_PASSENGERS;
    public currentPage: number = 1;
    public readonly itemsPerPage: number = 15;
    public totalPages: number = 0;
    private allPassengers = new BehaviorSubject<PassengerData[]>(TITANIC_PASSENGERS);

    allPassengers$ = this.allPassengers.asObservable();
    
    constructor() {
        this.updateTableData();
    }

    setPassengers(passengers: PassengerData[]): void {
        this.allPassengers.next(passengers);
    }

    getPassengers(): PassengerData[] {
        return this.allPassengers.getValue();
    }

    goToNextPage(): void {
        if (this.currentPage * this.itemsPerPage < this.rawPassengersData.length) {
            this.currentPage++;
            this.updateTableData();
        }
    }

    goToPreviousPage(): void {
        if (this.currentPage > 1) {
            this.currentPage--;
            this.updateTableData();
        }
    }

    goToFirstPage(): void {
        this.currentPage = 1;
        this.updateTableData();
    }

    goToLastPage(): void {
        this.currentPage = Math.ceil(this.rawPassengersData.length / this.itemsPerPage);
        this.updateTableData();
    }

    getPassengersForPage(): PassengerData[] {
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        return this.rawPassengersData.slice(startIndex, endIndex);
    }

    updateTableData(): void {
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const passengersForCurrentPage = this.rawPassengersData.slice(startIndex, endIndex);
        this.setPassengers(passengersForCurrentPage);
    }

    getPaginationInfo(): { currentPage: number; totalPages: number } {
        return {
            currentPage: this.currentPage,
            totalPages: Math.ceil(this.rawPassengersData.length / this.itemsPerPage)
        };
    }

}