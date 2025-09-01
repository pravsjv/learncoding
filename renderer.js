// Timer functionality
function setupTimer(startBtn, pauseBtn, stopBtn, display) {
  let timer = null;
  let seconds = 0;
  
  function updateDisplay() {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    display.textContent = `${m}:${s}`;
  }
  
  startBtn.addEventListener("click", () => {
    if (timer) return;
    startBtn.style.background = "linear-gradient(135deg, #28a745 0%, #20c997 100%)";
    startBtn.style.color = "white";
    timer = setInterval(() => {
      seconds++;
      updateDisplay();
    }, 1000);
  });
  
  pauseBtn.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
    startBtn.style.background = "";
    startBtn.style.color = "";
  });
  
  stopBtn.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
    seconds = 0;
    updateDisplay();
    startBtn.style.background = "";
    startBtn.style.color = "";
  });
  
  updateDisplay();
}

// Tab switching functionality
function setupTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.getAttribute('data-tab');
      
      // Remove active class from all buttons and panes
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabPanes.forEach(pane => pane.classList.remove('active'));
      
      // Add active class to clicked button and corresponding pane
      button.classList.add('active');
      document.querySelector(`[data-tab="${targetTab}"].tab-pane`).classList.add('active');
    });
  });
}

// Word wrap toggle - updated to work with all editors
function setupWrapToggle(button, isCodePane = false) {
  button.addEventListener("click", () => {
    // Get the currently active editor
    const activeEditor = document.querySelector('.tab-pane.active') || document.getElementById('rightEditor');
    
    activeEditor.classList.toggle("wrap");
    if (isCodePane && activeEditor.id === 'rightEditor') {
      // For code pane, we want to maintain the code class
      if (!activeEditor.classList.contains("code")) {
        activeEditor.classList.add("code");
      }
    }
    button.textContent = activeEditor.classList.contains("wrap") ? "Wrap: ON" : "Wrap: OFF";
  });
}

// Theme toggle
function setupThemeToggle(button) {
  const body = document.body;
  
  // Load saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    body.classList.add('dark-theme');
    button.textContent = '🌙';
  }
  
  button.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    if (body.classList.contains('dark-theme')) {
      button.textContent = '🌙';
      localStorage.setItem('theme', 'dark');
    } else {
      button.textContent = '☀️';
      localStorage.setItem('theme', 'light');
    }
  });
}

// Compilation functionality
function setupCompile(button, outputArea, editor) {
  button.addEventListener('click', async () => {
    const code = editor.value.trim();
    if (!code) {
      outputArea.value = 'Error: No code to compile!';
      outputArea.className = 'output error';
      return;
    }
    
    // Check if electronAPI is available
    if (!window.electronAPI || !window.electronAPI.compileJava) {
      outputArea.value = '❌ Error: Electron API not available. Make sure you are running this in an Electron environment.';
      outputArea.className = 'output error';
      return;
    }
    
    button.disabled = true;
    button.textContent = 'Compiling...';
    outputArea.value = '🔄 Compiling Java code...\n';
    outputArea.className = 'output';
    
    try {
      const result = await window.electronAPI.compileJava(code);
      
      if (result.success) {
        outputArea.value = `✅ ${result.message}\nClass: ${result.className}`;
        outputArea.className = 'output success';
      } else {
        outputArea.value = `❌ ${result.message}`;
        outputArea.className = 'output error';
      }
    } catch (error) {
      outputArea.value = `❌ Error: ${error.message}`;
      outputArea.className = 'output error';
    } finally {
      button.disabled = false;
      button.textContent = 'Compile';
    }
  });
}

