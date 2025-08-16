import { Component, Input } from '@angular/core';
import { Customers } from '../../model/Customers';

@Component({
  selector: 'customer-view',
  imports: [],
  templateUrl: './customers-view.html',
})
export class CustomerView {
  @Input() customer!: Customers;
}