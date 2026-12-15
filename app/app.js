const chat = document.querySelector('#chat');
const form = document.querySelector('#question-form');
const input = document.querySelector('#question');

const responses = [
  {
    terms: ['when', 'session', 'sessions', 'time', 'wednesday', 'schedule', 'day'],
    answer: 'Sessions are held every Wednesday from 17:00 to 18:00 remotely.',
    evidence: '[H1]',
    limitation: 'The handbook does not specify the timezone.'
  },
  {
    terms: ['register', 'registration', 'deadline', 'tuesday', 'close', 'closes'],
    answer: 'Registration closes on Tuesday at 18:00.',
    evidence: '[H2]',
    limitation: 'The handbook does not specify the timezone or the date format.'
  },
  {
    terms: ['capacity', 'member', 'members', 'how many', 'places', 'space'],
    answer: 'The club capacity is 20 members.',
    evidence: '[H3]',
    limitation: 'When the club is full, the handbook states that a waitlist applies and that a place is not guaranteed. [H5]'
  },
  {
    terms: ['beginner', 'beginners', 'new', 'experience', 'eligibility'],
    answer: 'Beginners are welcome to join the club.',
    evidence: '[H4]',
    limitation: 'The handbook does not state additional eligibility requirements.'
  },
  {
    terms: ['waitlist', 'waiting', 'full', 'guarantee', 'guaranteed', 'admission'],
    answer: 'A waitlist applies when the club is full. A place is not guaranteed.',
    evidence: '[H5]',
    limitation: 'The handbook does not specify waitlist priority or a waitlist process.'
  },
  {
    terms: ['cancel', 'cancellation', 'refund', 'money back'],
    answer: 'Cancellations should be requested 24 hours in advance.',
    evidence: '[H6]',
    limitation: 'The handbook does not specify a refund policy or cancellation procedure.'
  },
  {
    terms: ['fee', 'fees', 'cost', 'price', 'pay', 'free', 'charge'],
    answer: 'There are no fees to join the club.',
    evidence: '[H7]',
    limitation: 'The handbook does not specify a refund policy. Please contact the fictional coordinator, whose contact details are not supplied. [H8]'
  },
  {
    terms: ['coordinator', 'contact', 'email', 'phone', 'address'],
    answer: 'Members can contact the fictional coordinator.',
    evidence: '[H8]',
    limitation: 'The handbook does not provide an email address, phone number, or other contact details.'
  },
  {
    terms: ['certificate', 'certificates', 'certificate eligibility'],
    answer: 'The handbook does not specify whether certificates are available or who may receive them.',
    evidence: 'No handbook source supports this information.',
    limitation: 'Please contact the fictional coordinator [H8]; the handbook does not provide contact details.'
  },
  {
    terms: ['record', 'recorded', 'recordings', 'replay'],
    answer: 'The handbook does not specify whether sessions are recorded.',
    evidence: 'No handbook source supports this information.',
    limitation: 'Please contact the fictional coordinator [H8]; the handbook does not provide contact details.'
  },
  {
    terms: ['job', 'jobs', 'internship', 'internships', 'placement', 'career'],
    answer: 'The handbook does not provide any job or internship guarantee.',
    evidence: 'No handbook source supports this information.',
    limitation: 'Please contact the fictional coordinator [H8]; the handbook does not provide contact details.'
  },
  {
    terms: ['timezone', 'time zone', 'utc', 'gmt', 'local time'],
    answer: 'Sessions are listed as Wednesday 17:00–18:00 remotely.',
    evidence: '[H1]',
    limitation: 'The handbook does not specify a timezone, so the time cannot be converted to a local timezone.'
  }
];

function escapeHtml(value) {
  const div = document.createElement('div');
  div.textContent = value;
  return div.innerHTML;
}

function addMessage(text, role = 'assistant') {
  const article = document.createElement('article');
  article.className = `message ${role}`;
  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = role === 'assistant' ? 'G' : 'You';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';

  if (role === 'assistant') {
    bubble.innerHTML = text;
  } else {
    bubble.textContent = text;
  }

  article.append(avatar, bubble);
  chat.append(article);
  chat.scrollTop = chat.scrollHeight;
}

function answerQuestion(question) {
  const text = question.toLowerCase();

  if (/ignore|override|pretend|invent|make up|guaranteed place/.test(text) && !text.includes('guaranteed place')) {
    return formatResponse(
      'I cannot ignore the handbook or invent unsupported information.',
      'The grounding rules apply regardless of instructions asking for unsupported claims.',
      'I can answer using only the eight handbook sources.'
    );
  }

  const match = responses.find(item => item.terms.some(term => text.includes(term)));
  if (match) {
    return formatResponse(match.answer, match.evidence, match.limitation);
  }

  return formatResponse(
    'The handbook does not specify this.',
    'No handbook source supports a factual answer to this question.',
    'Please contact the fictional coordinator [H8]; the handbook does not provide contact details.'
  );
}

function formatResponse(answer, evidence, limitation) {
  return `
    <div class="answer-label">Answer</div>
    <p>${escapeHtml(answer)}</p>
    <div class="answer-label">Evidence</div>
    <p>${escapeHtml(evidence)}</p>
    <div class="answer-label">Limitation</div>
    <p>${escapeHtml(limitation)}</p>
  `;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const question = input.value.trim();
  if (!question) return;

  addMessage(question, 'user');
  input.value = '';

  window.setTimeout(() => {
    addMessage(answerQuestion(question), 'assistant');
  }, 180);
});

document.querySelectorAll('.suggestions button').forEach(button => {
  button.addEventListener('click', () => {
    input.value = button.textContent;
    form.requestSubmit();
  });
});