// Run functionality
function setupRun(button, outputArea, editor) {
  button.addEventListener('click', async () => {
    const code = editor.value.trim();
    if (!code) {
      outputArea.value = 'Error: No code to run!';
      outputArea.className = 'output error';
      return;
    }
    
    // Check if electronAPI is available
    if (!window.electronAPI || !window.electronAPI.runJava) {
      outputArea.value = '❌ Error: Electron API not available. Make sure you are running this in an Electron environment.';
      outputArea.className = 'output error';
      return;
    }
    
    const inputField = document.getElementById('inputField');
    const input = inputField.value;
    
    button.disabled = true;
    button.textContent = 'Running...';
    outputArea.value = '🚀 Running Java code...\n';
    outputArea.className = 'output';
    
    try {
      const result = await window.electronAPI.runJava(code, input);
      
      let displayOutput = '';
      if (result.success) {
        displayOutput = `✅ ${result.message}\n\n--- Program Output ---\n${result.output}`;
        outputArea.className = 'output success';
      } else {
        displayOutput = `❌ ${result.message}`;
        if (result.output) {
          displayOutput += `\n\n--- Program Output ---\n${result.output}`;
        }
        if (result.error) {
          displayOutput += `\n\n--- Error Details ---\n${result.error}`;
        }
        outputArea.className = 'output error';
      }
      
      outputArea.value = displayOutput;
      
      // Clear input field after execution
      inputField.value = '';
      
    } catch (error) {
      outputArea.value = `❌ Error: ${error.message}`;
      outputArea.className = 'output error';
    } finally {
      button.disabled = false;
      button.textContent = 'Run';
    }
  });
}

// Tab support for editor
function setupTab(editor) {
  editor.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      const value = editor.value;
      
      if (e.shiftKey) {
        // Shift+Tab: Remove indentation
        const lineStart = value.lastIndexOf('\n', start - 1) + 1;
        const lineText = value.substring(lineStart, start);
        if (lineText.startsWith('    ')) {
          editor.value = value.substring(0, lineStart) + lineText.substring(4) + value.substring(end);
          editor.selectionStart = editor.selectionEnd = start - 4;
        }
      } else {
        // Tab: Add indentation
        editor.value = value.substring(0, start) + '    ' + value.substring(end);
        editor.selectionStart = editor.selectionEnd = start + 4;
      }
    }
  });
}

// File operations
function setupFileOperations() {
  const newBtn = document.getElementById('newBtn');
  const openBtn = document.getElementById('openBtn');
  const saveBtn = document.getElementById('saveBtn');
  
  newBtn.addEventListener('click', () => {
    if (confirm('Create new file? Unsaved changes will be lost.')) {
      // Clear textarea editors
      document.getElementById('notesEditor').value = '';
      document.getElementById('rightEditor').value = 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}';
      document.getElementById('output').value = '';
      
      // Clear AI content areas
      document.getElementById('aiSuggestionsContent').innerHTML = '<div class="ai-status">Click "Get AI Suggestions" to analyze your Java code</div>';
      document.getElementById('reviewContent').innerHTML = '<div class="ai-status">Click "Review Code" to get AI feedback on your Java code</div>';
    }
  });
  
  // Note: File operations would need additional implementation
  // For now, these are placeholder buttons
  openBtn.addEventListener('click', () => {
    alert('File open functionality coming in next phase!');
  });
  
  saveBtn.addEventListener('click', () => {
    alert('File save functionality coming in next phase!');
  });
}

