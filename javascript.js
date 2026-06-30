// ==========================================
// DYNAMIC EXERCISES HANDLERS (1 - 20)
// ==========================================

// 1. Employee Salary
function runQ1() {
    const val = Number(document.getElementById('q1-input').value);
    const getYearlySalary = (monthlySalary) => monthlySalary * 12;
    document.getElementById('out-q1').innerText = `Yearly Salary : ₹${getYearlySalary(val)}`;
}

// 2. Student Pass or Fail
function runQ2() {
    const marks = Number(document.getElementById('q2-input').value);
    const checkResult = (m) => m >= 35 ? "Pass" : "Fail";
    document.getElementById('out-q2').innerText = `Result : ${checkResult(marks)}`;
}

// 3. Food Bill
function runQ3() {
    const price = Number(document.getElementById('q3-price').value);
    const qty = Number(document.getElementById('q3-qty').value);
    const calculateBill = (p, q) => p * q;
    document.getElementById('out-q3').innerText = `Total Bill : ₹${calculateBill(price, qty)}`;
}

// 4. Welcome Employee
function runQ4() {
    const name = document.getElementById('q4-name').value;
    const dept = document.getElementById('q4-dept').value;
    document.getElementById('out-q4').innerText = `Welcome ${name}\nDepartment : ${dept}`;
}

// 5. Shopping Discount
function runQ5() {
    const price = Number(document.getElementById('q5-price').value);
    const discount = Number(document.getElementById('q5-disc').value);
    const getFinalAmount = (p, d) => p - d;
    document.getElementById('out-q5').innerText = `Final Amount : ₹${getFinalAmount(price, discount)}`;
}

// 6. Company Login (Callbacks)
function runQ6() {
    const customMsg = document.getElementById('q6-msg').value;
    const outBox = document.getElementById('out-q6');
    outBox.innerText = "";

    function login(callback) {
        outBox.innerText += `${customMsg}\n`;
        callback();
    }
    function loadDashboard() {
        outBox.innerText += "Loading Dashboard...";
    }
    login(loadDashboard);
}

// 7. Food Delivery (Higher Order Function)
function runQ7() {
    const inputStr = document.getElementById('q7-steps').value;
    const steps = inputStr.split(',').map(s => s.trim());
    const outBox = document.getElementById('out-q7');
    outBox.innerText = "";

    function processOrder(status, loggerFunc) {
        loggerFunc(status);
    }
    steps.forEach(step => {
        processOrder(step, (msg) => {
            outBox.innerText += `${msg}\n`;
        });
    });
}

// 8. Lucky Draw (Generator Function)
let runningGenerator = null;
let currentGeneratorPool = "";

function* luckyDrawGenerator(poolArray) {
    for (let i = 0; i < poolArray.length - 1; i++) {
        yield poolArray[i];
    }
    return poolArray[poolArray.length - 1] || "Pool Empty";
}

function runQ8() {
    const poolStr = document.getElementById('q8-pool').value;
    const poolArray = poolStr.split(',').map(s => s.trim());
    const outBox = document.getElementById('out-q8');

    if (currentGeneratorPool !== poolStr || !runningGenerator) {
        currentGeneratorPool = poolStr;
        runningGenerator = luckyDrawGenerator(poolArray);
    }

    let result = runningGenerator.next();
    outBox.innerText = `Coupon Drawn: ${result.value}`;
    
    if (result.done) {
        runningGenerator = null;
    }
}

// 9. Employee Bonus (Currying)
function runQ9() {
    const base = Number(document.getElementById('q9-base').value);
    const bonusAmt = Number(document.getElementById('q9-bonus').value);

    function bonus(salary) {
        return function(b) {
            return `Total Salary : ${salary + b}`;
        };
    }
    document.getElementById('out-q9').innerText = bonus(base)(bonusAmt);
}

// 10. Merge Employee Details (Spread Operator)
function runQ10() {
    const name = document.getElementById('q10-name').value;
    const city = document.getElementById('q10-city').value;
    const id = Number(document.getElementById('q10-id').value);

    const employeePersonal = { name, city };
    const employeeOffice = { id, role: "Developer" };

    const merged = { ...employeePersonal, ...employeeOffice };
    document.getElementById('out-q10').innerText = JSON.stringify(merged, null, 2);
}

