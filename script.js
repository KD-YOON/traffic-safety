const checkboxes = document.querySelectorAll('.checkbox');
const progressText = document.getElementById('progress-text');

function updateProgress() {
    const checked = document.querySelectorAll('.checkbox:checked').length;
    progressText.textContent = `완료 ${checked}/10`;
}

checkboxes.forEach(cb => cb.addEventListener('change', updateProgress));
