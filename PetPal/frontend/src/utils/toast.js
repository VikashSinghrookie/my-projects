// Simple toast system
const toast = {
  show: (message, type = "success") => {
    // Create toast element
    const toastElement = document.createElement("div");
    toastElement.textContent = message;

    // Styling
    toastElement.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background-color: ${type === "success" ? "#22c55e" : "#ef4444"};
      color: white;
      padding: 12px 24px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 9999;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 14px;
      max-width: 300px;
    `;

    // Append to body
    document.body.appendChild(toastElement);

    // Remove after 3 seconds
    setTimeout(() => {
      toastElement.remove();
    }, 3000);
  },

  success: (message) => toast.show(message, "success"),
  error: (message) => toast.show(message, "error"),
};

export default toast;
