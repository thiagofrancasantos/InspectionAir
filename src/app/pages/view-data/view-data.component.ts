import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { InpectionService } from '../../services/inpection.service';
import { IInspections } from '../../models/IInspection';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-view-data',
  imports: [
    NavbarComponent,
    CommonModule,
    FormsModule
  ],
  templateUrl: './view-data.component.html',
  styleUrl: './view-data.component.scss'
})
export class ViewDataComponent implements OnInit {

  inspectionsData: IInspections[] = [];
  errorMessage: string | null = null;
  filteredInspections: IInspections[] = [];
  searchTerm: string = '';
  selectedStatus: string = 'Todos';

  startDate: string = '';
  endDate: string = '';

  constructor(private inspectionService: InpectionService) { }

  ngOnInit(): void {
    this.getInspections();
  }

  selectedInspection: any = null;

  openDetails(item: any) {
    this.selectedInspection = item;
  }

  closeDetails() {
    this.selectedInspection = null;
  }

  getInspections() {
    this.inspectionService.getAllInspections().subscribe({
      next: (data: IInspections[]) => {

        this.inspectionsData = data;

        // inicia com todos os dados
        this.filteredInspections = data;

        console.log('data: ', this.inspectionsData);
      },

      error: (err: any) => {
        this.errorMessage = 'Erro ao carregar dados';
        console.error(err);
      }
    });
  }

  applyFilters() {

    this.filteredInspections = this.inspectionsData.filter(item => {

      // TAG
      const tagMatch =
        !this.searchTerm ||
        item.tagEquipamento.toLowerCase().includes(this.searchTerm.toLowerCase());

      // STATUS
      const statusMatch =
        this.selectedStatus === 'Todos' ||
        item.statusEquipamento === this.selectedStatus;

      // DATA
      const itemDate = new Date(item.dataManutencao);

      const startMatch =
        !this.startDate ||
        itemDate >= new Date(this.startDate);

      const endMatch =
        !this.endDate ||
        itemDate <= new Date(this.endDate);

      return tagMatch && statusMatch && startMatch && endMatch;

    });

  }

}