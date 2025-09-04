// Switch between calculator modes
document.querySelectorAll(".mode-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".panel").forEach(p => (p.style.display = "none"));
    document.getElementById(btn.dataset.target).style.display = "block";
  });
});

// Append character
function append(val, displayId) {
  const disp = document.getElementById(displayId);
  disp.textContent = disp.textContent === "0" ? val : disp.textContent + val;
}

// Clear display
function clearDisplay(displayId) {
  document.getElementById(displayId).textContent = "0";
}

// Calculate expression
function calculate(displayId) {
  const disp = document.getElementById(displayId);
  try {
    disp.textContent = eval(disp.textContent);
  } catch {
    disp.textContent = "Error";
  }
}

// Factorial
function factorial(n) {
  return n <= 1 ? 1 : n * factorial(n - 1);
}
function factorialBtn(displayId) {
  const disp = document.getElementById(displayId);
  try {
    disp.textContent = factorial(eval(disp.textContent));
  } catch {
    disp.textContent = "Error";
  }
}

// --- Programmer Mode ---
const progPanels = document.querySelectorAll(".prog-panel");
const progTabs = document.querySelectorAll(".prog-tab");

progTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    progPanels.forEach(p => (p.style.display = "none"));
    document.getElementById("tab-" + tab.dataset.tab).style.display = "flex";
    document.getElementById("prog-main").style.display = "none";
  });
});

function progBack() {
  progPanels.forEach(p => (p.style.display = "none"));
  document.getElementById("prog-main").style.display = "flex";
}

// Conversions
function runConv() {
  const inp = document.getElementById("conv-input").value.trim();
  let num;
  try {
    if (inp.startsWith("0b")) num = parseInt(inp, 2);
    else if (inp.startsWith("0x")) num = parseInt(inp, 16);
    else if (inp.startsWith("0o")) num = parseInt(inp, 8);
    else num = parseInt(inp, 10);

    if (isNaN(num)) throw Error();

    document.getElementById("conv-bin").textContent = num.toString(2);
    document.getElementById("conv-hex").textContent = num.toString(16).toUpperCase();
    document.getElementById("conv-oct").textContent = num.toString(8);
    document.getElementById("conv-dec").textContent = num.toString(10);
  } catch {
    document.getElementById("conv-bin").textContent = "Err";
    document.getElementById("conv-hex").textContent = "Err";
    document.getElementById("conv-oct").textContent = "Err";
    document.getElementById("conv-dec").textContent = "Err";
  }
}

// Bitwise
function runBit(op) {
  const a = parseInt(document.getElementById("bits-a").value);
  const b = parseInt(document.getElementById("bits-b").value);
  let res;
  try {
    switch (op) {
      case "AND": res = a & b; break;
      case "OR": res = a | b; break;
      case "XOR": res = a ^ b; break;
      case "NOT": res = ~a; break;
      case "LSH": res = a << b; break;
      case "RSH": res = a >> b; break;
    }
    document.getElementById("bits-res").textContent = res;
  } catch {
    document.getElementById("bits-res").textContent = "Err";
  }
}

// Programmer Math
function runPMath(op) {
  const a = parseInt(document.getElementById("pmath-input").value);
  let res;
  try {
    switch (op) {
      case "MOD": res = a % 2; break;
      case "PERC": res = a / 100; break;
      case "FACT": res = factorial(a); break;
      case "CEIL": res = Math.ceil(a); break;
      case "FLOOR": res = Math.floor(a); break;
      case "INV": res = ~a; break;
    }
    document.getElementById("pmath-res").textContent = res;
  } catch {
    document.getElementById("pmath-res").textContent = "Err";
  }
}

// --- Date Calculation ---
function calcDate() {
  const s = new Date(document.getElementById("start-date").value);
  const e = new Date(document.getElementById("end-date").value);
  const disp = document.getElementById("display-date");
  if (isNaN(s) || isNaN(e)) {
    disp.textContent = "Pick dates";
    return;
  }
  const diff = Math.abs(e - s) / (1000 * 60 * 60 * 24);
  disp.textContent = diff + " days";
}
function clearDate() {
  document.getElementById("start-date").value = "";
  document.getElementById("end-date").value = "";
  document.getElementById("display-date").textContent = "Select dates";
}

// Ripple effect - adjust ripple origin to cursor click
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", function (e) {
    let x = e.offsetX;
    let y = e.offsetY;
    this.style.setProperty("--ripple-x", x + "px");
    this.style.setProperty("--ripple-y", y + "px");
  });
});

