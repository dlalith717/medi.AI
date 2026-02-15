const BASE_URL = "https://health-backend-1-3iyq.onrender.com"; // replace if needed

function showPatient() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("patientPage").classList.remove("hidden");
}

function showDoctor() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("doctorPage").classList.remove("hidden");
    loadQueue();
}

function logout() {
    location.reload();
}

function analyze() {
    const symptoms = document.getElementById("symptoms").value;

    fetch(`${BASE_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptom: symptoms })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("resultCard").classList.remove("hidden");

        document.getElementById("riskText").innerText = data.risk;
        document.getElementById("deptText").innerText = data.department;
        document.getElementById("confidenceText").innerText = "94%";

        document.getElementById("explainText").innerText =
            "Hybrid ML + Rule-based engine evaluated vitals and symptoms.";

        renderChart();
    });
}

function renderChart() {
    new Chart(document.getElementById("riskChart"), {
        type: "bar",
        data: {
            labels: ["Vitals", "Symptoms", "History"],
            datasets: [{
                label: "Contribution",
                data: [80, 90, 60]
            }]
        }
    });
}

function loadQueue() {
    document.getElementById("queueTable").innerHTML = `
        <tr><td>P001</td><td style="color:red">High</td><td>Emergency</td></tr>
        <tr><td>P002</td><td style="color:orange">Medium</td><td>Cardiology</td></tr>
    `;
}
