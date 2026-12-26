const form = document.querySelector('#notes-form');
const status = document.querySelector('#status');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const labels = {
    site: 'Plant or patch', date: 'Date', time: 'Start time', duration: 'Duration (minutes)',
    distance: 'Viewing distance', weather: 'Weather and light', flowers: 'Flowers in view',
    observations: 'Pollinator observations', method: 'Method or disturbance notes'
  };
  const summary = [...fields.entries()]
    .filter(([, value]) => String(value).trim())
    .map(([key, value]) => `${labels[key]}: ${String(value).trim()}`)
    .join('\n');
  status.textContent = summary ? `Snapshot summary\n\n${summary}` : 'Add a few details first, then submit to format your snapshot.';
});