//global variables 
let answers = [];
let isDark = false;

let user = {
    name: "Guest",
    discount: 0
};
//function without parameters, returns value
function calculateScore() {
    let score = 0;

    let selected = document.querySelectorAll('input[type="radio"]:checked');
    
    // for loop
    for (let i = 0; i < selected.length; i++) {
        score += Number(selected[i].value);
    }
    return score;
}
//function with parameters, returns value
function getDiscount(score) {
    if (score <= 20) {
        return 5;
    } else if (score <= 40) {
        return 10;
    } else {
        return 20;
    }
}
//function with switch
function getDiscountMessage(discount) {
    let message = "";

    switch (discount) {
        case 5:
            message = "Starter discount unlocked.";
            break;
        case 10:
            message = "Great choice! You unlocked medium discount.";
            break;
        case 20: 
            message = "Excellent! You unlocked maximum discount.";
            break;
        default: 
            message = "No discount available.";
    }
    return message;
}
//checking if all questions are answered 
function validateQuiz() {
    let q1 = document.querySelector('input[name="q1"]:checked');
    let q2 = document.querySelector('input[name="q2"]:checked');

    if(!q1 || !q2) {
        return false;
    }
    return true;
}
// adding quiz result to history using createElement + appendChild
function addToHistory(score, discount) {
    let historyList = document.getElementById("historyList");

    let item = document.createElement("li");
    item.className = "quiz-item";
    item.textContent = "Score: " + score + " | Discount: " + discount + "%";

    historyList.appendChild(item);
}

// removing all history items using while loop
function clearHistory() {
    let historyList = document.getElementById("historyList");

    while (historyList.firstChild) {
        historyList.firstChild.remove();
    }

    let result = document.getElementById("result");
    result.textContent = "History cleared.";
}

//function: show result
function showResult() {
    let result = document.getElementById("result");

    if(!validateQuiz()) {
        result.textContent = "Please answer all quiz questions first!";
        return;
    }
    let score = calculateScore();
    let discount = getDiscount(score);
    let message = getDiscountMessage(discount);
    addToHistory(score, discount);

    user.discount = discount;
    answers.push({
        score: score,
        discount: discount
    });

    result.textContent = "Your discount: " + discount + "%. " + message;

}
// showing getElementsByClassName and while loop
function styleTeamCards() {
    let cards = document.getElementsByClassName("team-member");
    let i = 0;

    while (i < cards.length) {
        cards[i].style.padding = "10px";
        cards[i].style.borderRadius = "10px";
        i++;
    }
}

// showing getElementsByTagName, continue, break
function styleSections() {
    let sections = document.getElementsByTagName("section");

    for (let i = 0; i < sections.length; i++) {
        if (sections[i].id === "contact") {
            continue;
        }

        sections[i].style.marginBottom = "10px";

        if (i > 10) {
            break;
        }
    }
}

// toggle theme
function toggleTheme() {
    document.body.classList.toggle("dark");
    isDark = !isDark;

    let themeBtn = document.getElementById("themeBtn");

    if (isDark) {
        themeBtn.textContent = "Light Theme";
    } else {
        themeBtn.textContent = "Dark Theme";
    }
}

// inline event function
function highlightHeading() {
    let heading = document.querySelector("#quiz h2");
    heading.style.color = "darkolivegreen";
}

// wait for page load
document.addEventListener("DOMContentLoaded", function () {
    styleTeamCards();
    styleSections();

    let submitBtn = document.getElementById("submitBtn");
    if (submitBtn) {
        submitBtn.addEventListener("click", showResult);
    }

    let clearBtn = document.getElementById("clearBtn");
    if (clearBtn) {
        clearBtn.addEventListener("click", clearHistory);
    }

    let themeBtn = document.getElementById("themeBtn");
    if (themeBtn) {
        themeBtn.addEventListener("click", toggleTheme);
    }

    // event by tag example
    let buttons = document.getElementsByTagName("button");
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener("mouseover", function () {
            this.style.opacity = "0.9";
        });

        buttons[i].addEventListener("mouseout", function () {
            this.style.opacity = "1";
        });
    }
});