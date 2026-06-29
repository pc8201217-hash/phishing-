function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function showExample() {
  const example = document.getElementById('emailExample');
  example.classList.toggle('hidden');
  if (!example.classList.contains('hidden')) {
    example.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// Scroll progress bar
window.onscroll = function() {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  document.getElementById('progressBar').style.width = scrolled + '%';
};

const questions = [
  {
    q: "Email from 'no-reply@amazon.com' saying 'Your order #123 has shipped'",
    a: "real"
  },
  {
    q: "SMS: 'Your SBI account locked. Verify here: bit.ly/sbi-kyc'",
    a: "phish"
  },
  {
    q: "Email: 'Google Security Alert: New sign-in from Chrome on Windows'",
    a: "real"
  },
  {
    q: "Call from 'Bank Manager' asking for OTP to stop fraud",
    a: "phish"
  },
  {
    q: "Email from 'support@micros0ft.com' with invoice.pdf.exe attachment",
    a: "phish"
  }
];

let currentQ = 0;

function loadQuestion() {
  document.getElementById('quizQuestion').innerText = questions[currentQ].q;
  document.getElementById('quizResult').innerText = "";
}

function checkAnswer(userAnswer) {
  const correct = questions[currentQ].a;
  const result = document.getElementById('quizResult');
  if (userAnswer === correct) {
    result.innerHTML = '<i class="fa-solid fa-circle-check"></i> Correct! Good catch.';
    result.style.color = "#22c55e";
  } else {
    result.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> Wrong! That was ' + correct + '. Stay alert!';
    result.style.color = "#ef4444";
  }
}

function nextQuestion() {
  currentQ = (currentQ + 1) % questions.length;
  loadQuestion();
}

window.onload = loadQuestion;