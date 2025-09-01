// Home page component
function renderHomePage() {
  const mainContent = document.getElementById('mainContent');
  
  mainContent.innerHTML = `
    <div class="home-page">
      <!-- Hero Section -->
      <section class="hero-section">
        <div class="hero-content">
          <h1 class="hero-title">Master Your Code, One Problem at a Time.</h1>
          <p class="hero-subtitle">
            Dive into a vast collection of data structures, algorithms, and
            fundamental study topics to ace your next technical interview.
          </p>
          <button class="cta-button" onclick="scrollToLearningPaths()">
            Explore Topics
          </button>
        </div>
      </section>

      <!-- Learning Paths Section -->
      <section class="learning-paths-section" id="learningPaths">
        <h2 class="section-title">Core Learning Paths</h2>
        <div class="learning-paths-grid">
          <!-- Data Structures Card -->
          <div class="learning-path-card" onclick="navigateTo('/data-structures')">
            <div class="card-icon">💾</div>
            <h3 class="card-title">Data Structures</h3>
            <p class="card-description">
              Fundamental building blocks for organizing data efficiently.
            </p>
            <div class="card-stats">
              <span class="stat-item">${problems.dataStructures.problems.length} Problems</span>
              <span class="stat-item">Easy to Hard</span>
            </div>
          </div>

          <!-- Algorithms Card -->
          <div class="learning-path-card" onclick="navigateTo('/algorithms')">
            <div class="card-icon">⚡</div>
            <h3 class="card-title">Algorithms</h3>
            <p class="card-description">
              Learn systematic approaches to solve complex computational problems.
            </p>
            <div class="card-stats">
              <span class="stat-item">${problems.algorithms.problems.length} Problems</span>
              <span class="stat-item">Easy to Hard</span>
            </div>
          </div>

          <!-- Study Topics Card -->
          <div class="learning-path-card" onclick="navigateTo('/study-topics')">
            <div class="card-icon">🎯</div>
            <h3 class="card-title">Study Topics</h3>
            <p class="card-description">
              Explore additional concepts like OOP, databases, and operating systems.
            </p>
            <div class="card-stats">
              <span class="stat-item">${problems.studyTopics.problems.length} Problems</span>
              <span class="stat-item">Medium to Hard</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="features-section">
        <h2 class="section-title">Why Choose Java Code Master?</h2>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">🤖</div>
            <h3 class="feature-title">AI-Powered Assistance</h3>
            <p class="feature-description">
              Get intelligent code reviews, suggestions, and test generation using Google Gemini AI.
            </p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">⚡</div>
            <h3 class="feature-title">Real Java Execution</h3>
            <p class="feature-description">
              Compile and run your Java code directly in the browser with real-time feedback.
            </p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">📚</div>
            <h3 class="feature-title">Structured Learning</h3>
            <p class="feature-description">
              Follow curated learning paths designed to build your coding skills systematically.
            </p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">💡</div>
            <h3 class="feature-title">Smart Hints & Patterns</h3>
            <p class="feature-description">
              Learn problem-solving patterns and get contextual hints to guide your thinking.
            </p>
          </div>
        </div>
      </section>

      <!-- Getting Started Section -->
      <section class="getting-started-section">
        <div class="getting-started-content">
          <h2 class="section-title">Ready to Start Coding?</h2>
          <p class="section-subtitle">
            Choose a learning path that matches your goals and begin your journey to coding mastery.
          </p>
          <div class="cta-buttons">
            <button class="btn primary" onclick="navigateTo('/data-structures')">
              Start with Data Structures
            </button>
            <button class="btn secondary" onclick="navigateTo('/editor')">
              Go to Editor
            </button>
          </div>
        </div>
      </section>
    </div>
  `;
  
  updateActiveNavLink('/');
}

// Smooth scroll to learning paths section
function scrollToLearningPaths() {
  const element = document.getElementById('learningPaths');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

// Update active navigation link
function updateActiveNavLink(currentPath) {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === `#${currentPath}`) {
      link.classList.add('active');
    }
  });
}