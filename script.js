const tabs = document.querySelectorAll('.tab-button');
const panels = document.querySelectorAll('.panel');
const taskButtons = document.querySelectorAll('.task-button');
const taskPanels = document.querySelectorAll('.task-panel');
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const previewPanel = document.getElementById('previewPanel');
const pdfPreview = document.getElementById('pdfPreview');
const previewLabel = document.getElementById('previewLabel');

function setActiveTab(tabName) {
  tabs.forEach(button => {
    const isActive = button.dataset.tab === tabName;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  panels.forEach(panel => {
    const isTarget = panel.id === tabName;
    panel.classList.toggle('active', isTarget);
    panel.hidden = !isTarget;
  });
}

function setActiveTask(taskName) {
  taskButtons.forEach(button => button.classList.toggle('active', button.dataset.task === taskName));
  taskPanels.forEach(panel => {
    const isActive = panel.id === taskName;
    panel.classList.toggle('active', isActive);
    panel.hidden = !isActive;
  });
}

function loadTheme() {
  const stored = localStorage.getItem('portfolio-theme');
  if (stored === 'light') {
    body.classList.add('light');
    themeToggle.textContent = '🌙 / ☀️';
  } else {
    body.classList.remove('light');
    themeToggle.textContent = '☀️ / 🌙';
  }
}

function toggleTheme() {
  const isLight = body.classList.toggle('light');
  localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
  loadTheme();
}

function showPdfPreview(filePath) {
  pdfPreview.src = filePath;
  previewLabel.textContent = `Đang xem: ${filePath.split('/').pop()}`;
  previewPanel.hidden = false;
}

tabs.forEach(button => {
  button.addEventListener('click', () => setActiveTab(button.dataset.tab));
});

taskButtons.forEach(button => {
  button.addEventListener('click', () => setActiveTask(button.dataset.task));
});

function initReportViewer() {
  const viewButtons = document.querySelectorAll('.view-report');
  viewButtons.forEach(button => {
    button.addEventListener('click', () => {
      showPdfPreview(button.dataset.file);
    });
  });
}

themeToggle.addEventListener('click', toggleTheme);

window.addEventListener('DOMContentLoaded', () => {
  setActiveTab('intro');
  setActiveTask('task1');
  loadTheme();
  initReportViewer();
});
