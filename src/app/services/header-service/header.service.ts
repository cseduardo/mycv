import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, addDoc } from '@angular/fire/firestore';
import { Header } from '../../models/Header/header';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class HeaderService {
  public accesoHeader: string = "Header Service running...";
  private dbPath: string = '/header';
  // Inyectamos Firestore de forma moderna
  private firestore: Firestore = inject(Firestore);
  constructor() {
  }
  // Retornamos un Observable con un arreglo de tus Headers
  getHeader(): Observable<Header[]> {
    const headerRef = collection(this.firestore, this.dbPath);
    // El { idField: 'id' } hace mágicamente lo mismo que todo el código ".snapshotChanges().pipe(map(...))" de tu tutorial
    return collectionData(headerRef, { idField: 'id' }) as Observable<Header[]>;
  }
}
