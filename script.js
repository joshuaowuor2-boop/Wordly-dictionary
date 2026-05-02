document.getElementById('searchForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const word = document.getElementById('wordInput').value.trim();
  const resultDiv = document.getElementById('result');
  const spinner = document.getElementById('spinner');

  if (!word) {
    resultDiv.innerHTML = '<p class="error">Please enter a word to search.</p>';
    return;
  }

  spinner.style.display = 'block';
  resultDiv.innerHTML = '';

  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    if (!response.ok) throw new Error('Word not found. Please try another word.');

    const data = await response.json();
    const entry = data[0];

    const definition = entry.meanings?.[0]?.definitions?.[0]?.definition || 'Definition not available.';
    const phonetic = entry.phonetic || 'Not available';
    const synonyms = entry.meanings?.[0]?.synonyms?.length
      ? entry.meanings[0].synonyms
      : entry.meanings?.[0]?.definitions?.[0]?.synonyms || [];

    let audio = null;
    if (entry.phonetics?.length > 0) {
      audio = entry.phonetics.find(p => p.audio)?.audio || null;
    }

    const wordHeading = document.createElement('h2');
    wordHeading.textContent = word;

    resultDiv.innerHTML = `
      <p><strong>Definition:</strong> ${definition}</p>
      <p><strong>Pronunciation:</strong> ${phonetic}</p>
      <p><strong>Synonyms:</strong> ${synonyms.length ? synonyms.join(', ') : 'None'}</p>
      ${audio ? `<p><strong>Audio:</strong> <audio controls src="${audio}"></audio></p>` : ''}
    `;
    resultDiv.prepend(wordHeading);
  } catch (error) {
    resultDiv.innerHTML = `<p class="error">${error.message}</p>`;
  } finally {
    spinner.style.display = 'none';
  }
});
