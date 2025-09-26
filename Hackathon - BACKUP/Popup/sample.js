function showToast(message, type) {
  const container = document.getElementById("toast-container");

  // Limit max toasts = 6
  if (container.children.length >= 6) {
    container.firstChild.remove(); // remove the oldest
  }

  // Create toast
  const toast = document.createElement("div");
  toast.classList.add("toast", type);

  // Icon selection
  let icon = "";
  switch(type) {
    case "success": icon = '<i class="fas fa-check-circle"></i>'; break;
    case "error":   icon = '<i class="fas fa-times-circle"></i>'; break;
    case "warning": icon = '<i class="fas fa-exclamation-triangle"></i>'; break;
    case "info":    icon = '<i class="fas fa-info-circle"></i>'; break;
    case "eco":     icon = '<i class="fas fa-leaf"></i>'; break;
    default:        icon = '<i class="fas fa-bell"></i>';
  }

  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);

  // Auto remove after ~5.6s
  setTimeout(() => {
    toast.remove();
  }, 5600);
}
