import { Company } from "./company";
import { Customers } from "./Customers";
import { InvoiceItem } from "./InvoiceItem";

export class Invoicemodel {
    id?: string;
    company!: Company;
    customer!: Customers;
    items!: InvoiceItem[];
}