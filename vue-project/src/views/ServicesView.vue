<script setup lang="ts">
import { services } from '../data/services'
</script>

<template>
  <main class="services">
    <section class="services-header">
      <div class="container">
        <h1>Our Services</h1>
        <p>Comprehensive property development and construction solutions</p>
      </div>
    </section>

    <section class="services-content">
      <div class="container">
        <div class="services-grid">
          <div v-for="service in services" :key="service.id" class="service-card">
            <div class="service-icon">{{ service.icon }}</div>
            <h3>{{ service.title }}</h3>
            <p>{{ service.description }}</p>
            <a href="#contact" class="learn-more">Learn More →</a>
          </div>
        </div>
      </div>
    </section>

    <section class="why-choose-us">
      <div class="container">
        <h2>Why Choose Us?</h2>
        <div class="features">
          <div class="feature">
            <div class="feature-number">15+</div>
            <p>Years of Experience</p>
          </div>
          <div class="feature">
            <div class="feature-number">50+</div>
            <p>Completed Projects</p>
          </div>
          <div class="feature">
            <div class="feature-number">100%</div>
            <p>Client Satisfaction</p>
          </div>
          <div class="feature">
            <div class="feature-number">$500M+</div>
            <p>Projects Delivered</p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.services {
  min-height: 100vh;
  background: #f8f9fa;
}

.services-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  text-align: center;
}

.services-header h1 {
  font-size: 2.5rem;
  margin: 0 0 1rem;
  font-weight: 700;
}

.services-header p {
  font-size: 1.1rem;
  margin: 0;
  opacity: 0.9;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.services-content {
  padding: 4rem 2rem;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.service-card {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.service-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.15);
}

.service-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.service-card h3 {
  font-size: 1.35rem;
  margin: 1rem 0;
  color: #333;
}

.service-card p {
  color: #666;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.learn-more {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.learn-more:hover {
  color: #764ba2;
}

.why-choose-us {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
}

.why-choose-us h2 {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 3rem;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
}

.feature {
  text-align: center;
}

.feature-number {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.feature p {
  font-size: 1rem;
  opacity: 0.9;
}
</style>
