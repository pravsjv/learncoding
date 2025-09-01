// Problem detail page component
function renderProblemPage(problemId) {
  const mainContent = document.getElementById('mainContent');
  
  // Find the problem in all categories
  let problem = null;
  let pathKey = null;
  
  for (const [key, pathData] of Object.entries(problems)) {
    problem = pathData.problems.find(p => p.id === problemId);
    if (problem) {
      pathKey = key;
      break;
    }
  }
  
  if (!problem) {
    mainContent.innerHTML = `
      <div class="error-page">
        <h2>Problem not found</h2>
        <p>The requested problem does not exist.</p>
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
    <div class="problem-page">
      <!-- Problem Header -->
      <div class="problem-page-header">
        <div class="breadcrumb">
          <button class="back-btn" onclick="navigateTo('/${pathKey}')">
            ← Back to ${problems[pathKey].title}
          </button>
        </div>
        <div class="problem-title-section">
          <h1 class="problem-page-title">${problem.title}</h1>
          <div class="problem-meta-info">
            <span class="difficulty-badge ${difficultyColors[problem.difficulty]}">${problem.difficulty}</span>
            <span class="category-badge">${problem.category}</span>
            <div class="problem-patterns">
              ${problem.patterns.map(pattern => 
                `<span class="pattern-tag">${pattern}</span>`
              ).join('')}
            </div>
          </div>
        </div>
        <div class="problem-actions">
          <button class="btn primary" onclick="openInEditor('${problemId}')">
            🚀 Solve in Editor
          </button>
        </div>
      </div>

      <!-- Problem Content -->
      <div class="problem-content-container">
        <!-- Left Panel - Problem Description -->
        <div class="problem-description-panel">
          <div class="description-section">
            <h2>Problem Description</h2>
            <div class="problem-description">
              ${formatProblemDescription(problem.description)}
            </div>
          </div>

          <!-- Hints Section -->
          <div class="hints-section">
            <h3>💡 Hints</h3>
            <div class="hints-container">
              ${problem.hints.map((hint, index) => `
                <div class="hint-item">
                  <button class="hint-toggle" onclick="toggleHint(${index})">
                    <span class="hint-number">${index + 1}</span>
                    <span class="hint-text">Hint ${index + 1}</span>
                    <span class="hint-icon">👁️</span>
                  </button>
                  <div class="hint-content" id="hint-${index}" style="display: none;">
                    <p>${hint}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Patterns Section -->
          <div class="patterns-section">
            <h3>🧩 Key Patterns</h3>
            <div class="patterns-list">
              ${problem.patterns.map(pattern => `
                <div class="pattern-item">
                  <span class="pattern-name">${pattern}</span>
                  <span class="pattern-description">${getPatternDescription(pattern)}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Right Panel - Code Preview -->
        <div class="code-preview-panel">
          <div class="code-section">
            <div class="code-header">
              <h3>Starter Code</h3>
              <button class="btn-small secondary" onclick="copyStarterCode()">
                📋 Copy Code
              </button>
            </div>
            <pre class="code-preview" id="starterCode"><code>${escapeHtml(problem.starterCode)}</code></pre>
          </div>

          <!-- Quick Actions -->
          <div class="quick-actions">
            <button class="action-btn" onclick="openInEditor('${problemId}')">
              <span class="action-icon">⚡</span>
              <span class="action-text">Start Coding</span>
            </button>
            <button class="action-btn" onclick="viewSolution('${problemId}')" disabled>
              <span class="action-icon">💡</span>
              <span class="action-text">View Solution</span>
            </button>
            <button class="action-btn" onclick="addToBookmarks('${problemId}')">
              <span class="action-icon">🔖</span>
              <span class="action-text">Bookmark</span>
            </button>
          </div>

          <!-- Related Problems -->
          <div class="related-problems">
            <h4>Related Problems</h4>
            <div class="related-list">
              ${getRelatedProblems(pathKey, problemId).map(relatedProblem => `
                <div class="related-item" onclick="navigateTo('/problem/${relatedProblem.id}')">
                  <span class="related-title">${relatedProblem.title}</span>
                  <span class="related-difficulty ${difficultyColors[relatedProblem.difficulty]}">
                    ${relatedProblem.difficulty}
                  </span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  
  updateActiveNavLink(`/problem/${problemId}`);
}

// Format problem description with proper HTML
function formatProblemDescription(description) {
  return description
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>')
    .replace(/^/, '<p>')
    .replace(/$/, '</p>')
    // Format examples
    .replace(/Example \d+:/g, '<strong>$&</strong>')
    .replace(/Input:/g, '<strong>Input:</strong>')
    .replace(/Output:/g, '<strong>Output:</strong>')
    .replace(/Explanation:/g, '<strong>Explanation:</strong>')
    .replace(/Constraints:/g, '<strong>Constraints:</strong>');
}

// Toggle hint visibility
function toggleHint(index) {
  const hintContent = document.getElementById(`hint-${index}`);
  const hintIcon = document.querySelector(`.hint-toggle .hint-icon`);
  
  if (hintContent.style.display === 'none') {
    hintContent.style.display = 'block';
  } else {
    hintContent.style.display = 'none';
  }
}

// Copy starter code to clipboard
function copyStarterCode() {
  const codeElement = document.getElementById('starterCode');
  const code = codeElement.textContent;
  
  navigator.clipboard.writeText(code).then(() => {
    // Show feedback
    const button = document.querySelector('.code-header .btn-small');
    const originalText = button.textContent;
    button.textContent = '✅ Copied!';
    setTimeout(() => {
      button.textContent = originalText;
    }, 2000);
  });
}

// Open problem in editor
function openInEditor(problemId) {
  // Navigate to editor with the problem loaded
  navigateTo(`/editor?problem=${problemId}`);
}

// Get pattern descriptions
function getPatternDescription(pattern) {
  const descriptions = {
    'Hash Table': 'Use HashMap for O(1) lookups',
    'Array Traversal': 'Iterate through array elements',
    'Stack': 'LIFO data structure for tracking state',
    'String Processing': 'Manipulate and analyze strings',
    'Linked List': 'Sequential data structure with pointers',
    'Two Pointers': 'Use multiple pointers to traverse data',
    'Binary Search': 'Divide and conquer on sorted data',
    'Divide and Conquer': 'Break problem into smaller subproblems',
    'Merge': 'Combine multiple sorted sequences',
    'Object-Oriented Design': 'Use classes and inheritance',
    'Inheritance': 'Extend classes for code reuse',
    'Composition': 'Build complex objects from simpler ones',
    'Strategy Pattern': 'Encapsulate algorithms',
    'Producer-Consumer': 'Coordinate multiple threads',
    'BlockingQueue': 'Thread-safe queue operations',
    'Multithreading': 'Concurrent execution',
    'Synchronization': 'Coordinate shared resources'
  };
  
  return descriptions[pattern] || 'Algorithm pattern';
}

// Get related problems from the same path
function getRelatedProblems(pathKey, currentProblemId) {
  const pathProblems = problems[pathKey].problems;
  return pathProblems
    .filter(p => p.id !== currentProblemId)
    .slice(0, 3); // Show up to 3 related problems
}

// Escape HTML for code display
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Placeholder functions for future features
function viewSolution(problemId) {
  alert('Solution viewing will be available in a future update!');
}

function addToBookmarks(problemId) {
  alert('Bookmarking will be available in a future update!');
}