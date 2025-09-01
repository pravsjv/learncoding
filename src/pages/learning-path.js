// Learning path page component
function renderLearningPathPage(pathKey) {
  const mainContent = document.getElementById('mainContent');
  const pathData = problems[pathKey];
  
  if (!pathData) {
    mainContent.innerHTML = `
      <div class="error-page">
        <h2>Path not found</h2>
        <p>The requested learning path does not exist.</p>
        <button class="btn primary" onclick="navigateTo('/')">Go Home</button>
      </div>
    `;
    return;
  }

  const difficultyColors = {
    'Easy': 'success',
    'Medium': 'warning', 
    'Hard': 'danger'
  };

  mainContent.innerHTML = `
    <div class="learning-path-page">
      <!-- Path Header -->
      <div class="path-header">
        <div class="path-header-content">
          <button class="back-btn" onclick="navigateTo('/')">
            ← Back to Home
          </button>
          <div class="path-info">
            <div class="path-icon">${pathData.icon}</div>
            <div class="path-details">
              <h1 class="path-title">${pathData.title}</h1>
              <p class="path-description">${pathData.description}</p>
              <div class="path-stats">
                <span class="stat-badge">
                  <span class="stat-number">${pathData.problems.length}</span>
                  <span class="stat-label">Problems</span>
                </span>
                <span class="stat-badge">
                  <span class="stat-number">${getUniqueCategories(pathData.problems).length}</span>
                  <span class="stat-label">Categories</span>
                </span>
                <span class="stat-badge">
                  <span class="stat-number">${getDifficultyCount(pathData.problems, 'Easy')}</span>
                  <span class="stat-label">Easy</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Problems List -->
      <div class="problems-container">
        <div class="problems-header">
          <h2>Problems</h2>
          <div class="filter-options">
            <select class="difficulty-filter" onchange="filterProblems('${pathKey}', this.value)">
              <option value="all">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>
        
        <div class="problems-list" id="problemsList">
          ${pathData.problems.map(problem => `
            <div class="problem-card" data-difficulty="${problem.difficulty}" onclick="navigateTo('/problem/${problem.id}')">
              <div class="problem-header">
                <h3 class="problem-title">${problem.title}</h3>
                <span class="difficulty-badge ${difficultyColors[problem.difficulty]}">${problem.difficulty}</span>
              </div>
              <div class="problem-meta">
                <span class="category-tag">${problem.category}</span>
                <span class="patterns-info">${problem.patterns.length} patterns</span>
              </div>
              <div class="problem-preview">
                ${problem.description.substring(0, 150)}...
              </div>
              <div class="problem-actions">
                <button class="btn-small primary" onclick="event.stopPropagation(); navigateTo('/problem/${problem.id}')">
                  Solve Problem
                </button>
                <div class="problem-hints">
                  <span class="hints-count">${problem.hints.length} hints available</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Learning Tips Section -->
      <div class="learning-tips">
        <h3>💡 Learning Tips for ${pathData.title}</h3>
        <div class="tips-grid">
          ${getLearningTips(pathKey).map(tip => `
            <div class="tip-card">
              <div class="tip-icon">${tip.icon}</div>
              <div class="tip-content">
                <h4>${tip.title}</h4>
                <p>${tip.description}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  
  updateActiveNavLink(`/${pathKey}`);
}

// Filter problems by difficulty
function filterProblems(pathKey, difficulty) {
  const problemCards = document.querySelectorAll('.problem-card');
  
  problemCards.forEach(card => {
    const cardDifficulty = card.getAttribute('data-difficulty');
    if (difficulty === 'all' || cardDifficulty === difficulty) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// Helper functions
function getUniqueCategories(problems) {
  return [...new Set(problems.map(p => p.category))];
}

function getDifficultyCount(problems, difficulty) {
  return problems.filter(p => p.difficulty === difficulty).length;
}

function getLearningTips(pathKey) {
  const tips = {
    'data-structures': [
      {
        icon: '📊',
        title: 'Visualize the Data',
        description: 'Draw diagrams to understand how data is organized and accessed.'
      },
      {
        icon: '⏱️',
        title: 'Analyze Time Complexity',
        description: 'Always consider Big O notation for operations like insertion, deletion, and search.'
      },
      {
        icon: '🔄',
        title: 'Practice Implementation',
        description: 'Implement data structures from scratch to understand their inner workings.'
      }
    ],
    'algorithms': [
      {
        icon: '🎯',
        title: 'Identify Patterns',
        description: 'Learn to recognize common algorithmic patterns like sliding window, two pointers.'
      },
      {
        icon: '📝',
        title: 'Trace Through Examples',
        description: 'Work through examples step by step to understand the algorithm flow.'
      },
      {
        icon: '⚖️',
        title: 'Compare Solutions',
        description: 'Consider multiple approaches and their trade-offs in terms of time and space.'
      }
    ],
    'study-topics': [
      {
        icon: '🏗️',
        title: 'Think Like an Architect',
        description: 'Design systems with proper abstraction, encapsulation, and modularity.'
      },
      {
        icon: '🧪',
        title: 'Experiment with Concepts',
        description: 'Build small examples to understand complex topics like concurrency and design patterns.'
      },
      {
        icon: '📚',
        title: 'Connect Theory to Practice',
        description: 'Relate theoretical concepts to real-world applications and use cases.'
      }
    ]
  };
  
  return tips[pathKey] || [];
}