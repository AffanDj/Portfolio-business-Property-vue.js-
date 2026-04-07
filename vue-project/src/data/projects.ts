import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 1,
    title: 'Modern Downtown Residential Complex',
    description: 'A stunning 50-unit luxury residential development in the heart of downtown',
    category: 'development',
    location: 'Downtown District',
    completionDate: '2023-06',
    images: ['/placeholder-1.jpg', '/placeholder-2.jpg', '/placeholder-3.jpg'],
    details:
      'Led the complete development of a modern residential complex featuring contemporary architecture, sustainable building practices, and state-of-the-art amenities. The project was completed on time and under budget.',
  },
  {
    id: 2,
    title: 'Heritage Building Renovation',
    description: 'Complete restoration and modernization of a historic 1920s commercial building',
    category: 'renovation',
    location: 'Historic Quarter',
    completionDate: '2023-03',
    images: ['/placeholder-4.jpg', '/placeholder-5.jpg'],
    details:
      'Skillfully renovated a heritage building while preserving its architectural character. Integrated modern utilities and amenities while maintaining historical integrity.',
  },
  {
    id: 3,
    title: 'Tech Park Office Complex',
    description: 'State-of-the-art commercial office space with green building certifications',
    category: 'commercial',
    location: 'Business District',
    completionDate: '2022-11',
    images: ['/placeholder-6.jpg', '/placeholder-7.jpg'],
    details:
      'Developed a cutting-edge office complex featuring flexible workspace, sustainability initiatives, and modern commercial amenities for tech companies.',
  },
  {
    id: 4,
    title: 'Riverside Family Homes',
    description: 'Exclusive residential community with 30 custom-built family homes',
    category: 'residential',
    location: 'Riverside',
    completionDate: '2022-08',
    images: ['/placeholder-8.jpg', '/placeholder-9.jpg'],
    details:
      'Constructed an upscale residential community featuring custom homes with premium finishes, modern design, and excellent access to community amenities.',
  },
]
