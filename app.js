const form = document.getElementById("readingForm");
const tbody = document.getElementById("tbody");
const clearBtn = document.getElementById("clearBtn");

function loadData() {
    return JSON.parse(localStorage.getItem("readings") || "[]");
}
function saveData(arr) {
    localStorage.setItem("readings", JSON.stringify(arr));
}
function render() {
    const data = loadData();
    tbody.innerHTML = "";
    data.forEach(r => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
      <td>${r.time}</td>
      <td>${r.flow}</td>
      <td>${r.pressure}</td>
      <td>${r.head}</td>
    `;
        tbody.appendChild(tr);
    });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const flow = document.getElementById("flow").value;
    const pressure = document.getElementById("pressure").value;
    const head = document.getElementById("head").value;

    const data = loadData();
    data.unshift({
        time: new Date().toLocaleString(),
        flow: Number(flow).toFixed(3),
        pressure: Number(pressure).toFixed(3),
        head: Number(head).toFixed(3)
    });
    saveData(data);
    form.reset();
    render();
});

clearBtn.addEventListener("click", () => {
    localStorage.removeItem("readings");
    render();
});

render();
