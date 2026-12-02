
const mallet = document.getElementById("mallet");
const meterFill = document.getElementById("meterFill");
const bell = document.getElementById("bell");
const gameMessage = document.getElementById("gameMessage");
const retryButton = document.getElementById("retryButton");

const criticalComment = document.getElementById("criticalComment");
const criticalComment2 = document.getElementById("criticalComment2");
const explainButton = document.getElementById("explainButton");
const commentExplanation = document.getElementById("commentExplanation");
const commentArea = document.querySelector(".comment-area");

// Replace these with your own writing
const comments = [
  {
    criticism: "Women can't be funny.",
    explanation: "Myth. There is no biological evidence showing that women are less funny than men. This stereotype is rooted in social bias and subjective opinions of (usually) ugly men."
  },
  {
    criticism: "\"Yeah, she's like a 6/10\"",
    explanation: "First of all, ew. Also, this is one dumb person's opinion. Who cares? You could be the prettiest shade of blue and someone's favorite color could be green."
  },
  {
    criticism: "I love goth girls. I need a dommy mommy.",
    explanation: "Honey. No matter what new stereotype is floating around, you don't have to change yourself to fit someone else's fantasy. The way you dress doesn't define your personality, and you don't exist for some rando's sexual gratification."
  }
];

const secondComment = {
  criticism: "\"An emotional partner is an emotionally intelligent partner\"",
  explanation:"Not necessarily. If your partner constantly asks you for advice and treats you like their therapist, is that really emotional intelligence?"
};

let hasSwung = false;
let swingCount = 0;
let currentComment;

let swingTimer;
let commentTimer;
let resultTimer;

// SWING THE MALLET
mallet.addEventListener("click", function() {

  if (hasSwung) return;

  hasSwung = true;
  swingCount++;

  mallet.disabled = true;
  gameMessage.textContent = "let's do this...";

  // Hide old comments and explanation
  criticalComment.hidden = true;
  criticalComment2.hidden = true;
  explainButton.hidden = true;
  commentExplanation.hidden = true;
  explainButton.textContent = "my answer ▾";

  // Choose which comment appears
  if (swingCount % 2 === 1) {

    // ODD SWINGS: right side
    const randomIndex = Math.floor(Math.random() * comments.length);
    currentComment = comments[randomIndex];

    commentArea.style.left = "100%";
    commentArea.style.right = "auto";
    commentArea.style.top = "135px";
    commentArea.style.marginLeft = "20px";
    commentArea.style.marginRight = "0";

    commentTimer = setTimeout(function() {
      criticalComment.textContent = currentComment.criticism;
      criticalComment.hidden = false;
    }, 800);

  } else {

    // EVEN SWINGS: left side
    currentComment = secondComment;

    commentArea.style.left = "auto";
    commentArea.style.right = "100%";
    commentArea.style.top = "225px";
    commentArea.style.marginLeft = "0";
    commentArea.style.marginRight = "15px";

    commentTimer = setTimeout(function() {
      criticalComment2.textContent = currentComment.criticism;
      criticalComment2.hidden = false;
    }, 800);

  }

  // Swing animation
  mallet.classList.add("swinging");

  // Random strength between 20 and 100
  const strength = Math.floor(Math.random() * 81) + 20;

  // Raise the meter
  swingTimer = setTimeout(function() {
    meterFill.style.height = strength + "%";
  }, 450);

  // Show result and explanation button
  resultTimer = setTimeout(function() {

    if (strength >= 90) {
      bell.classList.add("ringing");
      gameMessage.textContent =
        "YOU DID IT! But somehow you're still too much. Isn't it exhausting?";
    } else if (strength >= 60) {
      gameMessage.textContent =
        "Almost there. You can put in more effort.";
    } else {
      gameMessage.textContent =
        "Not enough!";
    }

    explainButton.hidden = false;

  }, 1700);

});

// OPEN AND CLOSE EXPLANATION
explainButton.addEventListener("click", function() {

  commentExplanation.textContent = currentComment.explanation;
  commentExplanation.hidden = !commentExplanation.hidden;

  if (commentExplanation.hidden) {
    explainButton.textContent = "my answer▾";
  } else {
    explainButton.textContent = "close explanation ▴";
  }

});

// TAKE ANOTHER SWING
retryButton.addEventListener("click", function() {

  clearTimeout(swingTimer);
  clearTimeout(commentTimer);
  clearTimeout(resultTimer);

  hasSwung = false;
  mallet.disabled = false;

  mallet.classList.remove("swinging");
  bell.classList.remove("ringing");

  meterFill.style.height = "0%";

  criticalComment.hidden = true;
  criticalComment2.hidden = true;
  explainButton.hidden = true;
  commentExplanation.hidden = true;

  explainButton.textContent = "my answer▾";

  gameMessage.textContent =
    "click the hammer to test your strength!";

});
