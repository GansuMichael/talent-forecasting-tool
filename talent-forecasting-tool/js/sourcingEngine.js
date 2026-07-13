/*
=========================================
Talent Forecast & Internal Sourcing System
Internal Talent Sourcing Engine
=========================================
*/

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("jobForm");

    form.addEventListener("submit", searchCandidates);

});


function searchCandidates(event){

    event.preventDefault();

    const requirement = {

        department: document.getElementById("department").value.trim(),

        experience: Number(
            document.getElementById("experience").value
        ),

        performance: Number(
            document.getElementById("performance").value
        ),

        potential: Number(
            document.getElementById("potential").value
        )

    };

    const employees = Storage.getEmployees();

    let candidates = [];

    employees.forEach(employee => {

        let score = calculateMatch(employee, requirement);

        candidates.push({

            employee,

            score

        });

    });

    candidates.sort((a,b)=>b.score-a.score);

    displayCandidates(candidates);

}


/*
=========================================
Candidate Matching Algorithm
=========================================
*/

function calculateMatch(employee, requirement){

    let score = 0;

    // Department
    if(
        employee.department.toLowerCase() ===
        requirement.department.toLowerCase()
    ){
        score += 25;
    }

    // Experience

    if(employee.experience >= requirement.experience){

        score += 25;

    }else{

        score +=
        (employee.experience / requirement.experience) * 25;

    }

    // Performance

    if(employee.performance >= requirement.performance){

        score += 25;

    }else{

        score +=
        (employee.performance / requirement.performance) * 25;

    }

    // Potential

    if(employee.potential >= requirement.potential){

        score += 25;

    }else{

        score +=
        (employee.potential / requirement.potential) * 25;

    }

    return Math.round(score);

}


/*
=========================================
Display Candidates
=========================================
*/

function displayCandidates(candidates){

    const table =
    document.getElementById("candidateTable");

    table.innerHTML = "";

    candidates.forEach((item,index)=>{

        table.innerHTML += `

        <tr>

            <td>${index+1}</td>

            <td>${item.employee.name}</td>

            <td>${item.employee.department}</td>

            <td>${item.employee.position}</td>

            <td>${item.employee.experience}</td>

            <td>${item.employee.performance}</td>

            <td>${item.employee.potential}</td>

            <td>

                <strong>

                    ${item.score}%

                </strong>

            </td>

        </tr>

        `;

    });

}