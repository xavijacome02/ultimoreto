import { Injectable } from '@angular/core';
import { Invoice } from '../model/Invoice';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {

  private apiUrl = 'http://localhost:3000/api'; // URL base del backend

  constructor(private http: HttpClient) { }

  // Obtener datos de factura
  getInvoice(): Observable<Invoice> {
    console.log('InvoiceService: solicitando datos del backend...');
    return this.http.get<Invoice>(`${this.apiUrl}/invoice`);
  }

  // Verificar estado del backend
  checkBackendHealth(): Observable<any> {
    console.log('InvoiceService: verificando salud del backend...');
    return this.http.get(`${this.apiUrl}/health`);
  }
}
