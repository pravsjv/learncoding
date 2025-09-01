document.addEventListener('DOMContentLoaded', () => {
    // Define routes
    addRoute('/', () => {
        renderHomePage();
    });

    addRoute('/data-structures', () => {
        renderLearningPath('data-structures');
    });

    addRoute('/algorithms', () => {
        renderLearningPath('algorithms');
    });

    addRoute('/study-topics', () => {
        renderLearningPath('study-topics');
    });

    addRoute('/editor', () => {
        renderEditorPage();
    });

    // Initialize router
    router.initializeRouter();
});

function renderEditorPage() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = '<h1>Editor Page (Placeholder)</h1>';
}

// Smooth scroll to learning paths section
function scrollToLearningPaths() {
  const element = document.getElementById('learningPaths');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}