// 11. Shopping Cart (Spread Operator)
function runQ11() {
    const c1 = document.getElementById('q11-c1').value.split(',').map(s => s.trim());
    const c2 = document.getElementById('q11-c2').value.split(',').map(s => s.trim());

    const mergedCart = [...c1, ...c2];
    document.getElementById('out-q11').innerText = JSON.stringify(mergedCart);
}

// 12. Student Marks (Rest Parameters)
function runQ12() {
    const name = document.getElementById('q12-name').value;
    const marksArr = document.getElementById('q12-marks').value.split(',').map(s => Number(s.trim()));

    function student(studentName, ...marks) {
        const total = marks.reduce((acc, curr) => acc + curr, 0);
        const avg = total / marks.length;
        return `Student : ${studentName}\nTotal Marks : ${total}\nAverage : ${avg || 0}`;
    }
    document.getElementById('out-q12').innerText = student(name, ...marksArr);
}

// 13. Product Details (Object Destructuring)
function runQ13() {
    const nameInput = document.getElementById('q13-name').value;
    const priceInput = Number(document.getElementById('q13-price').value);
    const brandInput = document.getElementById('q13-brand').value;

    const productObj = { name: nameInput, price: priceInput, brand: brandInput, stock: 20 };
    const { name, price } = productObj;

    document.getElementById('out-q13').innerText = `Name : ${name}\nPrice : ${price}`;
}

// 14. Customer Details (Array Destructuring)
function runQ14() {
    const rawInput = document.getElementById('q14-raw').value.split(',').map(s => s.trim());
    const [id, name, city] = rawInput;

    document.getElementById('out-q14').innerText = `ID : ${id || ''}\nName : ${name || ''}\nCity : ${city || ''}`;
}

// 15. Add Product (Push)
let globalCartQ15 = ["Mobile", "Laptop"];
function runQ15() {
    const item = document.getElementById('q15-item').value.trim();
    if (item && !globalCartQ15.includes(item)) {
        globalCartQ15.push(item);
    }
    document.getElementById('out-q15').innerText = JSON.stringify(globalCartQ15);
}

// 16. Remove Last Product (Pop)
function runQ16() {
    const currentState = document.getElementById('q16-state').value.split(',').map(s => s.trim());
    currentState.pop();
    
    document.getElementById('q16-state').value = currentState.join(', ');
    document.getElementById('out-q16').innerText = JSON.stringify(currentState);
}

// 17. Replace Employee (Splice)
function runQ17() {
    let baseArray = ["Rahul", "Arun", "John", "David"];
    const target = document.getElementById('q17-target').value.trim();
    const replacement = document.getElementById('q17-new').value.trim();

    const idx = baseArray.indexOf(target);
    if (idx !== -1) {
        baseArray.splice(idx, 1, replacement);
    }
    document.getElementById('out-q17').innerText = JSON.stringify(baseArray);
}

// 18. Search Product (Includes)
function runQ18() {
    const baseProducts = ["Mouse", "Keyboard", "Monitor", "Laptop"];
    const query = document.getElementById('q18-query').value.trim();

    const isFound = baseProducts.includes(query);
    document.getElementById('out-q18').innerText = `Products List: ${JSON.stringify(baseProducts)}\nIncludes "${query}"? : ${isFound}`;
}

// 19. Employee Ranking (Sort)
function runQ19() {
    const inputArr = document.getElementById('q19-salaries').value.split(',').map(s => Number(s.trim()));
    inputArr.sort((a, b) => a - b);

    document.getElementById('out-q19').innerText = `Sorted Range : [${inputArr.join(', ')}]`;
}

// 20. Reverse Chat Messages
function runQ20() {
    const msgArr = document.getElementById('q20-msgs').value.split(',').map(s => s.trim());
    msgArr.reverse();

    document.getElementById('out-q20').innerText = JSON.stringify(msgArr);
}


// ==========================================
// ⭐ BONUS MINI PROJECT: EMS LOGIC (WITH PERMANENT STORAGE)
// ==========================================

let employeeDB = [];

