import { Component, Input } from '@angular/core';

import { InvoiceItemview} from "../invoice-item/invoice-item";
import { InvoiceItem } from '../../model/InvoiceItem';

@Component({
  selector: 'invoice-detail-view',
  imports: [InvoiceItemview],
  templateUrl: './invoice-detail-view.html',
})
export class InvoiceDetailView {
  @Input() items!: InvoiceItem[];
}