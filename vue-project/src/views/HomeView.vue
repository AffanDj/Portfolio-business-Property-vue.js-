<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <main class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1>Building Tomorrow's Properties Today</h1>
        <p>Expert development and construction services for residential and commercial projects</p>
        <div class="hero-buttons">
          <RouterLink to="/portfolio" class="btn btn-primary">View Our Portfolio</RouterLink>
          <RouterLink to="/contact" class="btn btn-secondary">Get Started</RouterLink>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features">
      <div class="container">
        <h2>Why Partner With Us?</h2>
        <div class="features-grid">
          <div class="feature-box">
            <div class="feature-title">🏗️ Expert Leadership</div>
            <p>Experienced contractor leading all major property developments with precision and innovation</p>
          </div>
          <div class="feature-box">
            <div class="feature-title">⏱️ On-Time Delivery</div>
            <p>Consistently deliver projects within schedule and budget through expert project management</p>
          </div>
          <div class="feature-box">
            <div class="feature-title">✅ Quality Assured</div>
            <p>Rigorous quality control and inspections ensure excellence in every project phase</p>
          </div>
          <div class="feature-box">
            <div class="feature-title">🤝 Client Focused</div>
            <p>Your vision is our mission - we collaborate closely to bring your property dreams to life</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Recent Projects Preview -->
    <section class="recent-projects">
      <div class="container">
        <h2>Featured Projects</h2>
        <p class="section-subtitle">Showcase of our latest completed developments</p>
        <div class="projects-preview">
          <div class="project-preview-card">
            <div class="project-preview-image">
              <img src="https://via.placeholder.com/400x300?text=Downtown+Complex" alt="Downtown Complex" />
            </div>
            <h3>Modern Downtown Residential</h3>
            <p>50-unit luxury development with contemporary design and sustainable features</p>
          </div>
          <div class="project-preview-card">
            <div class="project-preview-image">
              <img src="https://via.placeholder.com/400x300?text=Tech+Park" alt="Tech Park" />
            </div>
            <h3>Tech Park Office Complex</h3>
            <p>State-of-the-art commercial space with green building certifications</p>
          </div>
          <div class="project-preview-card">
            <div class="project-preview-image">
              <img src="https://via.placeholder.com/400x300?text=Heritage+Building" alt="Heritage Building" />
            </div>
            <h3>Heritage Building Renovation</h3>
            <p>Historic restoration blending architectural character with modern amenities</p>
          </div>
        </div>
        <div class="view-all">
          <RouterLink to="/portfolio" class="btn btn-primary">View All Projects →</RouterLink>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <h2>Ready to Start Your Next Project?</h2>
        <p>Let's discuss your property development needs and how we can help bring your vision to life</p>
        <RouterLink to="/contact" class="btn btn-light">Contact Us Today</RouterLink>
      </div>
    </section>
  </main>
</template>

<style scoped>
.home {
  min-height: 100vh;
}

.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 8rem 2rem;
  text-align: center;
  min-height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="white" opacity="0.1"/><circle cx="75" cy="75" r="1" fill="white" opacity="0.1"/><circle cx="50" cy="10" r="0.5" fill="white" opacity="0.05"/><circle cx="10" cy="50" r="0.5" fill="white" opacity="0.05"/><circle cx="90" cy="30" r="0.5" fill="white" opacity="0.05"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
  opacity: 0.1;
}

.hero-content {
  position: relative;
  z-index: 1;
  animation: fadeInUp 1s ease;
}

.hero-content h1 {
  font-size: 3.5rem;
  margin-bottom: 1rem;
  font-weight: 800;
  line-height: 1.1;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.hero-content p {
  font-size: 1.4rem;
  margin-bottom: 2.5rem;
  opacity: 0.95;
  font-weight: 300;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
}

.hero-buttons {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 1.2rem 2.5rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  display: inline-block;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.1) 100%);
  transition: left 0.4s ease;
}

.btn:hover::before {
  left: 100%;
}

.btn-primary {
  background: white;
  color: #667eea;
  border: 2px solid white;
}

.btn-primary:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 8px 25px rgba(255, 255, 255, 0.3);
}

.btn-secondary {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.btn-secondary:hover {
  background: white;
  color: #667eea;
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 8px 25px rgba(255, 255, 255, 0.3);
}

.btn-light {
  background: white;
  color: #667eea;
  border: 2px solid white;
}

.btn-light:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 8px 25px rgba(255, 255, 255, 0.3);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.features {
  padding: 4rem 2rem;
  background: #f8f9fa;
}

.features h2 {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 3rem;
  color: #333;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.feature-box {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  text-align: center;
  border: 1px solid rgba(102, 126, 234, 0.1);
}

.feature-box:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 12px 40px rgba(102, 126, 234, 0.15);
  border-color: rgba(102, 126, 234, 0.2);
}

.feature-title {
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #333;
}

.feature-box p {
  color: #666;
  line-height: 1.6;
}

.recent-projects {
  padding: 4rem 2rem;
  background: white;
}

.recent-projects h2 {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 0.5rem;
  color: #333;
}

.section-subtitle {
  text-align: center;
  color: #999;
  margin-bottom: 3rem;
  font-size: 1rem;
}

.projects-preview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.project-preview-card {
  background: #f8f9fa;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  border: 1px solid rgba(102, 126, 234, 0.1);
}

.project-preview-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 12px 40px rgba(102, 126, 234, 0.15);
  border-color: rgba(102, 126, 234, 0.2);
}

.project-preview-image {
  height: 200px;
  overflow: hidden;
  background: #e0e0e0;
}

.project-preview-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.project-preview-card:hover .project-preview-image img {
  transform: scale(1.1);
}

.project-preview-card h3 {
  padding: 1.5rem 1.5rem 0.5rem;
  color: #333;
  font-size: 1.1rem;
}

.project-preview-card p {
  padding: 0 1.5rem 1.5rem;
  color: #666;
  font-size: 0.9rem;
  line-height: 1.5;
}

.view-all {
  text-align: center;
}

.cta-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  text-align: center;
}

.cta-section h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.cta-section p {
  font-size: 1.1rem;
  margin-bottom: 2rem;
  opacity: 0.95;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 2.5rem;
  }

  .hero-content p {
    font-size: 1.1rem;
  }

  .hero-buttons {
    flex-direction: column;
  }

  .btn {
    width: 100%;
    max-width: 300px;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  .projects-preview {
    grid-template-columns: 1fr;
  }
}
</style>