try {
    const savedData = localStorage.getItem('ems_database');
    if (savedData) {
        employeeDB = JSON.parse(savedData);
    } else {
        employeeDB = [
            { id: 1, name: "Naveen", department: "Development", salary: 50000 },
            { id: 2, name: "Rahul", department: "Design", salary: 40000 },
            { id: 3, name: "Arun", department: "QA", salary: 35000 }
        ];
    }
} catch (e) {
    employeeDB = [
        { id: 1, name: "Naveen", department: "Development", salary: 50000 },
        { id: 2, name: "Rahul", department: "Design", salary: 40000 },
        { id: 3, name: "Arun", department: "QA", salary: 35000 }
    ];
}

function logToEmsConsole(text) {
    const emsConsole = document.getElementById('ems-console');
    if (emsConsole) {
        emsConsole.innerText = `[LOG]: ${text}\n` + emsConsole.innerText;
    }
}

function saveToStorage() {
    localStorage.setItem('ems_database', JSON.stringify(employeeDB));
}

function emsRefreshTable() {
    const tbody = document.querySelector('#ems-table tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    employeeDB.forEach(emp => {
        const row = document.createElement('tr');
        row.innerHTML = `<td>${emp.id}</td><td>${emp.name}</td><td>${emp.department}</td><td>₹${emp.salary}</td>`;
        tbody.appendChild(row);
    });
}

function emsAdd() {
    const id = parseInt(document.getElementById('ems-id').value);
    const name = document.getElementById('ems-name').value.trim();
    const department = document.getElementById('ems-dept').value.trim();
    const salary = parseFloat(document.getElementById('ems-salary').value);

    if (!id || !name || !department || !salary) {
        logToEmsConsole("❌ Fields cannot be empty to add or modify profiles.");
        return;
    }

    const idx = employeeDB.findIndex(e => e.id === id);
    if (idx !== -1) {
        employeeDB[idx] = { id, name, department, salary };
        logToEmsConsole(`⚙️ Updated Employee record ID: ${id}`);
    } else {
        employeeDB.push({ id, name, department, salary });
        logToEmsConsole(`✅ Success. Added employee: ${name}`);
    }
    
    saveToStorage();
    emsRefreshTable();
}

function emsSearchId() {
    const query = parseInt(document.getElementById('ems-query').value);
    if (!query) { logToEmsConsole("Please supply a valid numerical query target ID."); return; }
    
    const emp = employeeDB.find(e => e.id === query);
    if (emp) {
        const { id, name, department, salary } = emp;
        logToEmsConsole(`🔍 Find Match -> ID: ${id}, Name: ${name}, Dept: ${department}, Salary: ₹${salary}`);
    } else {
        logToEmsConsole(`❌ Profile row match index ID: ${query} not located.`);
    }
}

function emsSearchName() {
    const query = document.getElementById('ems-query').value.trim().toLowerCase();
    if (!query) { logToEmsConsole("Provide character string match variables."); return; }

    const results = employeeDB.filter(e => e.name.toLowerCase().includes(query));
    if (results.length > 0) {
        logToEmsConsole(`🔍 Found ${results.length} results. Matches: ${results.map(e => e.name).join(', ')}`);
    } else {
        logToEmsConsole(`❌ No name traces matching sequence context "${query}" discovered.`);
    }
}

function emsCalcBonus() {
    const query = parseInt(document.getElementById('ems-query').value);
    if (!query) { logToEmsConsole("Specify worker target context ID."); return; }

    const emp = employeeDB.find(e => e.id === query);
    if (emp) {
        logToEmsConsole(`💰 Total Pay for ${emp.name} (+ ₹5000 Bonus): ₹${emp.salary + 5000}`);
    } else {
        logToEmsConsole("❌ Employee not discovered.");
    }
}

function emsRemove() {
    const query = parseInt(document.getElementById('ems-query').value);
    if (!query) { logToEmsConsole("Input verification key index mapping required to remove."); return; }

    const initialLen = employeeDB.length;
    employeeDB = employeeDB.filter(e => e.id !== query);
    if (employeeDB.length < initialLen) {
        logToEmsConsole(`❌ Target worker row ID: ${query} successfully cleared.`);
        saveToStorage();
        emsRefreshTable();
    } else {
        logToEmsConsole("⚠️ No targets found to delete matching specific sequence criteria.");
    }
}

function emsSortSalary() {
    employeeDB.sort((a, b) => a.salary - b.salary);
    logToEmsConsole("📉 Array state table sorted by salary (Lowest to Highest).");
    saveToStorage();
    emsRefreshTable();
}

// Boot up setup
window.onload = function() {
    emsRefreshTable();
};