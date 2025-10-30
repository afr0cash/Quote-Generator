const quoteTextEl = document.getElementById('quoteText');
const quoteAuthorEl = document.getElementById('quoteAuthor');
const newQuoteBtn = document.getElementById('newQuoteBtn');
const copyBtn = document.getElementById('copyBtn');
const tweetBtn = document.getElementById('tweetBtn');

// Local fallback quotes if API is unavailable
const localQuotes = [
  { text: 'Simplicity is the soul of efficiency.', author: 'Austin Freeman' },
  { text: 'Well begun is half done.', author: 'Aristotle' },
  { text: 'Action is the foundational key to all success.', author: 'Pablo Picasso' },
  { text: 'The only limit to our realization of tomorrow is our doubts of today.', author: 'Franklin D. Roosevelt' },
  { text: 'Make it work, make it right, make it fast.', author: 'Kent Beck' },
  { text: 'Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away.', author: 'Antoine de Saint-Exupéry' },
  { text: 'If I have seen further it is by standing on the shoulders of Giants.', author: 'Isaac Newton' },
  { text: 'Great things are done by a series of small things brought together.', author: 'Vincent van Gogh' }
];

let cachedQuotes = [];

async function fetchQuotesFromApi() {
  // Using Quotable API (no key required)
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch('https://api.quotable.io/quotes?limit=150', { signal: controller.signal });
    if (!res.ok) throw new Error('Failed to fetch');
    const data = await res.json();
    const quotes = (data?.results || []).map(q => ({ text: q.content, author: q.author || 'Unknown' }));
    return quotes;
  } finally {
    clearTimeout(timeout);
  }
}

function getRandomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function displayQuote(quote) {
  quoteTextEl.textContent = quote.text;
  quoteAuthorEl.textContent = `— ${quote.author || 'Unknown'}`;

  const tweetText = encodeURIComponent(`"${quote.text}" — ${quote.author || 'Unknown'}`);
  tweetBtn.href = `https://twitter.com/intent/tweet?text=${tweetText}`;
}

async function showRandomQuote() {
  if (cachedQuotes.length > 0) {
    displayQuote(getRandomItem(cachedQuotes));
    return;
  }
  try {
    quoteTextEl.textContent = 'Finding something inspiring…';
    quoteAuthorEl.textContent = '—';
    const quotes = await fetchQuotesFromApi();
    cachedQuotes = quotes && quotes.length ? quotes : localQuotes;
  } catch {
    cachedQuotes = localQuotes;
  } finally {
    displayQuote(getRandomItem(cachedQuotes));
  }
}

async function copyCurrentQuote() {
  const text = `${quoteTextEl.textContent} ${quoteAuthorEl.textContent}`.trim();
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = 'Copied!';
    setTimeout(() => (copyBtn.textContent = 'Copy'), 1200);
  } catch {
    // Fallback UI
    alert('Could not copy to clipboard.');
  }
}

newQuoteBtn.addEventListener('click', showRandomQuote);
copyBtn.addEventListener('click', copyCurrentQuote);

// First paint
showRandomQuote();


