import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WorkExperienceService } from '../services/work-experience-service/work-experience.service';
import { WorkExperience } from '../models/WorkExperience/workExperience';

@Component({
  selector: 'app-work-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './work-experience.component.html',
  styleUrl: './work-experience.component.css'
})
export class WorkExperienceComponent {
  experiencias: any[] = [];
  workExperience: WorkExperience=new WorkExperience();
constructor(public workExperienceService: WorkExperienceService) {
  console.log(this.workExperienceService.accesoExperienciaLaboral);
  this.workExperienceService.getWorkExperience().subscribe({
      next: (data) => {
        this.experiencias = data.map(item => {
          const start: any = item.startDate;
          const end: any = item.endDate;
          return {
            ...item,
            // Convertimos la fecha de inicio
            startDate: (start && typeof start.toDate === 'function') ? start.toDate() : (start ? new Date(start) : null),
            endDate: (end && typeof end.toDate === 'function') ? end.toDate() : (end ? new Date(end) : null)
          };
        });
        console.log('Datos de experiencia:', this.experiencias);
        // Si hay datos, tomamos el primero 
        if (data && data.length > 0) {
          
          this.workExperience = data[0];
          console.log('Work Experience cargado:', this.workExperience);
        }else
        {
          console.warn('No se encontraron datos de experiencia laboral en Firebase.');
        }
      },
      error: (err) => {
        console.error('Error al cargar los datos:', err);
      }
    });
}}
