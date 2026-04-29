// Register
function register() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user == "" || pass == "") {
        document.getElementById("msg").innerText = "Fill all fields!";
        return;
    }

    localStorage.setItem("username", user);
    localStorage.setItem("password", pass);

    document.getElementById("msg").innerText = "Registered Successfully!";
}

// Login
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let storedUser = localStorage.getItem("username");
    let storedPass = localStorage.getItem("password");

    if(user === storedUser && pass === storedPass) {
        window.location.href = "quiz.html";
    } else {
        document.getElementById("msg").innerText = "Invalid Login!";
    }
}

// Quiz Questions
if(document.getElementById("quiz")) {

    const questions = [
        {
            q: "HTML stands for?",
            a: ["Hyper Text Markup Language", "High Text Machine", "Hyper Tabular", "None"],
            correct: 0
        },
        {
            q: "CSS is used for?",
            a: ["Styling", "Programming", "Database", "Server"],
            correct: 0
        },
        {
            q: "JS is?",
            a: ["Scripting Language", "Markup", "Database", "None"],
            correct: 0
        }
    ];

    let output = "";

    questions.forEach((item, index) => {
        output += `<p>${item.q}</p>`;
        item.a.forEach((opt, i) => {
            output += `<input type="radio" name="q${index}" value="${i}">${opt}<br>`;
        });
    });

    document.getElementById("quiz").innerHTML = output;

    window.submitQuiz = function() {
        let score = 0;

        questions.forEach((item, index) => {
            let ans = document.querySelector(`input[name="q${index}"]:checked`);
            if(ans && parseInt(ans.value) === item.correct) {
                score++;
            }
        });

        localStorage.setItem("score", score);
        window.location.href = "result.html";
    }
}
// Timer
let time = 30;
let timer = setInterval(() => {
    if(document.getElementById("timer")) {
        document.getElementById("timer").innerText = "Time: " + time;
        time--;

        if(time < 0) {
            clearInterval(timer);
            submitQuiz();
        }
    }
}, 1000);
function logout() {
    window.location.href = "index.html";
}


// Load certificate data
if(document.getElementById("name")) {
    let user = localStorage.getItem("username");
    let score = localStorage.getItem("score") || 0;
    let total = 3;
    let percent = (score / total) * 100;

    document.getElementById("name").innerText = user;
    document.getElementById("marks").innerText =
        "Score: " + score + "/" + total + " (" + percent + "%)";
}

// Download certificate (simple screenshot)
function downloadCert() {
    html2canvas(document.getElementById("certificate")).then(canvas => {
        let link = document.createElement("a");
        link.download = "certificate.png";
        link.href = canvas.toDataURL();
        link.click();
    });
}