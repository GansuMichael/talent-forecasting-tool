/*
=========================================
Talent Forecast & Internal Sourcing System
Skills Service
=========================================
*/

const SkillsService = {

    /*
    =========================================
    Add Skill
    =========================================
    */

    addSkill(employeeId, skillName, level) {

        const skills = Storage.getSkills();

        skills.push({

            id: Date.now(),

            employeeId,

            skillName,

            level

        });

        Storage.saveSkills(skills);

    },

    /*
    =========================================
    Get Skills By Employee
    =========================================
    */

    getEmployeeSkills(employeeId) {

        return Storage
            .getSkills()
            .filter(skill => skill.employeeId == employeeId);

    },

    /*
    =========================================
    Update Skill
    =========================================
    */

    updateSkill(id, level) {

        const skills = Storage.getSkills();

        const skill = skills.find(s => s.id == id);

        if (skill) {

            skill.level = level;

            Storage.saveSkills(skills);

        }

    },

    /*
    =========================================
    Delete Skill
    =========================================
    */

    deleteSkill(id) {

        const skills = Storage
            .getSkills()
            .filter(skill => skill.id != id);

        Storage.saveSkills(skills);

    },

    /*
    =========================================
    Remove All Skills of Employee
    =========================================
    */

    deleteEmployeeSkills(employeeId) {

        const skills = Storage
            .getSkills()
            .filter(skill => skill.employeeId != employeeId);

        Storage.saveSkills(skills);

    },

    /*
    =========================================
    Get All Skills
    =========================================
    */

    getAllSkills() {

        return Storage.getSkills();

    },

    /*
    =========================================
    Skill Gap Analysis
    =========================================
    */

    compareSkills(employeeId, requiredSkills) {

        const employeeSkills =
            this.getEmployeeSkills(employeeId);

        const gaps = [];

        requiredSkills.forEach(required => {

            const existing = employeeSkills.find(

                skill =>

                skill.skillName.toLowerCase() ===
                required.skillName.toLowerCase()

            );

            if (!existing) {

                gaps.push({

                    skill: required.skillName,

                    required: required.level,

                    current: 0,

                    gap: required.level

                });

            }

            else if (existing.level < required.level) {

                gaps.push({

                    skill: required.skillName,

                    required: required.level,

                    current: existing.level,

                    gap: required.level - existing.level

                });

            }

        });

        return gaps;

    },

    /*
    =========================================
    Calculate Skill Match
    =========================================
    */

    calculateSkillScore(employeeId, requiredSkills) {

        const employeeSkills =
            this.getEmployeeSkills(employeeId);

        let score = 0;

        requiredSkills.forEach(required => {

            const existing = employeeSkills.find(

                skill =>

                skill.skillName.toLowerCase() ===
                required.skillName.toLowerCase()

            );

            if (existing) {

                score += Math.min(
                    existing.level,
                    required.level
                ) / required.level;

            }

        });

        return Math.round(

            (score / requiredSkills.length) * 100

        );

    }

};