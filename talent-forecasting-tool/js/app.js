/*
=========================================
Talent Forecast & Internal Sourcing System
Main Application
=========================================
*/

document.addEventListener("DOMContentLoaded", () => {

    // Load sample data if database is empty
    Storage.seedData();

    // Load dashboard
    loadDashboard();

});


/* =====================================
   Dashboard
===================================== */

function loadDashboard(){

    loadStatistics();

    loadEmployeeTable();

    drawDepartmentChart();

    drawPerformanceChart();

}


/* =====================================
   KPI Statistics
===================================== */

function loadStatistics(){

    const stats = Storage.getStatistics();

    document.getElementById("totalEmployees").textContent =
        stats.totalEmployees;

    document.getElementById("highPerformers").textContent =
        stats.highPerformers;

    document.getElementById("promotionReady").textContent =
        stats.promotionReady;

    document.getElementById("skillGap").textContent =
        stats.criticalSkillGap;

}


/* =====================================
   Employee Table
===================================== */

function loadEmployeeTable(){

    const tbody = document.getElementById("employeeTable");

    if(!tbody) return;

    tbody.innerHTML = "";

    const employees = Storage.getEmployees();

    employees.forEach(emp => {

        tbody.innerHTML += `

        <tr>

            <td>${emp.id}</td>

            <td>${emp.name}</td>

            <td>${emp.department}</td>

            <td>${emp.position}</td>

            <td>${emp.performance}</td>

        </tr>

        `;

    });

}


/* =====================================
   Department Chart
===================================== */

function drawDepartmentChart(){

    const canvas = document.getElementById("departmentChart");

    if(!canvas) return;

    const employees = Storage.getEmployees();

    const departments = {};

    employees.forEach(emp => {

        departments[emp.department] =
            (departments[emp.department] || 0) + 1;

    });

    new Chart(canvas,{

        type:"bar",

        data:{

            labels:Object.keys(departments),

            datasets:[{

                label:"Employees",

                data:Object.values(departments)

            }]

        },

        options:{

            responsive:true,

            plugins:{

                legend:{
                    display:false
                }

            }

        }

    });

}


/* =====================================
   Performance Chart
===================================== */

function drawPerformanceChart(){

    const canvas = document.getElementById("performanceChart");

    if(!canvas) return;

    const employees = Storage.getEmployees();

    new Chart(canvas,{

        type:"pie",

        data:{

            labels:employees.map(emp => emp.name),

            datasets:[{

                data:employees.map(emp => emp.performance)

            }]

        },

        options:{

            responsive:true

        }

    });

}


/* =====================================
   Add Employee Button
===================================== */

const addButton = document.getElementById("addEmployeeBtn");

if(addButton){

    addButton.addEventListener("click",()=>{

        window.location.href="employees.html";

    });

}