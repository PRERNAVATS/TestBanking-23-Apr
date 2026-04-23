import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { txns } from '../../bank';

@Component({
  selector: 'app-record-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './record-table.component.html',
  styleUrls: ['./record-table.component.css']
})
export class RecordTableComponent implements OnInit {

  transactions: any[] = [];
  filteredTransactions: any[] = [];

  selectedDate: string = '';

  ngOnInit(): void {

    // normalize type
    this.transactions = txns.map(txn => ({
      ...txn,
      type: this.getType(txn.type)
    }));

    this.filteredTransactions = [...this.transactions];
  }

  getType(type: any): string {
    if (type === 0) return 'Credit';
    if (type === 1) return 'Debit';
    return type;
  }

  filterByDate(): void {
    if (!this.selectedDate) return;

    this.filteredTransactions = this.transactions.filter(
      txn => txn.date === this.selectedDate
    );
  }

  sortByAmount(): void {
    this.filteredTransactions.sort((a, b) => a.amount - b.amount);
  }
}