// Auto-match parentheses, brackets, and braces
function setupParenthesisMatching(editor) {
  const pairs = {
    '(': ')',
    '[': ']',
    '{': '}',
    '"': '"',
    "'": "'"
  };
  
  editor.addEventListener('keydown', (e) => {
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    const value = editor.value;
    const hasSelection = start !== end;
    
    // Handle opening characters
    if (pairs[e.key]) {
      e.preventDefault();
      const openChar = e.key;
      const closeChar = pairs[e.key];
      
      if (hasSelection) {
        // Wrap selection with the pair
        const selectedText = value.substring(start, end);
        editor.value = value.substring(0, start) + openChar + selectedText + closeChar + value.substring(end);
        editor.selectionStart = start + 1;
        editor.selectionEnd = end + 1;
      } else if (openChar === '"' || openChar === "'") {
        // Handle quotes specially - only auto-complete if not preceded by a backslash
        const prevChar = start > 0 ? value[start - 1] : '';
        if (prevChar === '\\') {
          // Just insert the quote
          editor.value = value.substring(0, start) + openChar + value.substring(end);
          editor.selectionStart = editor.selectionEnd = start + 1;
        } else {
          // Auto-complete the quote pair
          editor.value = value.substring(0, start) + openChar + closeChar + value.substring(end);
          editor.selectionStart = editor.selectionEnd = start + 1;
        }
      } else {
        // Auto-complete other pairs
        editor.value = value.substring(0, start) + openChar + closeChar + value.substring(end);
        editor.selectionStart = editor.selectionEnd = start + 1;
      }
    }
    
    // Handle closing characters - skip if next character matches
    else if (Object.values(pairs).includes(e.key)) {
      const nextChar = start < value.length ? value[start] : '';
      if (nextChar === e.key) {
        e.preventDefault();
        editor.selectionStart = editor.selectionEnd = start + 1;
      }
    }
    
    // Handle backspace - delete matching pair if empty
    else if (e.key === 'Backspace' && !hasSelection) {
      const prevChar = start > 0 ? value[start - 1] : '';
      const nextChar = start < value.length ? value[start] : '';
      
      if (pairs[prevChar] && pairs[prevChar] === nextChar) {
        e.preventDefault();
        editor.value = value.substring(0, start - 1) + value.substring(start + 1);
        editor.selectionStart = editor.selectionEnd = start - 1;
      }
    }
    
    // Handle Enter key for auto-indentation with braces
    else if (e.key === 'Enter') {
      const prevChar = start > 0 ? value[start - 1] : '';
      const nextChar = start < value.length ? value[start] : '';
      
      if (prevChar === '{' && nextChar === '}') {
        e.preventDefault();
        
        // Get current line indentation
        const lineStart = value.lastIndexOf('\n', start - 1) + 1;
        const currentLine = value.substring(lineStart, start - 1);
        const indent = currentLine.match(/^(\s*)/)[1];
        
        // Insert newline with proper indentation
        const newContent = '\n' + indent + '    \n' + indent;
        editor.value = value.substring(0, start) + newContent + value.substring(start);
        editor.selectionStart = editor.selectionEnd = start + indent.length + 5; // Position cursor in middle
      }
    }
  });
}

// AI functionality
async function setupAI() {
  // Check AI status on startup
  try {
    if (window.electronAPI && window.electronAPI.ai) {
      const status = await window.electronAPI.ai.getStatus();
      console.log('AI Service Status:', status);
      
      if (!status.configValid) {
        showAIStatus('Configuration needed: Please set your Gemini API key in .env file', 'error');
      } else if (!status.initialized) {
        showAIStatus('AI Service initializing...', 'loading');
      } else {
        showAIStatus('AI Service ready', 'success');
      }
    }
  } catch (error) {
    console.error('AI status check failed:', error);
    showAIStatus('AI Service unavailable', 'error');
  }
}

function showAIStatus(message, type = 'info') {
  const statusElements = document.querySelectorAll('.ai-status');
  statusElements.forEach(el => {
    el.textContent = message;
    el.className = `ai-status ${type}`;
  });
}

function showAILoading(container) {
  container.innerHTML = '<div class="ai-loading">Processing with Gemini AI...</div>';
}

function showAIResponse(container, content, type = 'response') {
  const responseDiv = document.createElement('div');
  responseDiv.className = `ai-response ${type}`;
  
  // Convert markdown-like formatting to HTML
  const formattedContent = formatAIContent(content);
  responseDiv.innerHTML = formattedContent;
  
  container.innerHTML = '';
  container.appendChild(responseDiv);
}

function showAIError(container, error) {
  const errorDiv = document.createElement('div');
  errorDiv.className = 'ai-error';
  errorDiv.textContent = `Error: ${error}`;
  
  container.innerHTML = '';
  container.appendChild(errorDiv);
}

