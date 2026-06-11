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

  constructor(private inspectionService: InpectionService) { }

  ngOnInit(): void {
    this.getInspections();
  }


  selectedInspection: any = null;

  inspections = [
    {
      date: '02/05/2026',
      responsible: 'Carlos Henrique',
      tag: 'MS-ALP',
      temperature: '18°C',
      status: 'Operando Normalmente',
      observation: 'Equipamento funcionando corretamente.',
      model: 'Split Inverter',
      manufacturer: 'LG',
      btus: '12000',
      sector: 'Sala TI'
    },
    {
      date: '15/04/2026',
      responsible: 'Mariana Souza',
      tag: 'KP-345',
      temperature: '22°C',
      status: 'Necessita Manutenção',
      observation: 'Vazamento identificado próximo ao compressor.',
      model: 'Dual Inverter',
      manufacturer: 'Samsung',
      btus: '18000',
      sector: 'Produção'
    },
    {
      date: '28/03/2026',
      responsible: 'João Pedro',
      tag: 'JG-762',
      temperature: '25°C',
      status: 'Fora de Operação',
      observation: 'Equipamento desligado para manutenção corretiva.',
      model: 'Cassete',
      manufacturer: 'Daikin',
      btus: '24000',
      sector: 'Laboratório'
    }
  ];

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

filterByTag() {

  const term = this.searchTerm.toLowerCase().trim();

  this.filteredInspections = this.inspectionsData.filter(item =>
    item.tagEquipamento.toLowerCase().includes(term)
  );

}

}