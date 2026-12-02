"use strict";

// Preserve the original key and lesson IDs for existing users on the same origin.
const STORAGE_KEY = "grupo-estudos-v1";
const checkboxes = [...document.querySelectorAll('input[type="checkbox"][data-id]')];
const progressCount = document.getElementById("count");
const progressBar = document.getElementById("bar");
const storageStatus = document.getElementById("storage-status");

function showStorageWarning(message) {
  storageStatus.textContent = message;
  storageStatus.hidden = false;
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved) || !saved.every(id => typeof id === "string")) {
      throw new TypeError("Invalid progress data");
    }
    return new Set(saved);
  } catch {
    showStorageWarning("Não foi possível carregar o progresso salvo. Você pode continuar marcando os temas nesta página.");
    return new Set();
  }
}

function updateProgress(persist = true) {
  const completedIds = checkboxes.filter(checkbox => checkbox.checked).map(checkbox => checkbox.dataset.id);
  const total = checkboxes.length;
  const percentage = total ? Math.round(completedIds.length / total * 100) : 0;

  checkboxes.forEach(checkbox => checkbox.closest("tr").classList.toggle("done", checkbox.checked));
  progressCount.textContent = `${completedIds.length} de ${total} temas concluídos (${percentage}%)`;
  progressBar.max = total;
  progressBar.value = completedIds.length;

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
      storageStatus.hidden = true;
    } catch {
      showStorageWarning("O progresso está atualizado nesta página, mas não pôde ser salvo neste navegador.");
    }
  }
}

const savedProgress = loadProgress();
checkboxes.forEach(checkbox => {
  checkbox.checked = savedProgress.has(checkbox.dataset.id);
  checkbox.addEventListener("change", () => updateProgress());
});
updateProgress(false);

document.getElementById("filter").addEventListener("change", event => {
  document.querySelectorAll(".month").forEach(section => {
    section.hidden = event.target.value !== "all" && section.dataset.month !== event.target.value;
  });
});

document.getElementById("reset").addEventListener("click", () => {
  if (window.confirm("Zerar todos os temas concluídos?")) {
    checkboxes.forEach(checkbox => { checkbox.checked = false; });
    updateProgress();
  }
});

document.getElementById("print").addEventListener("click", () => window.print());
