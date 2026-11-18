import { RouterLink } from '@angular/router';
import { Component } from '@angular/core';
interface Facility {
  id: number;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
}
@Component({
  selector: 'app-center',
  imports:[RouterLink],
  templateUrl: './center.html',
  styleUrl: './center.css',
})
export class Center {
  selectedFacility: Facility | null = null;
  facilities: Facility[] = [
    {
      id: 1,
      icon: 'fa-solid fa-couch',
      title: 'الاستقبال والانتظار',
      subtitle: 'RECEPTION AREA',
      description: 'مساحة منظمة لاستقبال المرضى والزوار وتوفير تجربة انتظار مريحة.',
      details: ['تنظيم مساحة الاستقبال', 'الاهتمام براحة الزوار', 'بيئة مناسبة لاستقبال المرضى'],
    },
    {
      id: 2,
      icon: 'fa-solid fa-user-doctor',
      title: 'غرف الكشف',
      subtitle: 'MEDICAL CONSULTATION',
      description: 'مساحات مخصصة للكشف والتقييم الطبي مع مراعاة الخصوصية وراحة المريض.',
      details: ['خصوصية أثناء الكشف', 'مساحات مخصصة للتقييم الطبي', 'تنظيم بيئة العمل الطبي'],
    },
    {
      id: 3,
      icon: 'fa-solid fa-person-walking',
      title: 'مساحات العلاج والتأهيل',
      subtitle: 'CARE & REHABILITATION',
      description: 'مساحات مهيأة لدعم جلسات العلاج والتأهيل وفق طبيعة الخدمات المقدمة.',
      details: ['مساحات مرنة للاستخدام', 'بيئة مناسبة لجلسات التأهيل', 'الاهتمام براحة المريض'],
    },
    {
      id: 4,
      icon: 'fa-solid fa-stethoscope',
      title: 'التجهيزات الطبية',
      subtitle: 'MEDICAL EQUIPMENT',
      description: 'تنظيم التجهيزات والأدوات الطبية بما يتناسب مع طبيعة الخدمات المقدمة بالمركز.',
      details: ['تنظيم بيئة العمل', 'مراعاة النظافة', 'تجهيز المساحات حسب الاستخدام'],
    },
  ];
  openFacility(facility: Facility): void {
    this.selectedFacility = facility;
  }
  closeFacility(): void {
    this.selectedFacility = null;
  }
}
