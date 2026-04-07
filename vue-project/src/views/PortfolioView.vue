<script setup lang="ts">
import { ref, computed } from 'vue'
import { projects } from '../data/projects'
import type { Project } from '../types'

const selectedCategory = ref<string>('all')
const selectedProject = ref<Project | null>(null)
const showModal = ref(false)

const filteredProjects = computed(() => {
  if (selectedCategory.value === 'all') {
    return projects
  }
  return projects.filter(p => p.category === selectedCategory.value)
})

const openProjectModal = (project: Project) => {
  selectedProject.value = project
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  selectedProject.value = null
}
</script>

<template>
  <main class="portfolio">
    <section class="portfolio-header">
      <div class="container">
        <h1>Our Portfolio</h1>
        <p>Showcasing our finest property development and construction projects</p>
      </div>
    </section>

    <section class="portfolio-content">
      <div class="container">
        <!-- Filter Buttons -->
        <div class="filter-buttons">
          <button
            v-for="category in ['all', 'residential', 'commercial', 'renovation', 'development']"
            :key="category"
            :class="['filter-btn', { active: selectedCategory === category }]"
            @click="selectedCategory = category"
          >
            {{ category.charAt(0).toUpperCase() + category.slice(1) }}
          </button>
        </div>

        <!-- Projects Grid -->
        <div class="projects-grid">
          <div
            v-for="project in filteredProjects"
            :key="project.id"
            class="project-card"
            @click="openProjectModal(project)"
          >
            <div class="project-image">
              <img :src="project.images[0]" :alt="project.title" />
              <div class="project-overlay">
                <div class="overlay-content">
                  <button class="view-btn">View Details</button>
                  <div class="project-quick-info">
                    <span class="quick-category">{{ project.category }}</span>
                    <span class="quick-location">📍 {{ project.location }}</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="project-info">
              <span class="category-badge">{{ project.category }}</span>
              <h3>{{ project.title }}</h3>
              <p>{{ project.description }}</p>
              <div class="project-meta">
                <span>📍 {{ project.location }}</span>
                <span>📅 {{ project.completionDate }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Project Modal -->
        <div v-if="showModal" class="modal-overlay" @click="closeModal">
          <div class="modal-content" @click.stop>
            <button class="close-btn" @click="closeModal">&times;</button>
            <div v-if="selectedProject" class="modal-body">
              <div class="modal-header">
                <h2>{{ selectedProject.title }}</h2>
                <span class="modal-category">{{ selectedProject.category }}</span>
              </div>

              <div class="modal-gallery">
                <img :src="selectedProject.images[0]" :alt="selectedProject.title" />
              </div>

              <div class="modal-details">
                <div class="detail-row">
                  <strong>Location:</strong> {{ selectedProject.location }}
                </div>
                <div class="detail-row">
                  <strong>Completion:</strong> {{ selectedProject.completionDate }}
                </div>
                <div class="detail-row">
                  <strong>Description:</strong>
                </div>
                <p class="project-description">{{ selectedProject.details }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.portfolio {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.portfolio-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  text-align: center;
}

.portfolio-header h1 {
  font-size: 2.5rem;
  margin: 0 0 1rem;
  font-weight: 700;
}

.portfolio-header p {
  font-size: 1.1rem;
  margin: 0;
  opacity: 0.9;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.portfolio-content {
  padding: 4rem 2rem;
}

.filter-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 0.75rem 1.5rem;
  border: 2px solid #667eea;
  background: white;
  color: #667eea;
  border-radius: 25px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.filter-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  transition: left 0.3s ease;
  z-index: -1;
}

.filter-btn:hover::before,
.filter-btn.active::before {
  left: 0;
}

.filter-btn:hover,
.filter-btn.active {
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
}

.project-card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  cursor: pointer;
  position: relative;
}

.project-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
}

.project-image {
  position: relative;
  height: 250px;
  overflow: hidden;
  background: #e0e0e0;
}

.project-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.project-card:hover .project-image img {
  transform: scale(1.1);
}

.project-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.95) 0%, rgba(118, 75, 162, 0.95) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.4s ease;
  transform: translateY(20px);
  padding: 2rem;
  text-align: center;
}

.project-card:hover .project-overlay {
  opacity: 1;
  transform: translateY(0);
}

.overlay-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
}

.view-btn {
  padding: 0.75rem 2rem;
  background: white;
  color: #667eea;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  min-width: 120px;
}

.view-btn:hover {
  background: #667eea;
  color: white;
  transform: scale(1.05);
}

.project-quick-info {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: center;
}

.quick-category {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  backdrop-filter: blur(10px);
}

.quick-location {
  color: white;
  font-size: 0.8rem;
  opacity: 0.9;
}

.project-info {
  padding: 1.5rem;
}

.category-badge {
  display: inline-block;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  margin-bottom: 0.75rem;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
}

.project-info h3 {
  margin: 0.75rem 0;
  font-size: 1.25rem;
  color: #333;
  font-weight: 600;
}

.project-info p {
  color: #666;
  font-size: 0.9rem;
  margin: 0.75rem 0;
  line-height: 1.5;
}

.project-meta {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  font-size: 0.85rem;
  color: #999;
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.modal-content {
  background: white;
  border-radius: 15px;
  max-width: 800px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  animation: slideIn 0.3s ease;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.close-btn {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #666;
  z-index: 1001;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.close-btn:hover {
  background: #f0f0f0;
  color: #333;
}

.modal-body {
  padding: 2rem;
}

.modal-header {
  margin-bottom: 2rem;
  text-align: center;
}

.modal-header h2 {
  font-size: 2rem;
  color: #333;
  margin-bottom: 0.5rem;
}

.modal-category {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0.25rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
}

.modal-gallery {
  margin-bottom: 2rem;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.modal-gallery img {
  width: 100%;
  height: 300px;
  object-fit: cover;
}

.modal-details {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 10px;
}

.detail-row {
  margin-bottom: 1rem;
  font-size: 1rem;
}

.detail-row strong {
  color: #333;
  display: inline-block;
  min-width: 100px;
}

.project-description {
  margin-top: 0.5rem;
  line-height: 1.6;
  color: #555;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(-20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@media (max-width: 768px) {
  .portfolio-header h1 {
    font-size: 2rem;
  }

  .projects-grid {
    grid-template-columns: 1fr;
  }

  .modal-content {
    width: 95%;
    margin: 1rem;
  }

  .modal-gallery img {
    height: 200px;
  }
}
</style>
