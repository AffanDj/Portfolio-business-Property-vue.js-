<script setup lang="ts">
import { ref } from 'vue'

const formData = ref({
  name: '',
  email: '',
  phone: '',
  projectType: 'residential',
  message: '',
})

const submitted = ref(false)

const handleSubmit = () => {
  console.log('Form submitted:', formData.value)
  submitted.value = true
  setTimeout(() => {
    submitted.value = false
    formData.value = {
      name: '',
      email: '',
      phone: '',
      projectType: 'residential',
      message: '',
    }
  }, 3000)
}
</script>

<template>
  <main class="contact">
    <section class="contact-header">
      <div class="container">
        <h1>Get In Touch</h1>
        <p>Let's discuss your next project</p>
      </div>
    </section>

    <section class="contact-content">
      <div class="container">
        <div class="contact-wrapper">
          <!-- Contact Info -->
          <div class="contact-info">
            <h2>Contact Information</h2>

            <div class="info-item">
              <div class="info-icon">📍</div>
              <div>
                <h3>Address</h3>
                <p>123 Development Street<br />City, State 12345</p>
              </div>
            </div>

            <div class="info-item">
              <div class="info-icon">📞</div>
              <div>
                <h3>Phone</h3>
                <p><a href="tel:+1234567890">+1 (234) 567-8900</a></p>
              </div>
            </div>

            <div class="info-item">
              <div class="info-icon">📧</div>
              <div>
                <h3>Email</h3>
                <p><a href="mailto:info@propertydeveloper.com">info@propertydeveloper.com</a></p>
              </div>
            </div>

            <div class="info-item">
              <div class="info-icon">🕒</div>
              <div>
                <h3>Office Hours</h3>
                <p>Monday - Friday: 9:00 AM - 6:00 PM<br />Saturday: 10:00 AM - 4:00 PM<br />Sunday: Closed</p>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="contact-form">
            <div v-if="submitted" class="success-message">
              ✓ Thank you! We'll get back to you soon.
            </div>

            <form @submit.prevent="handleSubmit" v-if="!submitted">
              <div class="form-group">
                <label for="name">Full Name *</label>
                <input
                  id="name"
                  v-model="formData.name"
                  type="text"
                  placeholder="Your Name"
                  required
                />
              </div>

              <div class="form-group">
                <label for="email">Email Address *</label>
                <input
                  id="email"
                  v-model="formData.email"
                  type="email"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div class="form-group">
                <label for="phone">Phone Number</label>
                <input
                  id="phone"
                  v-model="formData.phone"
                  type="tel"
                  placeholder="(123) 456-7890"
                />
              </div>

              <div class="form-group">
                <label for="projectType">Project Type *</label>
                <select id="projectType" v-model="formData.projectType" required>
                  <option value="residential">Residential Development</option>
                  <option value="commercial">Commercial Project</option>
                  <option value="renovation">Renovation/Restoration</option>
                  <option value="development">New Development</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div class="form-group">
                <label for="message">Message *</label>
                <textarea
                  id="message"
                  v-model="formData.message"
                  placeholder="Tell us about your project..."
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit" class="submit-btn">Send Inquiry</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.contact {
  min-height: 100vh;
  background: #f8f9fa;
}

.contact-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  text-align: center;
}

.contact-header h1 {
  font-size: 2.5rem;
  margin: 0 0 1rem;
  font-weight: 700;
}

.contact-header p {
  font-size: 1.1rem;
  margin: 0;
  opacity: 0.9;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.contact-content {
  padding: 4rem 2rem;
}

.contact-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
}

@media (max-width: 768px) {
  .contact-wrapper {
    grid-template-columns: 1fr;
  }
}

.contact-info h2 {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  color: #333;
}

.info-item {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.info-icon {
  font-size: 1.8rem;
  min-width: 40px;
}

.info-item h3 {
  margin: 0 0 0.5rem;
  color: #333;
  font-size: 1rem;
}

.info-item p {
  margin: 0;
  color: #666;
  line-height: 1.6;
}

.info-item a {
  color: #667eea;
  text-decoration: none;
}

.info-item a:hover {
  text-decoration: underline;
}

.contact-form {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.success-message {
  background: #4caf50;
  color: white;
  padding: 1.5rem;
  border-radius: 5px;
  text-align: center;
  font-weight: 600;
  font-size: 1.1rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #333;
  font-weight: 600;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-family: inherit;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.1);
}

.submit-btn {
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.submit-btn:active {
  transform: translateY(0);
}
</style>
