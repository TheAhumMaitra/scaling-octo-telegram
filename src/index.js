
function calculate() {
    let computer_science_grade = parseInt(document.getElementById("cs").value);
    let finance = parseInt(document.getElementById("fi").value);
    let psychology_grade = parseInt(document.getElementById("pycy").value);
    let law_grade = parseInt(document.getElementById("law").value);

    let marks_obtained = computer_science_grade + finance + psychology_grade + law_grade;
    let total = 400;
    let percentage = ((marks_obtained / total) * 100).toFixed(2);

        document.getElementById("percentage").innerHTML = `<h2 class="text-blue-800 font-semibold">Total percentage :</h2> <h1 class="text-green-500 font-bold"> ${percentage}% </h1>`;


}
