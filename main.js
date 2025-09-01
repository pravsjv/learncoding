const { app, BrowserWindow, ipcMain } = require('electron');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { getAIService } = require('./src/ai/ai-service');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js')
    },
    titleBarStyle: 'hiddenInset', // macOS style
    show: false
  });

  mainWindow.loadFile('index.html');

  // Show window when ready to prevent visual flash
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // Open DevTools in development
  if (process.argv.includes('--dev')) {
    mainWindow.webContents.openDevTools();
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// Create temp directory for Java files
const tempDir = path.join(os.tmpdir(), 'java-editor');
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}

// Handle Java compilation
ipcMain.handle('compile-java', async (event, code) => {
  return new Promise((resolve) => {
    try {
      // Extract class name from code
      const classMatch = code.match(/public\s+class\s+(\w+)/);
      const className = classMatch ? classMatch[1] : 'Main';
      
      const javaFile = path.join(tempDir, `${className}.java`);
      
      // Write Java code to file
      fs.writeFileSync(javaFile, code);
      
      // Compile Java file
      const javac = spawn('javac', [javaFile]);
      
      let output = '';
      let errorOutput = '';
      
      javac.stdout.on('data', (data) => {
        output += data.toString();
      });
      
      javac.stderr.on('data', (data) => {
        errorOutput += data.toString();
      });
      
      javac.on('close', (code) => {
        if (code === 0) {
          resolve({
            success: true,
            message: 'Compilation successful!',
            className: className
          });
        } else {
          resolve({
            success: false,
            message: `Compilation failed:\n${errorOutput}`,
            error: errorOutput
          });
        }
      });
      
    } catch (error) {
      resolve({
        success: false,
        message: `Error: ${error.message}\nMake sure Java is installed and javac is in your PATH.`,
        error: error.message
      });
    }
  });
});

// Handle Java execution
ipcMain.handle('run-java', async (event, code, input = '') => {
  return new Promise((resolve) => {
    try {
      // Extract class name from code
      const classMatch = code.match(/public\s+class\s+(\w+)/);
      const className = classMatch ? classMatch[1] : 'Main';
      
      const javaFile = path.join(tempDir, `${className}.java`);
      const classFile = path.join(tempDir, `${className}.class`);
      
      // Check if class file exists
      if (!fs.existsSync(classFile)) {
        resolve({
          success: false,
          message: 'No compiled class found. Please compile first.'
        });
        return;
      }
      
      // Run Java program
      const java = spawn('java', ['-cp', tempDir, className]);
      
      let output = '';
      let errorOutput = '';
      
      // Send input if provided
      if (input) {
        java.stdin.write(input);
        java.stdin.end();
      }
      
      java.stdout.on('data', (data) => {
        output += data.toString();
      });
      
      java.stderr.on('data', (data) => {
        errorOutput += data.toString();
      });
      
      java.on('close', (code) => {
        if (code === 0) {
          resolve({
            success: true,
            message: 'Execution completed successfully!',
            output: output || '(No output)',
            exitCode: code
          });
        } else {
          resolve({
            success: false,
            message: `Execution failed (Exit code: ${code})`,
            output: output,
            error: errorOutput,
            exitCode: code
          });
        }
      });
      
      // Handle timeout (10 seconds)
      setTimeout(() => {
        java.kill();
        resolve({
          success: false,
          message: 'Execution timed out (10 seconds)',
          output: output,
          error: 'Process killed due to timeout'
        });
      }, 10000);
      
    } catch (error) {
      resolve({
        success: false,
        message: `Error: ${error.message}\nMake sure Java is installed and java is in your PATH.`,
        error: error.message
      });
    }
  });
});

// Handle file operations
ipcMain.handle('save-file', async (event, filePath, content) => {
  try {
    fs.writeFileSync(filePath, content);
    return { success: true, message: 'File saved successfully!' };
  } catch (error) {
    return { success: false, message: `Error saving file: ${error.message}` };
  }
});

ipcMain.handle('load-file', async (event, filePath) => {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    return { success: true, content: content };
  } catch (error) {
    return { success: false, message: `Error loading file: ${error.message}` };
  }
});

// Initialize AI service
let aiService = null;

async function initializeAIService() {
  if (!aiService) {
    aiService = getAIService();
    const result = await aiService.initialize();
    if (!result.success) {
      console.warn('AI Service initialization failed:', result.error);
    } else {
      console.log('AI Service initialized successfully');
    }
  }
  return aiService;
}

// AI-related IPC handlers
ipcMain.handle('ai-review-code', async (event, code, options = {}) => {
  try {
    const service = await initializeAIService();
    const result = await service.reviewCode(code, options);
    return result;
  } catch (error) {
    console.error('AI review error:', error);
    return {
      success: false,
      error: error.message,
      content: ''
    };
  }
});

ipcMain.handle('ai-generate-tests', async (event, code, options = {}) => {
  try {
    const service = await initializeAIService();
    const result = await service.generateTests(code, options);
    return result;
  } catch (error) {
    console.error('AI test generation error:', error);
    return {
      success: false,
      error: error.message,
      content: ''
    };
  }
});

ipcMain.handle('ai-get-suggestions', async (event, code, options = {}) => {
  try {
    const service = await initializeAIService();
    const result = await service.getSuggestions(code, options);
    return result;
  } catch (error) {
    console.error('AI suggestions error:', error);
    return {
      success: false,
      error: error.message,
      content: ''
    };
  }
});

ipcMain.handle('ai-explain-code', async (event, code, options = {}) => {
  try {
    const service = await initializeAIService();
    const result = await service.explainCode(code, options);
    return result;
  } catch (error) {
    console.error('AI explanation error:', error);
    return {
      success: false,
      error: error.message,
      content: ''
    };
  }
});

ipcMain.handle('ai-get-status', async (event) => {
  try {
    const service = await initializeAIService();
    return await service.getStatus();
  } catch (error) {
    console.error('AI status error:', error);
    return {
      initialized: false,
      configValid: false,
      error: error.message
    };
  }
});

ipcMain.handle('ai-health-check', async (event) => {
  try {
    const service = await initializeAIService();
    return await service.healthCheck();
  } catch (error) {
    console.error('AI health check error:', error);
    return {
      healthy: false,
      error: error.message
    };
  }
});

// Clean up temp files on exit
app.on('before-quit', () => {
  try {
    const files = fs.readdirSync(tempDir);
    files.forEach(file => {
      const filePath = path.join(tempDir, file);
      if (fs.statSync(filePath).isFile()) {
        fs.unlinkSync(filePath);
      }
    });
  } catch (error) {
    console.log('Error cleaning temp files:', error);
  }
});