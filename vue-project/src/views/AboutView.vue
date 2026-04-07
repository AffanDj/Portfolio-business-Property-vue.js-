<template>
  <main class="about">
    <!-- Header Section -->
    <section class="about-header">
      <div class="container">
        <h1>About Us</h1>
        <p>Leading property development with expertise and integrity</p>
      </div>
    </section>

    <!-- Company Story -->
    <section class="company-story">
      <div class="container">
        <h2>Our Story</h2>
        <p>
          With over 15 years of experience in property development and construction, we've established ourselves as trusted leaders in the industry. Our journey began with a simple mission: to deliver exceptional development projects that exceed client expectations.
        </p>
        <p>
          From small residential projects to large-scale commercial developments, we've built a reputation for reliability, quality, and innovation. Our leadership team brings decades of combined experience in all aspects of property development, ensuring every project is executed to the highest standards.
        </p>
      </div>
    </section>

    <!-- Team Section -->
    <section class="team-section">
      <div class="container">
        <h2>Our Leadership Team</h2>
        <div class="team-grid">
          <div class="team-member">
            <div class="member-avatar">👤</div>
            <h3>Project Lead</h3>
            <p class="role">Chief Development Officer</p>
            <p>20+ years of experience leading major property developments across residential and commercial sectors.</p>
          </div>
          <div class="team-member">
            <div class="member-avatar">👤</div>
            <h3>Operations Manager</h3>
            <p class="role">Senior Project Manager</p>
            <p>Expert in project coordination, budget management, and ensuring timely delivery of complex projects.</p>
          </div>
          <div class="team-member">
            <div class="member-avatar">👤</div>
            <h3>Quality Director</h3>
            <p class="role">Quality Assurance Lead</p>
            <p>Ensures every aspect of our projects meets and exceeds industry standards and client specifications.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="values-section">
      <div class="container">
        <h2>Our Core Values</h2>
        <div class="values-grid">
          <div class="value-card">
            <h3>Excellence</h3>
            <p>We pursue excellence in every project, from planning to completion, ensuring superior quality in all deliverables.</p>
          </div>
          <div class="value-card">
            <h3>Integrity</h3>
            <p>We operate with complete transparency and honesty, keeping our commitments and walking our talk.</p>
          </div>
          <div class="value-card">
            <h3>Innovation</h3>
            <p>We embrace new technologies and methodologies to deliver modern, sustainable property solutions.</p>
          </div>
          <div class="value-card">
            <h3>Collaboration</h3>
            <p>We work closely with clients, architects, and contractors to ensure seamless project execution.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section">
      <div class="container">
        <div class="stat">
          <div class="stat-number">15+</div>
          <div class="stat-label">Years in Business</div>
        </div>
        <div class="stat">
          <div class="stat-number">50+</div>
          <div class="stat-label">Projects Completed</div>
        </div>
        <div class="stat">
          <div class="stat-number">$500M+</div>
          <div class="stat-label">Development Value</div>
        </div>
        <div class="stat">
          <div class="stat-number">100%</div>
          <div class="stat-label">Client Satisfaction</div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.about {
  min-height: 100vh;
  background: #f8f9fa;
}

.about-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  text-align: center;
}

.about-header h1 {
  font-size: 2.5rem;
  margin: 0 0 1rem;
  font-weight: 700;
}

.about-header p {
  font-size: 1.1rem;
  margin: 0;
  opacity: 0.9;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.company-story {
  padding: 4rem 2rem;
  background: white;
}

.company-story h2 {
  font-size: 2rem;
  margin-bottom: 1.5rem;
  color: #333;
}

.company-story p {
  font-size: 1rem;
  line-height: 1.8;
  color: #666;
  margin-bottom: 1.5rem;
}

.team-section {
  padding: 4rem 2rem;
}

.team-section h2 {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 3rem;
  color: #333;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.team-member {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.team-member:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.member-avatar {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.team-member h3 {
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: #333;
}

.member-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
}

.role {
  color: #667eea;
  font-weight: 600;
  margin: 0 0 1rem;
}

.team-member p {
  color: #666;
  font-size: 0.9rem;
  line-height: 1.6;
}

.values-section {
  padding: 4rem 2rem;
  background: white;
}

.values-section h2 {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 3rem;
  color: #333;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.value-card {
  background: #f8f9fa;
  padding: 2rem;
  border-radius: 10px;
  border-left: 4px solid #667eea;
}

.value-card h3 {
  font-size: 1.2rem;
  margin-bottom: 1rem;
  color: #333;
}

.value-card p {
  color: #666;
  line-height: 1.6;
}

.stats-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  text-align: center;
}

.stat {
  padding: 1rem;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 0.95rem;
  opacity: 0.9;
}
</style>
