import { Component, computed, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReservationService } from '../../shared/reservation.service';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule, FormsModule, BaseChartDirective],
  styleUrls: ['./stats.component.css'],
  templateUrl: './stats.component.html',
})
export class StatsComponent {
  constructor(private api: ReservationService) {
    this.load();
  }

  // Filters (default last 30 days)
  betriebId = signal(1);
  from = signal(this.toDateInput(new Date(Date.now() - 29 * 86400000)));
  to = signal(this.toDateInput(new Date()));

  sortBy = signal<'res_desc' | 'res_asc' | 'avg_desc' | 'avg_asc'>('res_desc');

  weekdays = signal<any[]>([]);
  buckets = signal<any[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  // Chart state
  lineData: ChartConfiguration<'line'>['data'] = { labels: [], datasets: [] };
  barData: ChartConfiguration<'bar'>['data'] = { labels: [], datasets: [] };

  lineOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
  };
  barOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
  };

  // bridge properties for template
  get bid() {
    return this.betriebId();
  }
  set bid(val: number) {
    this.betriebId.set(val);
  }

  get from_() {
    return this.from();
  }
  set from_(val: string) {
    this.from.set(val);
  }

  get to_() {
    return this.to();
  }
  set to_(val: string) {
    this.to.set(val);
  }

  sortedWeekdays = computed(() => {
    const arr = [...this.weekdays()];
    switch (this.sortBy()) {
      case 'res_desc':
        return arr.sort((a, b) => b.reservationCount - a.reservationCount);
      case 'res_asc':
        return arr.sort((a, b) => a.reservationCount - b.reservationCount);
      case 'avg_desc':
        return arr.sort((a, b) => b.avgGroupSize - a.avgGroupSize);
      case 'avg_asc':
        return arr.sort((a, b) => a.avgGroupSize - b.avgGroupSize);
      default:
        return arr;
    }
  });

  onSortChange(v: string) {
    this.sortBy.set(v as any);
  }

  load() {
    this.loading.set(true);
    this.error.set(null);
    this.api.overview(this.betriebId(), this.from(), this.to()).subscribe({
      next: (res) => {
        this.weekdays.set(res.weekdays);
        this.buckets.set(res.buckets);
        this.buildCharts();
        this.loading.set(false);
      },
      error: (e) => {
        this.error.set(e?.message ?? 'Failed to load');
        this.loading.set(false);
      },
    });
  }

  private buildCharts() {
    const labels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const byDay = new Map<number, { count: number; avg: number }>();
    this.weekdays().forEach((w) =>
      byDay.set(Number(w.weekday), {
        count: Number(w.reservationCount),
        avg: Number(w.avgGroupSize),
      })
    );

    const counts = labels.map((_, i) => byDay.get(i)?.count ?? 0);
    const avgs = labels.map((_, i) => byDay.get(i)?.avg ?? 0);

    this.lineData = {
      labels,
      datasets: [
        { label: 'Reservations', data: counts },
        { label: 'Avg Group Size', data: avgs, yAxisID: 'y1' as any },
      ],
    };

    // Group-size buckets stacked bars
    const bucketsByDay: Record<string, number[]> = {
      '1-2': [],
      '3-4': [],
      '5-6': [],
      '7-8': [],
      '9+': [],
    };
    for (let i = 0; i < 7; i++) {
      const dayRows = this.buckets().filter((b) => Number(b.weekday) === i);
      const map = new Map(dayRows.map((r: any) => [r.bucket, Number(r.count)]));
      for (const key of Object.keys(bucketsByDay)) {
        bucketsByDay[key].push(map.get(key) ?? 0);
      }
    }

    this.barData = {
      labels,
      datasets: Object.entries(bucketsByDay).map(([k, v]) => ({
        label: k,
        data: v,
        stack: 'sizes',
      })),
    };
  }

  toDateInput(d: Date) {
    return d.toISOString().slice(0, 10);
  }
}
