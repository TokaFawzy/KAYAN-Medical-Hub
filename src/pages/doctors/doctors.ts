
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface Doctor {
  name: string;
  specialty: string;
  category: string;
}

@Component({
  selector: 'app-doctors',
  imports: [RouterLink, FormsModule],
  templateUrl: './doctors.html',
  styleUrl: './doctors.css',
})
export class Doctors {
  searchText = '';
  selectedCategory = 'all';

  categories = [
    { id: 'all', name: 'جميع الأطباء' },
    { id: 'examinations', name: 'أطباء الكشوفات' },
    { id: 'sessions', name: 'أطباء الجلسات' },
    { id: 'nutrition', name: 'أطباء التغذية' }
  ];

  doctors: Doctor[] = [
    {
      name: 'د. حسام حسن ابو عيطة',
      specialty:'أخصائى أمراض العمود الفقرى وخشونة الركبة وأمراض الكتف',
      category: 'examinations',
    },
    {
      name: 'د. عمرو عزام',
      specialty: ' أستشارى المخ والأعصاب والعمود فقري',
      category: 'examinations',
    },
    {
      name: 'د. محمد عبدالفتاح صدقة',
      specialty: 'استشاري عظام',
      category: 'examinations',
    },
    {
      name: 'د. آية',
      specialty: 'أخصائي جلسات',
      category: 'sessions',
    },
    {
      name: 'د. أسماء',
      specialty: 'أخصائي جلسات',
      category: 'sessions',
    },
    {
      name: 'د. كريم',
      specialty: 'أخصائي جلسات',
      category: 'sessions',
    },
    {
      name: 'د. أحمد ذكى',
      specialty: 'أخصائي جلسات',
      category: 'sessions',
    },
    {
      name: 'د. إسراء ',
      specialty: 'أخصائي جلسات',
      category: 'sessions',
    },
    {
      name: 'د. دنيا',
      specialty: 'التغذية العلاجية',
      category: 'nutrition',
    },
    {
      name: 'د. سهيلة',
      specialty: 'التغذية العلاجية',
      category: 'nutrition',
    },
    {
      name: 'د. رنا',
      specialty: 'التغذية العلاجية',
      category: 'nutrition',
    },
    {
      name: 'د. حبيبة',
      specialty: 'التغذية العلاجية',
      category: 'nutrition',
    }
  ];

  get filteredDoctors(): Doctor[] {
    const search = this.searchText.trim().toLowerCase();

    return this.doctors.filter(doctor => {
      const matchesCategory =
        this.selectedCategory === 'all' ||
        doctor.category === this.selectedCategory;

      const searchableText = [
        doctor.name,
        doctor.specialty,
      ].join(' ').toLowerCase();

      return matchesCategory && searchableText.includes(search);
    });
  }

  get visibleGroups() {
    const groups = [
      { id: 'examinations', title: 'أطباء الكشوفات', description: 'الأطباء المختصون بالكشف والتقييم الطبي.' },
      { id: 'sessions', title: 'أطباء الجلسات', description: 'فريق الجلسات والتأهيل حسب الفروع المتاحة.' },
      { id: 'nutrition', title: 'أطباء التغذية', description: 'متخصصو التغذية العلاجية.' }
    ];

    return groups
      .filter(group => this.selectedCategory === 'all' || this.selectedCategory === group.id)
      .map(group => ({
        ...group,
        doctors: this.filteredDoctors.filter(doctor => doctor.category === group.id)
      }))
      .filter(group => group.doctors.length > 0);
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
  }
}
