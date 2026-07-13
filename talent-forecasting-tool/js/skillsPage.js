/*
====================================================
Talent Forecast & Internal Sourcing System
Skills Page Controller
====================================================
*/

document.addEventListener("DOMContentLoaded", () => {

    loadEmployees();

    loadSkills();

    initializeForm();

});


/*
====================================================
Initialize Form
====================================================
*/

function initializeForm() {

    const form =
        document.getElementById("skillForm");

    if (!form) return;

    form.addEventListener("submit", saveSkill);

}


/*
====================================================
Load Employees Into Dropdown
====================================================
*/

function loadEmployees() {

    const employeeSelect =
        document.getElementById("employeeSelect");

    if (!employeeSelect) return;

    const employees =
        Storage.getEmployees();

    employeeSelect.innerHTML = `

        <option value="">

            Select Employee

        </option>

    `;

    employees.forEach(employee => {

        employeeSelect.innerHTML += `

            <option value="${employee.id}">

                ${employee.name}
                (${employee.department})

            </option>

        `;

    });

}


/*
====================================================
Save Skill
====================================================
*/

function saveSkill(event) {

    event.preventDefault();

    const employeeId =
        document.getElementById("employeeSelect").value;

    const skillName =
        document.getElementById("skillName")
        .value
        .trim();

    const skillCategory =
        document.getElementById("skillCategory")
        .value;

    const skillLevel =
        Number(
            document.getElementById("skillLevel")
            .value
        );

    if (!employeeId) {

        Utils.toast("Please select an employee.");

        return;

    }

    if (!skillName) {

        Utils.toast("Skill name is required.");

        return;

    }

    /*
    ============================================
    Save Skill
    ============================================
    */

    const skills =
        Storage.getSkills();

    skills.push({

        id: Utils.generateId("SKILL-"),

        employeeId,

        skillName,

        category: skillCategory,

        level: skillLevel,

        createdAt: new Date()

    });

    Storage.saveSkills(skills);

    Utils.toast("Skill assigned successfully.");

    document.getElementById("skillForm").reset();

    loadSkills();

}


/*
====================================================
Load Skills Table
====================================================
*/

function loadSkills() {

    const table =
        document.getElementById("skillsTable");

    if (!table) return;

    table.innerHTML = "";

    const skills =
        Storage.getSkills();

    const employees =
        Storage.getEmployees();

    skills.forEach(skill => {

        const employee =
            employees.find(

                emp => emp.id == skill.employeeId

            );

        table.innerHTML += `

        <tr>

            <td>

                ${employee ? employee.name : "Unknown"}

            </td>

            <td>

                ${employee ? employee.department : "-"}

            </td>

            <td>

                ${skill.skillName}

            </td>

            <td>

                ${skill.category}

            </td>

            <td>

                ${renderSkillLevel(skill.level)}

            </td>

            <td>

                <button
                    onclick="editSkill('${skill.id}')"
                >

                    Edit

                </button>

                <button
                    onclick="deleteSkill('${skill.id}')"
                >

                    Delete

                </button>

            </td>

        </tr>

        `;

    });

}


/*
====================================================
Render Skill Level
====================================================
*/

function renderSkillLevel(level) {

    const labels = {

        1: "Beginner",

        2: "Basic",

        3: "Intermediate",

        4: "Advanced",

        5: "Expert"

    };

    return labels[level] || level;

}


/*
====================================================
Delete Skill
====================================================
*/

function deleteSkill(id) {

    const confirmed =
        confirm("Delete this skill?");

    if (!confirmed) return;

    SkillsService.deleteSkill(id);

    Utils.toast("Skill deleted successfully.");

    loadSkills();

}


/*
====================================================
Edit Skill
====================================================
*/

function editSkill(id) {

    const skills =
        Storage.getSkills();

    const skill =
        skills.find(s => s.id == id);

    if (!skill) return;

    document.getElementById("employeeSelect")
        .value = skill.employeeId;

    document.getElementById("skillName")
        .value = skill.skillName;

    document.getElementById("skillCategory")
        .value = skill.category;

    document.getElementById("skillLevel")
        .value = skill.level;

    /*
    ============================================
    Remove Existing Skill
    ============================================
    */

    SkillsService.deleteSkill(id);

    loadSkills();

}


/*
====================================================
Search Skills
(Future Expansion Placeholder)
====================================================
*/

function searchSkills(keyword) {

    const skills =
        Storage.getSkills();

    return Utils.search(skills, keyword);

}


/*
====================================================
Filter Skills By Category
(Future Expansion Placeholder)
====================================================
*/

function filterSkillsByCategory(category) {

    const skills =
        Storage.getSkills();

    return skills.filter(

        skill =>

        skill.category === category

    );

}