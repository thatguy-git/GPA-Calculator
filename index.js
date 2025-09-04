function calculateCumulativeGrade() {
    // Get all course unit and grade inputs
    const courseUnits = document.querySelectorAll('input[placeholder="Input unit"]');
    const grades = document.querySelectorAll('input[placeholder="Input grade"]');
    
    let totalPoints = 0;
    let totalUnits = 0;

    // Loop through each course
    for (let i = 0; i < courseUnits.length; i++) {
        const unit = parseFloat(courseUnits[i].value);
        const gradeInput = grades[i].value.toUpperCase();
        
        // Skip if course unit is empty
        if (!courseUnits[i].value) continue;

        // Converting letter grades to grade points
        let gradePoint;
        switch (gradeInput) {
            case 'A': gradePoint = 5; break;
            case 'B': gradePoint = 4; break;
            case 'C': gradePoint = 3; break;
            case 'D': gradePoint = 2; break;
            case 'E': gradePoint = 1; break;
            case 'F': gradePoint = 0; break;
            default:
                alert(`Invalid grade entered: ${gradeInput}`);
                return;
        }

        // Calculating points for this course
        totalPoints += unit * gradePoint;
        totalUnits += unit;
    }

    // Calculating GPA
    const gpa = totalUnits > 0 ? (totalPoints / totalUnits).toFixed(2) : 0;

    // Displaying results
    document.getElementById('cummulative_grade').value = gpa;

    // Setting status based on GPA
    const status = document.getElementById('status');
    if (gpa >= 4.5) status.value = "First Class";
    else if (gpa >= 3.5) status.value = "Second Class Upper";
    else if (gpa >= 2.5) status.value = "Second Class Lower";
    else if (gpa >= 1.5) status.value = "Third Class";
    else status.value = "Fail";
}

function calculateGrade(score) {
    // Convert input to number and validate
    const numericalScore = Number(score);

    // Check if input is valid
    if (isNaN(numericalScore) || numericalScore < 0 || numericalScore > 100) {
        return 'Invalid Score';
    }

    // Calculate grade using if statements
    if (numericalScore >= 70) {
        return 'A';
    } else if (numericalScore >= 60) {
        return 'B';
    } else if (numericalScore >= 50) {
        return 'C';
    } else if (numericalScore >= 45) {
        return 'D';
    } else if (numericalScore >= 40) {
        return 'E';
    } else {
        return 'F';
    }
}

const scoreInputs = document.querySelectorAll('input[placeholder="Input score"]');

scoreInputs.forEach(input => {
    input.addEventListener('input', function () {
        const score = this.value;
        const grade = calculateGrade(score);

        // Find the closest parent tr and then find the grade input within it
        const parentRow = this.closest('tr');
        const gradeInput = parentRow.querySelector('input[placeholder="Input grade"]');



        // Update the grade input
        if (grade !== 'Invalid Score') {
            gradeInput.value = grade;
        } else {
            gradeInput.value = '';
        }
    });
});

function printResults() {
    // Hide the print and calculate buttons before printing
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => button.style.display = 'none');
    
    // Print the page
    window.print();
    
    // Show the buttons again after printing
    buttons.forEach(button => button.style.display = 'inline-block');
}

