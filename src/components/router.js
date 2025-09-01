// Simple client-side router for the Java Editor
class Router {
  constructor() {
    this.routes = {};
    this.currentRoute = null;
    this.initializeRouter();
  }

  // Register a route with its handler
  addRoute(path, handler) {
    this.routes[path] = handler;
  }

  // Initialize router and set up event listeners
  initializeRouter() {
    // Handle browser back/forward buttons
    window.addEventListener('popstate', (event) => {
      const path = event.state?.path || '/';
      this.navigateToRoute(path, false);
    });

    // Handle initial page load
    const initialPath = window.location.hash.slice(1) || '/';
    this.navigateToRoute(initialPath, true);
  }

  // Navigate to a specific route
  navigateTo(path) {
    this.navigateToRoute(path, true);
  }

  // Internal method to handle route navigation
  navigateToRoute(path, pushState) {
    if (this.routes[path]) {
      this.currentRoute = path;
      
      // Update browser URL without reload
      if (pushState) {
        history.pushState({ path }, '', `#${path}`);
      }

      // Call the route handler
      this.routes[path]();
    } else {
      console.error(`Route not found: ${path}`);
      // Fallback to home page
      this.navigateToRoute('/', pushState);
    }
  }

  // Get current route
  getCurrentRoute() {
    return this.currentRoute;
  }

  // Check if current route matches
  isCurrentRoute(path) {
    return this.currentRoute === path;
  }
}

// Create global router instance
const router = new Router();

// Navigation helper functions
function navigateTo(path) {
  router.navigateTo(path);
}

function getCurrentRoute() {
  return router.getCurrentRoute();
}

function addRoute(path, handler) {
  router.addRoute(path, handler);
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { Router, navigateTo, getCurrentRoute, addRoute };
}