/*
=========================================
Talent Forecast & Internal Sourcing System
HR Reports
=========================================
*/

document.addEventListener("DOMContentLoaded", () => {

    loadReports();

});


function loadReports(){

    const employees = Storage.getEmployees();

    updateKPIs(employees);

    populateTable(employees);

    drawDepartmentChart(employees);

    drawPerformanceChart(employees);

}


/*
=========================================
KPI Cards
=========================================
*/

function updateKPIs(employees){

    document.getElementById("totalEmployees").textContent =
        employees.length;

    const averagePerformance =
        employees.reduce((sum,e)=>sum+e.performance,0) /
        (employees.length || 1);

    document.getElementById("averagePerformance").textContent =
        averagePerformance.toFixed(2);

    document.getElementById("promotionReady").textContent =
        employees.filter(
            e=>e.readiness==="Ready Now"
        ).length;

    document.getElementById("highPotential").textContent =
        employees.filter(
            e=>e.potential>=4.5
        ).length;

}


/*
=========================================
Employee Report
=========================================
*/

function populateTable(employees){

    const table =
    document.getElementById("reportTable");

    table.innerHTML="";

    employees.forEach(emp=>{

        table.innerHTML +=`

        <tr>

            <td>${emp.name}</td>

            <td>${emp.department}</td>

            <td>${emp.position}</td>

            <td>${emp.experience}</td>

            <td>${emp.performance}</td>

            <td>${emp.potential}</td>

            <td>${emp.readiness}</td>

        </tr>

        `;

    });

}


/*
=========================================
Department Chart
=========================================
*/

function drawDepartmentChart(employees){

    const summary={};

    employees.forEach(emp=>{

        summary[emp.department]=
        (summary[emp.department]||0)+1;

    });

    new Chart(

        document.getElementById("departmentChart"),

        {

            type:"bar",

            data:{

                labels:Object.keys(summary),

                datasets:[{

                    label:"Employees",

                    data:Object.values(summary)

                }]

            }

        }

    );

}


/*
=========================================
Performance Chart
=========================================
*/

function drawPerformanceChart(employees){

    new Chart(

        document.getElementById("performanceChart"),

        {

            type:"doughnut",

            data:{

                labels:employees.map(e=>e.name),

                datasets:[{

                    data:employees.map(
                        e=>e.performance
                    )

                }]

            }

        }

    );

}