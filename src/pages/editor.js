// Editor page component - migrated from original editor
function renderEditorPage(problemId = null) {
  const mainContent = document.getElementById('mainContent');
  
  // Load problem data if problemId is provided
  let problem = null;
  let pathKey = null;
  
  if (problemId) {
    for (const [key, pathData] of Object.entries(problems)) {
      problem = pathData.problems.find(p => p.id === problemId);
      if (problem) {
        pathKey = key;
        break;
      }
    }
  }

  mainContent.innerHTML = `
    <div class="editor-page">
      <!-- Editor Header -->
      <div class="editor-header">
        <div class="editor-title-section">
          ${problem ? `
            <div class="problem-info">
              <button class="back-btn" onclick="navigateTo('/problem/${problemId}')">
                ← Back to Problem
              </button>
              <h2 class="editor-problem-title">${problem.title}</h2>
              <span class="difficulty-badge ${getDifficultyColor(problem.difficulty)}">${problem.difficulty}</span>
            </div>
          ` : `
            <h2 class="editor-title">Java Code Editor</h2>
          `}
        </div>
        <div class="editor-actions">
          <div class="file-operations">
            <button id="newBtn" class="btn">New</button>
            <button id="openBtn" class="btn">Open</button>
            <button id="saveBtn" class="btn">Save</button>
          </div>
        </div>
      </div>

      <!-- Main Editor Container -->
      <div class="editor-container">
        <!-- Left Pane (Tabbed) -->
        <div class="editor-pane left-pane">
          <div class="pane-header">
            <div class="tab-container">
              <button class="tab-btn active" data-tab="notes">Notes/Planning</button>
              <button class="tab-btn" data-tab="ai-suggestions">AI Suggestions</button>
              <button class="tab-btn" data-tab="review">Review</button>
            </div>
            <div class="pane-controls">
              <button id="leftWrapToggle" class="btn-small">Wrap: OFF</button>
              <div class="timer">
                <span id="leftTimer">00:00</span>
                <button id="leftStart" class="timer-btn">▶</button>
                <button id="leftPause" class="timer-btn">⏸</button>
                <button id="leftStop" class="timer-btn">⏹</button>
              </div>
            </div>
          </div>
          <div class="tab-content">
            <textarea id="notesEditor" class="editor tab-pane active" data-tab="notes" 
              placeholder="${problem ? `Write your approach for: ${problem.title}` : 'Write your notes, plan your solution...'}">${problem ? getProblemNotes(problem) : ''}</textarea>
            
            <div id="aiSuggestionsPane" class="tab-pane" data-tab="ai-suggestions">
              <div class="ai-controls">
                <button id="getSuggestionsBtn" class="btn ai-btn">🤖 Get AI Suggestions</button>
                <button id="explainCodeBtn" class="btn ai-btn">💡 Explain Code</button>
                <button id="clearSuggestionsBtn" class="btn">Clear</button>
              </div>
              <div id="aiSuggestionsContent" class="ai-content">
                <div class="ai-status" id="aiSuggestionsStatus">Click "Get AI Suggestions" to analyze your Java code</div>
              </div>
            </div>
            
            <div id="reviewPane" class="tab-pane" data-tab="review">
              <div class="ai-controls">
                <button id="reviewCodeBtn" class="btn ai-btn">🔍 Review Code</button>
                <button id="generateTestsBtn" class="btn ai-btn">🧪 Generate Tests</button>
                <button id="clearReviewBtn" class="btn">Clear</button>
              </div>
              <div id="reviewContent" class="ai-content">
                <div class="ai-status" id="reviewStatus">Click "Review Code" to get AI feedback on your Java code</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Pane (Java Code) -->
        <div class="editor-pane right-pane">
          <div class="pane-header">
            <h3>Java Code</h3>
            <div class="pane-controls">
              <button id="rightWrapToggle" class="btn-small">Wrap: OFF</button>
              <div class="timer">
                <span id="rightTimer">00:00</span>
                <button id="rightStart" class="timer-btn">▶</button>
                <button id="rightPause" class="timer-btn">⏸</button>
                <button id="rightStop" class="timer-btn">⏹</button>
              </div>
            </div>
          </div>
          <textarea id="rightEditor" class="editor code" placeholder="Write your Java code here...">${problem ? problem.starterCode : getDefaultJavaCode()}</textarea>
        </div>
      </div>

      <!-- Bottom Panel (Compilation, Input, Output) -->
      <div class="bottom-panel">
        <!-- Compilation Controls -->
        <div class="control-panel">
          <button id="compileBtn" class="btn compile-btn">Compile</button>
          <button id="runBtn" class="btn run-btn">Run</button>
          <button id="clearBtn" class="btn clear-btn">Clear Output</button>
          ${problem ? `<button id="hintsBtn" class="btn hints-btn" onclick="showProblemHints('${problemId}')">💡 Hints</button>` : ''}
        </div>

        <!-- Input Section -->
        <div class="input-section">
          <label for="inputField">Program Input:</label>
          <input type="text" id="inputField" placeholder="Enter input for your program..." />
          <button id="inputBtn" class="btn-small">Send Input</button>
        </div>

        <!-- Output Area -->
        <div class="output-section">
          <label for="output">Output:</label>
          <textarea id="output" class="output" readonly placeholder="Output will appear here..."></textarea>
        </div>
      </div>

      <!-- Hints Modal (if problem is loaded) -->
      ${problem ? `
        <div id="hintsModal" class="modal" style="display: none;">
          <div class="modal-content">
            <div class="modal-header">
              <h3>💡 Hints for ${problem.title}</h3>
              <button class="modal-close" onclick="closeHintsModal()">×</button>
            </div>
            <div class="modal-body">
              ${problem.hints.map((hint, index) => `
                <div class="hint-item">
                  <button class="hint-toggle" onclick="toggleEditorHint(${index})">
                    <span class="hint-number">${index + 1}</span>
                    <span class="hint-text">Hint ${index + 1}</span>
                    <span class="hint-icon">👁️</span>
                  </button>
                  <div class="hint-content" id="editor-hint-${index}" style="display: none;">
                    <p>${hint}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      ` : ''}
    </div>
  `;
  
  updateActiveNavLink('/editor');
  
  // Initialize editor functionality after DOM is created
  setTimeout(() => {
    initializeEditor();
  }, 100);
}

// Initialize all editor functionality (from original renderer.js)
function initializeEditor() {
  // Check if electronAPI is available
  console.log('ElectronAPI available:', !!window.electronAPI);
  if (window.electronAPI) {
    console.log('ElectronAPI methods:', Object.keys(window.electronAPI));
    if (window.electronAPI.ai) {
      console.log('AI methods:', Object.keys(window.electronAPI.ai));
    }
  }
  
  const notesEditor = document.getElementById("notesEditor");
  const rightEditor = document.getElementById("rightEditor");
  const outputArea = document.getElementById("output");
  
  // Setup tabs
  setupTabs();
  
  // Setup timers
  setupTimer(
    document.getElementById("leftStart"),
    document.getElementById("leftPause"),
    document.getElementById("leftStop"),
    document.getElementById("leftTimer")
  );
  
  setupTimer(
    document.getElementById("rightStart"),
    document.getElementById("rightPause"),
    document.getElementById("rightStop"),
    document.getElementById("rightTimer")
  );
  
  // Setup word wrap toggles
  setupWrapToggle(
    document.getElementById("leftWrapToggle"),
    false
  );
  
  setupWrapToggle(
    document.getElementById("rightWrapToggle"),
    true
  );
  
  // Setup compilation and execution
  setupCompile(
    document.getElementById("compileBtn"),
    outputArea,
    rightEditor
  );
  
  setupRun(
    document.getElementById("runBtn"),
    outputArea,
    rightEditor
  );
  
  // Setup tab support for textarea editors only
  setupTab(notesEditor);
  setupTab(rightEditor);
  
  // Setup parenthesis matching for textarea editors only
  setupParenthesisMatching(notesEditor);
  setupParenthesisMatching(rightEditor);
  
  // Setup file operations
  setupFileOperations();
  
  // Setup clear output button
  document.getElementById('clearBtn').addEventListener('click', () => {
    outputArea.value = '';
    outputArea.className = 'output';
  });
  
  // Setup input field enter key
  document.getElementById('inputField').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      document.getElementById('runBtn').click();
    }
  });
  
  // Setup send input button
  document.getElementById('inputBtn').addEventListener('click', () => {
    document.getElementById('runBtn').click();
  });
  
  // Setup AI functionality
  setupAI();
  
  // Setup AI button event listeners
  document.getElementById('reviewCodeBtn').addEventListener('click', reviewCode);
  document.getElementById('generateTestsBtn').addEventListener('click', generateTests);
  document.getElementById('getSuggestionsBtn').addEventListener('click', getSuggestions);
  document.getElementById('explainCodeBtn').addEventListener('click', explainCode);
  
  // Setup clear buttons for AI tabs
  document.getElementById('clearReviewBtn').addEventListener('click', () => {
    document.getElementById('reviewContent').innerHTML = '<div class="ai-status">Click "Review Code" to get AI feedback on your Java code</div>';
  });
  
  document.getElementById('clearSuggestionsBtn').addEventListener('click', () => {
    document.getElementById('aiSuggestionsContent').innerHTML = '<div class="ai-status">Click "Get AI Suggestions" to analyze your Java code</div>';
  });
}

// Helper functions
function getDifficultyColor(difficulty) {
  const colors = {
    'Easy': 'success',
    'Medium': 'warning',
    'Hard': 'danger'
  };
  return colors[difficulty] || '';
}

function getProblemNotes(problem) {
  return `Problem: ${problem.title}
Difficulty: ${problem.difficulty}
Category: ${problem.category}

Key Patterns:
${problem.patterns.map(pattern => `- ${pattern}`).join('\n')}

Approach:
1. Understand the problem
2. Identify the pattern
3. Code the solution
4. Test with examples

Notes:
`;
}

function getDefaultJavaCode() {
  return `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`;
}

function showProblemHints(problemId) {
  const modal = document.getElementById('hintsModal');
  modal.style.display = 'block';
}

function closeHintsModal() {
  const modal = document.getElementById('hintsModal');
  modal.style.display = 'none';
}

function toggleEditorHint(index) {
  const hintContent = document.getElementById(`editor-hint-${index}`);
  if (hintContent.style.display === 'none') {
    hintContent.style.display = 'block';
  } else {
    hintContent.style.display = 'none';
  }
}