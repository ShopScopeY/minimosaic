// script.js — Commit 1 (skeleton)
// Minimal DOM hookup. Main logic to be added in later commits.

document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');
  const addBtn = document.getElementById('addBtn');

  // Basic wiring (no behavior yet)
  addBtn.addEventListener('click', () => {
    alert('Add behavior will be implemented in next commit.');
  });

  // Show or hide the empty notice depending on sample presence
  const mosaic = document.getElementById('mosaic');
  const empty = document.getElementById('emptyNotice');
  empty.style.display = mosaic.children.length ? 'none' : 'block';
});