function formatAIContent(content) {
  return content
    // Convert headers
    .replace(/^### (.*$)/gm, '<h3>$1</h3>')
    .replace(/^## (.*$)/gm, '<h2>$1</h2>')
    .replace(/^# (.*$)/gm, '<h1>$1</h1>')
    // Convert code blocks
    .replace(/```java\n([\s\S]*?)\n```/g, '<pre><code>$1</code></pre>')
    .replace(/```\n([\s\S]*?)\n```/g, '<pre><code>$1</code></pre>')
    // Convert inline code
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    // Convert bold text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    // Convert line breaks
    .replace(/\n/g, '<br>');
}

async function reviewCode() {
  const reviewBtn = document.getElementById('reviewCodeBtn');
  const reviewContent = document.getElementById('reviewContent');
  const rightEditor = document.getElementById('rightEditor');
  
  const code = rightEditor.value.trim();
  if (!code) {
    showAIError(reviewContent, 'No Java code to review. Please write some code first.');
    return;
  }

  try {
    reviewBtn.disabled = true;
    reviewBtn.textContent = '🔄 Reviewing...';
    showAILoading(reviewContent);

    const result = await window.electronAPI.ai.reviewCode(code);
    
    if (result.success) {
      showAIResponse(reviewContent, result.content, 'review');
    } else {
      showAIError(reviewContent, result.error);
    }
  } catch (error) {
    console.error('Code review error:', error);
    showAIError(reviewContent, error.message);
  } finally {
    reviewBtn.disabled = false;
    reviewBtn.textContent = '🔍 Review Code';
  }
}

async function generateTests() {
  const testBtn = document.getElementById('generateTestsBtn');
  const reviewContent = document.getElementById('reviewContent');
  const rightEditor = document.getElementById('rightEditor');
  
  const code = rightEditor.value.trim();
  if (!code) {
    showAIError(reviewContent, 'No Java code to generate tests for. Please write some code first.');
    return;
  }

  try {
    testBtn.disabled = true;
    testBtn.textContent = '🔄 Generating...';
    showAILoading(reviewContent);

    const result = await window.electronAPI.ai.generateTests(code);
    
    if (result.success) {
      showAIResponse(reviewContent, result.content, 'tests');
    } else {
      showAIError(reviewContent, result.error);
    }
  } catch (error) {
    console.error('Test generation error:', error);
    showAIError(reviewContent, error.message);
  } finally {
    testBtn.disabled = false;
    testBtn.textContent = '🧪 Generate Tests';
  }
}

async function getSuggestions() {
  const suggestBtn = document.getElementById('getSuggestionsBtn');
  const suggestionsContent = document.getElementById('aiSuggestionsContent');
  const rightEditor = document.getElementById('rightEditor');
  
  const code = rightEditor.value.trim();
  if (!code) {
    showAIError(suggestionsContent, 'No Java code to analyze. Please write some code first.');
    return;
  }

  try {
    suggestBtn.disabled = true;
    suggestBtn.textContent = '🔄 Analyzing...';
    showAILoading(suggestionsContent);

    const result = await window.electronAPI.ai.getSuggestions(code);
    
    if (result.success) {
      showAIResponse(suggestionsContent, result.content, 'suggestions');
    } else {
      showAIError(suggestionsContent, result.error);
    }
  } catch (error) {
    console.error('Suggestions error:', error);
    showAIError(suggestionsContent, error.message);
  } finally {
    suggestBtn.disabled = false;
    suggestBtn.textContent = '🤖 Get AI Suggestions';
  }
}

async function explainCode() {
  const explainBtn = document.getElementById('explainCodeBtn');
  const suggestionsContent = document.getElementById('aiSuggestionsContent');
  const rightEditor = document.getElementById('rightEditor');
  
  const code = rightEditor.value.trim();
  if (!code) {
    showAIError(suggestionsContent, 'No Java code to explain. Please write some code first.');
    return;
  }

  try {
    explainBtn.disabled = true;
    explainBtn.textContent = '🔄 Explaining...';
    showAILoading(suggestionsContent);

    const result = await window.electronAPI.ai.explainCode(code);
    
    if (result.success) {
      showAIResponse(suggestionsContent, result.content, 'explanation');
    } else {
      showAIError(suggestionsContent, result.error);
    }
  } catch (error) {
    console.error('Code explanation error:', error);
    showAIError(suggestionsContent, error.message);
  } finally {
    explainBtn.disabled = false;
    explainBtn.textContent = '💡 Explain Code';
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Debug: Check if electronAPI is available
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
  
  // Setup theme toggle
  setupThemeToggle(document.getElementById('themeToggle'));
  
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
});