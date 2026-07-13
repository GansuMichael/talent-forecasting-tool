/*
=====================================================
Talent Forecast & Internal Sourcing System
Utility Functions
=====================================================
*/

const Utils = {

    /*
    ============================================
    Generate Unique ID
    ============================================
    */

    generateId(prefix = "") {

        return prefix +
            Date.now().toString(36) +
            Math.random().toString(36).substring(2, 8);

    },

    /*
    ============================================
    Format Date
    ============================================
    */

    formatDate(date = new Date()) {

        return new Date(date).toLocaleDateString(
            "en-GB",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

    },

    /*
    ============================================
    Format Date & Time
    ============================================
    */

    formatDateTime(date = new Date()) {

        return new Date(date).toLocaleString(
            "en-GB"
        );

    },

    /*
    ============================================
    Percentage
    ============================================
    */

    percentage(value, total) {

        if (total === 0) return 0;

        return ((value / total) * 100).toFixed(2);

    },

    /*
    ============================================
    Average
    ============================================
    */

    average(numbers) {

        if (!numbers.length) return 0;

        return (
            numbers.reduce(
                (sum, num) => sum + Number(num),
                0
            ) / numbers.length
        ).toFixed(2);

    },

    /*
    ============================================
    Sum
    ============================================
    */

    sum(numbers) {

        return numbers.reduce(
            (sum, num) => sum + Number(num),
            0
        );

    },

    /*
    ============================================
    Currency
    ============================================
    */

    currency(value, currency = "USD") {

        return new Intl.NumberFormat(
            "en-US",
            {
                style: "currency",
                currency
            }
        ).format(value);

    },

    /*
    ============================================
    Capitalize
    ============================================
    */

    capitalize(text = "") {

        return text
            .toLowerCase()
            .replace(/\b\w/g,
                letter => letter.toUpperCase());

    },

    /*
    ============================================
    Slug
    ============================================
    */

    slug(text = "") {

        return text

            .toLowerCase()

            .trim()

            .replace(/\s+/g, "-")

            .replace(/[^\w-]+/g, "");

    },

    /*
    ============================================
    Validate Email
    ============================================
    */

    validateEmail(email) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/

            .test(email);

    },

    /*
    ============================================
    Validate Phone
    ============================================
    */

    validatePhone(phone) {

        return /^[0-9+\-\s()]{7,20}$/

            .test(phone);

    },

    /*
    ============================================
    Sort Ascending
    ============================================
    */

    sortAscending(data, field) {

        return [...data].sort(

            (a, b) =>

            a[field] > b[field] ? 1 : -1

        );

    },

    /*
    ============================================
    Sort Descending
    ============================================
    */

    sortDescending(data, field) {

        return [...data].sort(

            (a, b) =>

            a[field] < b[field] ? 1 : -1

        );

    },

    /*
    ============================================
    Search
    ============================================
    */

    search(data, keyword) {

        keyword = keyword.toLowerCase();

        return data.filter(item =>

            JSON.stringify(item)

            .toLowerCase()

            .includes(keyword)

        );

    },

    /*
    ============================================
    Group By
    ============================================
    */

    groupBy(data, field) {

        return data.reduce((groups, item) => {

            const key = item[field];

            if (!groups[key]) {

                groups[key] = [];

            }

            groups[key].push(item);

            return groups;

        }, {});

    },

    /*
    ============================================
    Download JSON
    ============================================
    */

    downloadJSON(filename, data) {

        const blob = new Blob(

            [

                JSON.stringify(data, null, 2)

            ],

            {

                type: "application/json"

            }

        );

        const link = document.createElement("a");

        link.href = URL.createObjectURL(blob);

        link.download = filename;

        link.click();

    },

    /*
    ============================================
    Export CSV
    ============================================
    */

    exportCSV(filename, rows) {

        if (!rows.length) return;

        const headers = Object.keys(rows[0]);

        const csv = [

            headers.join(","),

            ...rows.map(row =>

                headers

                .map(header => `"${row[header]}"`)

                .join(",")

            )

        ].join("\n");

        const blob = new Blob(

            [csv],

            {

                type: "text/csv"

            }

        );

        const link = document.createElement("a");

        link.href = URL.createObjectURL(blob);

        link.download = filename;

        link.click();

    },

    /*
    ============================================
    Toast Message
    ============================================
    */

    toast(message) {

        alert(message);

    }

};