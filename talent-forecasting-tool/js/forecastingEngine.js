/*
=========================================
Talent Forecast & Internal Sourcing System
Workforce Forecasting Engine
=========================================
*/


document.addEventListener("DOMContentLoaded",()=>{


    const button = document.getElementById("runForecast");


    if(button){

        button.addEventListener(
            "click",
            runForecast
        );

    }


    displayForecast();


});



/*
=========================================
Main Forecast Function
=========================================
*/


function runForecast(){


    const employees = Storage.getEmployees();


    if(employees.length === 0){

        alert("No employee data available.");

        return;

    }



    const departments = {};



    /*
       Group employees by department
    */

    employees.forEach(emp=>{


        if(!departments[emp.department]){


            departments[emp.department]={

                current:0,

                employees:[]

            };


        }


        departments[emp.department].current++;

        departments[emp.department]
        .employees
        .push(emp);


    });



    const forecastResults=[];



    Object.keys(departments)
    .forEach(department=>{


        const current =
        departments[department].current;



        /*
          Growth assumption

          In real system this will
          come from business plans
        */

        const growthRate =
        getGrowthRate(department);



        const futureNeed =
        Math.ceil(
            current + 
            (current * growthRate /100)
        );



        const gap =
        futureNeed - current;



        forecastResults.push({


            department,

            current,

            growthRate,

            futureNeed,

            gap


        });


    });



    Storage.saveForecasts(
        forecastResults
    );



    displayForecast();


    alert(
        "Workforce forecast completed."
    );


}



/*
=========================================
Department Growth Assumption
=========================================
*/


function getGrowthRate(department){


    const rates={


        "IT":30,

        "Finance":20,

        "Human Resources":15,

        "Sales":25,

        "Production":20,

        "Marketing":25


    };



    return rates[department] || 10;


}



/*
=========================================
Display Forecast
=========================================
*/


function displayForecast(){


    const results =
    Storage.getForecasts();



    const table =
    document.getElementById(
        "forecastTable"
    );



    if(!table){

        return;

    }



    table.innerHTML="";



    results.forEach(item=>{


        table.innerHTML += `


        <tr>


        <td>
        ${item.department}
        </td>


        <td>
        ${item.current}
        </td>


        <td>
        ${item.growthRate}%
        </td>


        <td>
        ${item.futureNeed}
        </td>


        <td>
        ${item.gap}
        </td>


        </tr>


        `;


    });



    updateForecastCards(results);


}



/*
=========================================
Update KPI Cards
=========================================
*/


function updateForecastCards(results){



    let current=0;

    let future=0;

    let shortage=0;

    let critical=0;



    results.forEach(item=>{


        current += item.current;


        future += item.futureNeed;


        shortage += item.gap;



        if(item.gap > 0){

            critical++;

        }


    });



    const currentElement =
    document.getElementById(
        "currentEmployees"
    );


    if(currentElement){

        currentElement.textContent=current;

    }



    const futureElement =
    document.getElementById(
        "futureNeed"
    );


    if(futureElement){

        futureElement.textContent=future;

    }



    const shortageElement =
    document.getElementById(
        "talentShortage"
    );


    if(shortageElement){

        shortageElement.textContent=shortage;

    }



    const criticalElement =
    document.getElementById(
        "criticalDepartments"
    );


    if(criticalElement){

        criticalElement.textContent=critical;

    }



}