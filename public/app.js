function showTab(tabId) {
  const tabs = document.querySelectorAll('.tab-content');

  tabs.forEach(tab => tab.classList.add('hidden'));

  document.getElementById(tabId).classList.remove('hidden');

  document.getElementById('app-view').innerHTML = "";
}

function openApp(app) {
  const view = document.getElementById('app-view');

  if (app === 'google') {
    view.innerHTML = `
      <h3>Google Search</h3>
      <input id="search" placeholder="Search Google..." />
      <button onclick="goGoogle()">Search</button>
    `;
  }

  if (app === 'notes') {
    view.innerHTML = `
      <h3>Notes</h3>
      <textarea id="notes" rows="10" cols="40"></textarea>
      <button onclick="saveNotes()">Save</button>
    `;
  }

  if (app === 'calculator') {
    view.innerHTML = `
      <h3>Calculator</h3>
      <input id="a" placeholder="Number 1" />
      <input id="b" placeholder="Number 2" />
      <button onclick="calc()">Add</button>
      <p id="result"></p>
    `;
  }
}

function goGoogle() {
  const query = document.getElementById('search').value;
  window.open(`https://www.google.com/search?q=${query}`, '_blank');
}

function saveNotes() {
  const text = document.getElementById('notes').value;
  localStorage.setItem('notes', text);
  alert("Saved!");
}

function calc() {
  const a = Number(document.getElementById('a').value);
  const b = Number(document.getElementById('b').value);
  document.getElementById('result').innerText = a + b;
}
function showTab(tabId) {
  const tabs = document.querySelectorAll('.tab-content');

  tabs.forEach(tab => tab.classList.add('hidden'));

  document.getElementById(tabId).classList.remove('hidden');
}

function toggleTheme() {
  if (document.body.style.background === 'white') {
    document.body.style.background = '#0f172a';
    document.body.style.color = 'white';
  } else {
    document.body.style.background = 'white';
    document.body.style.color = 'black';
  }
}