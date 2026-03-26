// 1. Add this at the very top of your script.js to store results
let quizResults = {
    q1: "Not Answered",
    q2: "Not Answered",
    q3: "Not Answered"
};

// Function to handle page navigation
function navigateTo(pageId) {
    // 1. First, hide ALL pages instantly
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
        page.classList.add('hidden');
    });

    // 2. Find the page we want to show
    const target = document.getElementById(pageId);

    // 3. Show it
    if (target) {
        target.classList.remove('hidden');
        // A tiny delay ensures the fade-in animation plays smoothly
        setTimeout(() => {
            target.classList.add('active');
        }, 10);
    } else {
        console.error("❌ Error: Could not find a section with id: " + pageId);
    }
}

// Music Player
function playMusic() {
    const audio = document.getElementById('bg-music');
    if (audio && audio.paused) {
        audio.play().catch(e => console.log("Audio waiting for interaction"));
    }
}

// Quiz Logic
// Function to check answer and reveal the "Next" button for that specific step
// 2. Update your checkStep function to record the answer
function checkStep(stepNumber, isCorrect, btnElement) {
    const feedback = document.getElementById('quiz-feedback');
    const nextBtn = document.getElementById(stepNumber === 3 ? 'after-quiz-btn' : `next-${stepNumber}`);

    if (isCorrect) {
        // Record the answer text for your email
        quizResults[`q${stepNumber}`] = btnElement.innerText; 

        btnElement.style.background = "#2ecc71";
        btnElement.style.color = "white";
        feedback.innerText = "Yesss! 🎉";
        
        if (typeof confetti === 'function') {
            confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
        }
        nextBtn.classList.remove('hidden');
    } else {
        btnElement.style.background = "#e74c3c";
        btnElement.style.color = "white";
        feedback.innerText = "Nope! Guess again 😜";
    }
}

// Function to transition between questions
function nextStep(nextId) {
    // Clear feedback
    document.getElementById('quiz-feedback').innerText = "";
    
    // Hide current step
    const currentStep = document.querySelector('.quiz-step[style*="display: block"]') || document.getElementById('step-1');
    currentStep.style.display = "none";

    // Show next step
    const nextStep = document.getElementById(`step-${nextId}`);
    if (nextStep) {
        nextStep.style.display = "block";
    }
}

// Function to Send Wish via Email
// 1. The updated Send Wish function (Stops at the photo)
function sendWish() {
    const wishText = document.getElementById('wish-input').value;
    const btn = document.querySelector("#page-wish .btn-primary");
    const successMusic = document.getElementById('success-music');
    const oldMusic = document.getElementById('bg-music');

    if (wishText.trim() === "") {
        alert("Hey! You have to make a wish first! 😠");
        return;
    }

    btn.innerText = "Just Wait a Second...  🚀";
    btn.disabled = true;

    const templateParams = {
        message: wishText,
        quiz_data: `Q1: ${quizResults.q1} | Q2: ${quizResults.q2} | Q3: ${quizResults.q3}`
    };

    emailjs.send('service_v03xfet', 'template_veftsxo', templateParams)
        .then(function(response) {
            // 1. Stop the background music
            if (oldMusic) {
                oldMusic.pause();
                oldMusic.currentTime = 0; 
            }

            // 2. Play the Success Music IMMEDIATELY
            if (successMusic) {
                successMusic.volume = 0.5; // Start at 50% volume
                successMusic.play().catch(e => console.log("Music blocked by browser: ", e));
            }

            // 3. Celebrate and Move
            confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
            navigateTo('page-success');

        }, function(error) {
            btn.innerText = "Error. Try again.";
            btn.disabled = false;
            alert("Oops! Something went wrong.");
        });
}

// 2. NEW FUNCTION: Triggered when she clicks the button on the photo page
function playFinalVideo() {
    // Navigate to the video slide
    navigateTo('page-video');
    
    const video = document.getElementById('final-video');
    if (video) {
        // Ensure success music is paused if it was playing
        const successMusic = document.getElementById('success-music');
        if (successMusic) successMusic.pause();

        // Play the 9:16 video
        video.play().catch(error => {
            console.log("Video playback failed:", error);
        });
    }
}

// 1. Function checks the answer for Question 1
function checkAnswer1(element, status) {
    // ... Your existing code to change button colors (green/red) goes here ...

    // Logic: If the answer is correct (or just selected), show the Next button
    // If you only want them to proceed if the answer is CORRECT:
    if (status === 'correct') {
        document.getElementById('next-btn').style.display = 'inline-block';
    } 
    
    // OR, if you want to let them proceed regardless of right/wrong:
    // document.getElementById('next-btn').style.display = 'inline-block';
}

// 2. Function handles the switch from Q1 to Q2
function goToNextQuestion() {
    // Hide the first question block
    document.getElementById('question-1-block').style.display = 'none';
    
    // Show the second question block
    document.getElementById('question-2-block').style.display = 'block';
}


// Function to validate the Login Quiz
function validateLogin() {
    const ans1 = document.getElementById('login-q1').value.trim().toLowerCase();
    const ans2 = document.getElementById('login-q2').value.trim().toLowerCase();
    const errorMsg = document.getElementById('login-error');

    // Specific logic: Q1 = Adrak, Q2 = Gullu
    if (ans1 === "adrak" && ans2 === "gullu") {
        // Success!
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 }
            });
        }
        // Move to the Memories page
        navigateTo('page-memories');
    } else {
        // Fail
        errorMsg.innerText = "Wrong answers! You aren't my Aaloo! 🤨";
        
        // Shake effect for the button
        const btn = document.querySelector("#page-login .btn-primary");
        btn.classList.add("shake");
        setTimeout(() => btn.classList.remove("shake"), 500);
    }
}

// Modify your existing navigateTo slightly to clear error messages
function navigateTo(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
        page.classList.add('hidden');
    });

    const target = document.getElementById(pageId);
    if (target) {
        target.classList.remove('hidden');
        setTimeout(() => {
            target.classList.add('active');
        }, 10);
    }
}

