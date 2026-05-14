import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../components/navbar/navbar.component';

@Component({
  standalone: true,
  selector: 'app-view-data',
  imports: [
    NavbarComponent,
    CommonModule
  ],
  templateUrl: './view-data.component.html',
  styleUrl: './view-data.component.scss'
})
export class ViewDataComponent {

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

}