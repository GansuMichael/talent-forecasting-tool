/*
=========================================
Talent Forecast & Internal Sourcing System
Storage Layer
=========================================
*/

const Storage = {

    // Storage Keys
    EMPLOYEE_KEY: "tfiss_employees",
    JOB_KEY: "tfiss_jobs",
    FORECAST_KEY: "tfiss_forecasts",
    SKILL_KEY: "tfiss_employee_skills",

    /* ==========================
       Employee Methods
    ========================== */

    getEmployees() {
        return JSON.parse(localStorage.getItem(this.EMPLOYEE_KEY)) || [];
    },

    saveEmployees(employees) {
        localStorage.setItem(
            this.EMPLOYEE_KEY,
            JSON.stringify(employees)
        );
    },

    addEmployee(employee) {
        const employees = this.getEmployees();

        employee.id = Date.now();

        employees.push(employee);

        this.saveEmployees(employees);

        return employee;
    },

    updateEmployee(id, updatedEmployee) {

        const employees = this.getEmployees();

        const index = employees.findIndex(emp => emp.id == id);

        if(index !== -1){

            employees[index] = {
                ...employees[index],
                ...updatedEmployee
            };

            this.saveEmployees(employees);
        }
    },

    deleteEmployee(id){

        const employees = this
            .getEmployees()
            .filter(emp => emp.id != id);

        this.saveEmployees(employees);

    },

    /* ==========================
   Skills
========================== */

getSkills() {
    return JSON.parse(
        localStorage.getItem(this.SKILL_KEY)
    ) || [];
},

saveSkills(skills) {
    localStorage.setItem(
        this.SKILL_KEY,
        JSON.stringify(skills)
    );
},
    /* ==========================
       Job Requirements
    ========================== */

    getJobs(){

        return JSON.parse(
            localStorage.getItem(this.JOB_KEY)
        ) || [];

    },

    saveJobs(jobs){

        localStorage.setItem(
            this.JOB_KEY,
            JSON.stringify(jobs)
        );

    },

    /* ==========================
       Forecast Results
    ========================== */

    getForecasts(){

        return JSON.parse(
            localStorage.getItem(this.FORECAST_KEY)
        ) || [];

    },

    saveForecasts(data){

        localStorage.setItem(
            this.FORECAST_KEY,
            JSON.stringify(data)
        );

    },

    /* ==========================
       Dashboard Statistics
    ========================== */

    getStatistics(){

        const employees = this.getEmployees();

        return {

            totalEmployees: employees.length,

            highPerformers: employees.filter(
                emp => Number(emp.performance) >= 4
            ).length,

            promotionReady: employees.filter(
                emp => emp.readiness === "Ready Now"
            ).length,

            criticalSkillGap: employees.filter(
                emp => Number(emp.skillGap) > 0
            ).length

        };

    },

    /* ==========================
       Sample Data
    ========================== */

    seedData(){

        if(this.getEmployees().length > 0){

            return;

        }

        const sampleEmployees = [

            {
                id:1,
                name:"John Doe",
                department:"Finance",
                position:"Senior Accountant",
                experience:7,
                performance:4.6,
                potential:4.8,
                readiness:"Ready Now",
                skillGap:0
            },

            {
                id:2,
                name:"Mary Johnson",
                department:"Human Resources",
                position:"HR Officer",
                experience:5,
                performance:4.3,
                potential:4.4,
                readiness:"Ready in 1 Year",
                skillGap:1
            },

            {
                id:3,
                name:"Peter Williams",
                department:"IT",
                position:"Software Developer",
                experience:4,
                performance:3.9,
                potential:4.5,
                readiness:"Ready in 2 Years",
                skillGap:2
            }

        ];

        this.saveEmployees(sampleEmployees);

    },

    /* ==========================
       Clear All Data
    ========================== */

    clearAll(){

        localStorage.removeItem(this.EMPLOYEE_KEY);
        localStorage.removeItem(this.JOB_KEY);
        localStorage.removeItem(this.FORECAST_KEY);

    }

};