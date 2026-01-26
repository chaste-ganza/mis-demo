const API_URL = "http://localhost:3000";


function checkServer() {
  fetch(`${API_URL}/health`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("output").innerText =
        "Server Status: " + data.message;
    })
    .catch(() => {
      document.getElementById("output").innerText =
        "Cannot connect to server";
    });
}

function getStudents() {
  fetch(`${API_URL}/api/v1/students`)
    .then(res => res.json())
    .then(data => {
      let html = "<h3>Students</h3>";

      data.forEach(student => {
        html += `<p>${student.name}</p>`;
      });

      document.getElementById("output").innerHTML = html;
    })
    .catch(() => {
      document.getElementById("output").innerText =
        "Failed to load students";
    });
}
