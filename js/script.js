
window.onload = function () {
    const greeting = document.createElement("p");
    const hour = new Date().getHours();
    let message;

    if (hour < 12) {
        message = "Good morning! Start your day with a fresh brew ";
    } else if (hour < 18) {
        message = "Good afternoon! A coffee break sounds perfect now ";
    } else {
        message = "Good evening! Unwind with your favorite cup ";
    }

    greeting.textContent = message;
    greeting.style.textAlign = "center";
    greeting.style.fontWeight = "bold";
    greeting.style.marginTop = "10px";

    document.body.prepend(greeting);
};


function validateForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields before submitting!");
        return false;
    }

    alert("Thank you for contacting Café Aroma!");
    return true;
}

const feedbackForm = document.getElementById('feedbackForm');
if(feedbackForm){
    feedbackForm.addEventListener('submit', function(e){
        e.preventDefault();
        document.getElementById('thankYouMsg').style.display = 'block';
        feedbackForm.style.display = 'none';
    });

const questions = document.querySelectorAll('.faq-item .question');
questions.forEach(q => {
    q.addEventListener('click', () => {
        const answer = q.nextElementSibling;
        answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
    });
});