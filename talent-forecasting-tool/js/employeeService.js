/*
=========================================
Talent Forecast & Internal Sourcing System
Employee Service
=========================================
*/

document.addEventListener("DOMContentLoaded", () => {

    loadEmployees();

    const form = document.getElementById("employeeForm");

    form.addEventListener("submit", saveEmployee);

});


/* =====================================
   Save Employee
===================================== */

function saveEmployee(event){

    event.preventDefault();

    const employee = {

        name: document.getElementById("name").value.trim(),

        department: document.getElementById("department").value.trim(),

        position: document.getElementById("position").value.trim(),

        experience: Number(
            document.getElementById("experience").value
        ),

        performance: Number(
            document.getElementById("performance").value
        ),

        potential: Number(
            document.getElementById("potential").value
        ),

        skillGap: Number(
            document.getElementById("skillGap").value
        ),

        readiness: document.getElementById("readiness").value

    };

    if(employee.name === ""){

        alert("Employee name is required.");

        return;

    }

    Storage.addEmployee(employee);

    alert("Employee saved successfully.");

    document.getElementById("employeeForm").reset();

    loadEmployees();

}


/* =====================================
   Load Employees
===================================== */

function loadEmployees(){

    const tbody = document.getElementById("employeeList");

    tbody.innerHTML = "";

    const employees = Storage.getEmployees();

    employees.forEach(employee=>{

        tbody.innerHTML += `

        <tr>

            <td>${employee.id}</td>

            <td>${employee.name}</td>

            <td>${employee.department}</td>

            <td>${employee.position}</td>

            <td>${employee.performance}</td>

            <td>${employee.readiness}</td>

            <td>

                <button onclick="editEmployee(${employee.id})">

                    Edit

                </button>

                <button onclick="deleteEmployee(${employee.id})">

                    Delete

                </button>

            </td>

        </tr>

        `;

    });

}


/* =====================================
   Delete Employee
===================================== */

function deleteEmployee(id){

    if(!confirm("Delete this employee?")){

        return;

    }

    Storage.deleteEmployee(id);

    loadEmployees();

}


/* =====================================
   Edit Employee
===================================== */

function editEmployee(id){

    const employees = Storage.getEmployees();

    const employee = employees.find(emp => emp.id == id);

    if(!employee){

        return;

    }

    document.getElementById("name").value =
        employee.name;

    document.getElementById("department").value =
        employee.department;

    document.getElementById("position").value =
        employee.position;

    document.getElementById("experience").value =
        employee.experience;

    document.getElementById("performance").value =
        employee.performance;

    document.getElementById("potential").value =
        employee.potential;

    document.getElementById("skillGap").value =
        employee.skillGap;

    document.getElementById("readiness").value =
        employee.readiness;

    deleteEmployee(id);

}