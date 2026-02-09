import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { PassengerData } from "../shared/models/titanic-data.model";
import { TITANIC_PASSENGERS } from "../shared/titanic-data";
import { SortParams } from "../shared/models/sortParam.data";

@Injectable({
    providedIn: 'root'
})
export class PassengersService {
    readonly rawPassengersData: PassengerData[] = [...TITANIC_PASSENGERS];
    private currentPassengersShownData: PassengerData[] = [...TITANIC_PASSENGERS];
    public currentPage: number = 1;
    public itemsPerPage: number = 15;
    public totalPages: number = 0;
    private allPassengers = new BehaviorSubject<PassengerData[]>([]);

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

    sortByName(order: SortParams): void {
        if (order === 'NONE') {
            this.currentPassengersShownData = [...this.rawPassengersData];
        } else {
            this.currentPassengersShownData.sort((a, b) => {
                const nameA = a.name ? a.name.toLowerCase() : '';
                const nameB = b.name ? b.name.toLowerCase() : '';

                if (order === 'ASC') {
                    return nameA.localeCompare(nameB);
                } else {
                    return nameB.localeCompare(nameA);
                }
            });
        }

        //this.currentPage = 1;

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
        const passengersForCurrentPage = this.currentPassengersShownData.slice(startIndex, endIndex);
        this.setPassengers(passengersForCurrentPage);
    }

    getPaginationInfo(): { currentPage: number; totalPages: number } {
        return {
            currentPage: this.currentPage,
            totalPages: Math.ceil(this.rawPassengersData.length / this.itemsPerPage)
        };
    }

    getPassengerById(id: number): PassengerData | undefined {
        return this.rawPassengersData.find(passenger => passenger.passengerId === id);
    }

}