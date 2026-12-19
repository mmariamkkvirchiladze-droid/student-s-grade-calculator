
const form = document.getElementById("gradeForm");

const errorMessage = document.getElementById("errorMessage");
const result = document.getElementById("result");

// ფორმის მონაცემების მიღება
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // პირველი ნაბიჯი - სახელის მიღება
    const name = document.getElementById("studentName").value.trim();

    // მეორე ნაბიჯი - ქულის მიღება
    const input = document.getElementById("studentScore").value.trim();

    // სახელის ვალიდაცია
    if (!/^[a-zA-Zა-ჰ\s]+$/.test(name) || name === "") {
        errorMessage.textContent = "გთხოვ, შეიყვანე სახელი მხოლოდ ასოებით!";
        result.classList.add("hidden");
        return;
    }

    // ქულის ვალიდაცია
    if (!/^-?\d+(\.\d+)?$/.test(input)) {
        errorMessage.textContent = "გთხოვ, შეიყვანე ქულა მხოლოდ ციფრებით!";
        result.classList.add("hidden");
        return;
    }

    // String-ის Number-ად გარდაქმნა
   const numericScore = Number(input);

if (numericScore > 100 || numericScore < 0) {
    errorMessage.textContent = "ქულა უნდა იყოს 0-დან 100-მდე!";
    result.classList.add("hidden");
    return;
}

const score = Math.round(numericScore);

    errorMessage.textContent = "";

    let grade;

    // მესამე ნაბიჯი - შეფასების განსაზღვრა
    if (score >= 90) {
        grade = "A";
    } else if (score >= 80) {
        grade = "B";
    } else if (score >= 70) {
        grade = "C";
    } else if (score >= 60) {
        grade = "D";
    } else if (score >= 51) {
        grade = "E";
    } else {
        grade = "F";
    }

    // მეოთხე ნაბიჯი - ჩაბარების სტატუსი
    const status = score >= 51 ? "passed" : "not passed";

    // მეხუთე ნაბიჯი - შეტყობინების განსაზღვრა
    let message;

    switch (grade) {
        case "A":
            message = "Excellent!";
            break;

        case "B":
            message = "Very good!";
            break;

        case "C":
            message = "Good!";
            break;

        case "D":
            message = "You passed!";
            break;

        case "E":
            message = "You passed!";
            break;

        case "F":
            message = "You failed!";
            break;

        default:
            message = "Invalid grade";
    }

    // მეექვსე ნაბიჯი - შედეგების გამოტანა HTML-ში
    document.getElementById("resultName").textContent = name;

document.getElementById("resultScore").textContent = score;

document.getElementById("resultGrade").textContent = grade;

document.getElementById("resultStatus").textContent = status;

document.getElementById("resultMessage").textContent = message;

// მეშვიდე ნაბიჯი - შეფასების შესაბამისი ფერის მინიჭება

result.classList.remove(
    "grade-A",
    "grade-B",
    "grade-C",
    "grade-D",
    "grade-E",
    "grade-F"
);

result.classList.add(`grade-${grade}`);

result.classList.remove("hidden");
});
