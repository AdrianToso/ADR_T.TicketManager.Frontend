import { Component, OnInit, inject, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { LegendPosition } from '@swimlane/ngx-charts';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { finalize } from 'rxjs/operators';
import { TicketService } from '../../../core/services/ticket.service';
import { User } from '../../../core/models/user.model';

interface ChartData {
  name: string;
  value: number;
}

interface LineSeries {
  name: string;
  series: { name: string; value: number }[];
}

@Component({
  selector: 'app-ticket-stats',
  standalone: true,
  imports: [
    CommonModule,
    MatGridListModule,
    MatCardModule,
    NgxChartsModule
  ],
  templateUrl: './ticket-stats.component.html',
  styleUrls: ['./ticket-stats.component.scss']
})
export class TicketStatsComponent implements OnInit {
  // Datos
  stateData = signal<ChartData[]>([]);
  priorityData = signal<ChartData[]>([]);
  techData = signal<ChartData[]>([]);
  resolutionTimeData = signal<LineSeries[]>([]);

  // Configuración
  legendPosition: LegendPosition = LegendPosition.Right;
  gridColumns = 2;
  chartHeight = 400;
  screenWidth = signal(window.innerWidth);

  private ticketService = inject(TicketService);
  statusLegendItems = signal<Array<{ name: string; color: string }>>([]);




  ngOnInit(): void {
    this.loadData();
    this.initLegend();
    this.calculateLayout();
  }

  @HostListener('window:resize')
  onResize() {
    this.screenWidth.set(window.innerWidth);
    this.calculateLayout();
  }

  private calculateLayout() {
    if (this.screenWidth() > 1200) {
      this.gridColumns = 2;
      this.chartHeight = 450;
    } else {
      this.gridColumns = 1;
      this.chartHeight = 350;
    }
  }

  private loadData() {
    this.ticketService.getTicketStatistics().pipe(
      finalize(() => {})
    ).subscribe(stats => {
      this.stateData.set(this.mapData(stats.ticketsPorEstado));
      this.priorityData.set(this.mapData(stats.ticketsPorPrioridad));
      this.techData.set(this.mapTechData(stats.ticketsPorTecnico));
      this.resolutionTimeData.set([{
        name: 'Tiempo de Resolución',
        series: stats.resolutionTimes.map(t => ({
          name: t.fecha,
          value: t.promedioDias
        }))
      }]);
    });
  }

  private initLegend() {
    this.statusLegendItems.set([
      { name: 'Crítica', color: '#d32f2f' },
      { name: 'Alta', color: '#f57c00' },
      { name: 'Media', color: '#fbc02d' },
      { name: 'Baja', color: '#7cb342' },
      { name: 'Abierto', color: '#1976d2' },
      { name: 'Aspirado', color: '#616161' }
    ]);
  }

  private mapData(data: { [key: string]: number }): ChartData[] {
    return Object.entries(data).map(([name, value]) => ({ name, value }));
  }

  private mapTechData(data: { [key: string]: number }): ChartData[] {
    return Object.entries(data).map(([id, value]) => ({
      name: `Técnico ${id.slice(0, 4)}`,
      value
    }));
  }

}
