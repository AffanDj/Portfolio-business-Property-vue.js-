export interface Project {
  id: number
  title: string
  description: string
  category: 'residential' | 'commercial' | 'renovation' | 'development'
  location: string
  completionDate: string
  images: string[]
  details: string
}

export interface Service {
  id: number
  title: string
  description: string
  icon: string
}

export interface Testimonial {
  id: number
  name: string
  role: string
  text: string
  image: string
}
