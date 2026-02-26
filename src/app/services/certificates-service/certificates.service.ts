import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CertificatesService {
  accesoCertificados: string = "Certificates Service running...";
  constructor() { }
}
