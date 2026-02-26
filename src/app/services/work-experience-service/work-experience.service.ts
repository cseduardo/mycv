import { Injectable,inject } from '@angular/core';
import { Firestore, collection, collectionData, addDoc } from '@angular/fire/firestore';
import { WorkExperience } from '../../models/WorkExperience/workExperience';
import { Observable } from 'rxjs'; 

@Injectable({
  providedIn: 'root'
})
export class WorkExperienceService {
  accesoExperienciaLaboral: string = "Work Experience Service running...";
  private dbPath: string = '/workexperience';
  // Inyectamos Firestore de forma moderna
  private firestore: Firestore = inject(Firestore);
  constructor() { }
  getWorkExperience(): Observable<WorkExperience[]> {
    const workExperienceRef = collection(this.firestore, this.dbPath);
    // El { idField: 'id' } hace mágicamente lo mismo que todo el código ".snapshotChanges().pipe(map(...))" de tu tutorial
    return collectionData(workExperienceRef, { idField: 'id' }) as Observable<WorkExperience[]>;
  }
}
