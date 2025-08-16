import { Component, Input, input } from '@angular/core';
import { Company } from '../../model/company';

@Component({
  selector: 'company-view',
  imports: [],
  templateUrl: './company-view.html',
  
})
export class CompanyView {
  @Input() company!:Company
}
