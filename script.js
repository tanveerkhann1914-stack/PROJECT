// -------------------------
// 50 QUESTIONS
// -------------------------
const allQuestions = [
    { q: "What does HTML stand for?", opt: ["Hyper Text Markup Language", "High Tool Machine Language", "Hyperlinks Tool Marking Language", "None"], ans: 0 },
    { q: "Which tag creates a paragraph?", opt: ["p", "para", "pg", "text"], ans: 0 },
    { q: "Choose the correct opening tag.", opt: ["</html>", "<html>", "</head>", "<body/>"], ans: 1 },
    { q: "Which tag inserts an image?", opt: ["img", "image", "src", "pic"], ans: 0 },
    { q: "Which attribute is used for image link?", opt: ["href", "link", "src", "ref"], ans: 2 },
    { q: "Which tag is used for a line break?", opt: ["break", "lb", "br", "line"], ans: 2 },
    { q: "HTML files are saved with?", opt: [".html", ".htl", ".web", ".xml"], ans: 0 },
    { q: "Full form of CSS?", opt: ["Creative Style System", "Cascading Style Sheets", "Color Style Syntax", "Coding Sheet System"], ans: 1 },
    { q: "Which makes text bold?", opt: ["b", "i", "u", "p"], ans: 0 },
    { q: "Which makes text italic?", opt: ["i", "it", "em", "mark"], ans: 0 },

    // 40 more simple questions
    { q: "Which creates a list?", opt: ["ul", "u", "list", "mark"], ans: 0 },
    { q: "Which links a CSS file?", opt: ["link", "css", "style", "import"], ans: 0 },
    { q: "Which is a self-closing tag?", opt: ["p", "html", "img", "body"], ans: 2 },
    { q: "Add a hyperlink using?", opt: ["a", "link", "ref", "url"], ans: 0 },
    { q: "Which is NOT an HTML heading?", opt: ["h1", "h6", "h7", "h3"], ans: 2 },
    { q: "Which creates a checkbox?", opt: ["input type='box'", "check", "input type='checkbox'", "cb"], ans: 2 },
    { q: "HTML is a ______ language.", opt: ["Programming", "Scripting", "Markup", "Machine"], ans: 2 },
    { q: "Which tag creates a table?", opt: ["table", "tab", "tbl", "t"], ans: 0 },
    { q: "Which color format is valid?", opt: ["color=blue", "color:#fff", "blue()", "style:blue"], ans: 1 },
    { q: "Which shows big text?", opt: ["big", "large", "bigger", "xl"], ans: 0 },

    // Continue until 50 (simplified)
    { q: "Which tag creates a form?", opt: ["form", "input", "fill", "box"], ans: 0 },
    { q: "Which gives placeholder text?", opt: ["hint", "watermark", "placeholder", "text"], ans: 2 },
    { q: "HTML comments use?", opt: ["//", "/* */", "", "#"], ans: 2 },
    { q: "Which defines a division?", opt: ["div", "dv", "divide", "section"], ans: 0 },
    { q: "Which plays a video?", opt: ["movie", "media", "video", "mp4"], ans: 2 },
    { q: "Which makes ordered list?", opt: ["ul", "ol", "list", "order"], ans: 1 },
    { q: "Which adds input field?", opt: ["input", "box", "enter", "field"], ans: 0 },
    { q: "Root tag?", opt: ["start", "html", "body", "page"], ans: 1 },
    { q: "Tooltip uses?", opt: ["title", "hover", "tip", "alt"], ans: 0 },
    { q: "Button tag?", opt: ["btn", "button", "click", "press"], ans: 1 },
    { q: "Open link in new tab?", opt: ["new", "_blank", "tab", "open"], ans: 1 },
    { q: "Which inserts audio?", opt: ["audio", "sound", "music", "mp3"], ans: 0 },
    { q: "Dropdown?", opt: ["drop", "select", "choose", "pick"], ans: 1 },
    { q: "Label tag?", opt: ["tag", "label", "lb", "text"], ans: 1 },
    { q: "Inline CSS uses?", opt: ["style", "css", "inline", "font"], ans: 0 },
    { q: "Code text tag?", opt: ["code", "pre", "text", "dev"], ans: 0 },
];

// PICK 15 RANDOM QUESTIONS
const questions = allQuestions.sort(() => Math.random() - 0.5).slice(0, 15);

let index = 0;
let answers = {};

// -------------------------
// Main Quiz Logic Functions
// -------------------------

function startQuiz() {
    document.getElementById("startPage").style.display = "none";
    document.getElementById("quizPage").style.display = "flex";
    loadQuestion();
}

function loadQuestion() {
    let q = questions[index];

    document.getElementById("qNumber").innerText = index + 1;
    document.getElementById("qText").innerText = q.q;

    let optBox = document.getElementById("optionsHere");
    optBox.innerHTML = "";

    q.opt.forEach((text, i) => {
        let div = document.createElement("div");
        div.className = "option";
        div.innerText = text;

        if (answers[index] === i) div.classList.add("selected");

        div.onclick = () => {
            answers[index] = i;
            // Reload the question to update the visual selection immediately
            loadQuestion(); 
        };

        optBox.appendChild(div);
    });
}

function nextQuestion() {
    if (index < questions.length - 1) { // Changed 14 to questions.length - 1 for robustness
        index++;
        loadQuestion();
    }
}

function prevQuestion() {
    if (index > 0) {
        index--;
        loadQuestion();
    }
}

function submitQuiz() {
    let score = 0;
    questions.forEach((q, i) => {
        // Check if an answer was selected and if it matches the correct answer
        if (answers[i] !== undefined && answers[i] === q.ans) score++;
    });

    document.getElementById("quizPage").style.display = "none";
    document.getElementById("resultPage").style.display = "flex";
    document.getElementById("score").innerText = "Your Score: " + score + " / " + questions.length;
}

function restart() {
    window.location.reload();
}