"use strict";

const UNIVERSITY_SEEDS = {
    "Islamabad": [
        "Quaid-i-Azam University",
        "National University of Sciences and Technology",
        "COMSATS University Islamabad",
        "FAST National University of Computer and Emerging Sciences",
        "National University of Modern Languages",
        "International Islamic University Islamabad",
        "Allama Iqbal Open University",
        "Air University",
        "Bahria University",
        "National Defence University",
        "Pakistan Institute of Engineering and Applied Sciences",
        "Institute of Space Technology",
        "Riphah International University",
        "Capital University of Science and Technology",
        "Foundation University Islamabad",
        "National University of Technology",
        "National Skills University",
        "Shifa Tameer-e-Millat University",
        "Pakistan Institute of Development Economics"
    ],

    "Punjab": [
        "GIFT University",
        "Virtual University of Pakistan",
        "University of the Punjab",
        "University of Central Punjab",
        "University of Management and Technology",
        "University of Lahore",
        "Lahore University of Management Sciences",
        "University of Engineering and Technology Lahore",
        "University of Engineering and Technology Taxila",
        "Government College University Lahore",
        "Government College University Faisalabad",
        "University of Agriculture Faisalabad",
        "University of Education",
        "University of Sargodha",
        "University of Gujrat",
        "University of Okara",
        "University of Sahiwal",
        "University of Narowal",
        "University of Chakwal",
        "University of Mianwali",
        "University of Health Sciences Lahore",
        "University of Veterinary and Animal Sciences",
        "Bahauddin Zakariya University",
        "The Islamia University of Bahawalpur",
        "Lahore Garrison University",
        "Lahore Leads University",
        "Superior University",
        "Minhaj University Lahore",
        "University of South Asia",
        "The University of Faisalabad",
        "University of Wah",
        "HITEC University",
        "The University of Chenab",
        "Information Technology University",
        "Forman Christian College",
        "Kinnaird College for Women",
        "Lahore College for Women University",
        "Fatima Jinnah Women University",
        "National Textile University",
        "Khwaja Fareed University of Engineering and Information Technology",
        "Ghazi University",
        "Emerson University Multan",
        "NFC Institute of Engineering and Technology",
        "University of Home Economics Lahore",
        "Rawalpindi Women University",
        "University of Jhang",
        "Pir Mehr Ali Shah Arid Agriculture University",
        "Muhammad Nawaz Shareef University of Agriculture",
        "University of Layyah",
        "University of Child Health Sciences Lahore"
    ],

    "Sindh": [
        "University of Karachi",
        "University of Sindh",
        "NED University of Engineering and Technology",
        "Institute of Business Administration Karachi",
        "Iqra University",
        "Habib University",
        "Aga Khan University",
        "Hamdard University",
        "Ziauddin University",
        "DHA Suffa University",
        "Sir Syed University of Engineering and Technology",
        "Mohammad Ali Jinnah University",
        "SZABIST University",
        "Greenwich University",
        "Indus University",
        "Dow University of Health Sciences",
        "Jinnah Sindh Medical University",
        "Sindh Madressatul Islam University",
        "Dawood University of Engineering and Technology",
        "Mehran University of Engineering and Technology",
        "Sukkur IBA University",
        "Shah Abdul Latif University",
        "Sindh Agriculture University",
        "Liaquat University of Medical and Health Sciences",
        "Isra University",
        "Federal Urdu University",
        "Salim Habib University",
        "Shaheed Benazir Bhutto University",
        "Karachi Institute of Economics and Technology"
    ],

    "Khyber Pakhtunkhwa": [
        "University of Peshawar",
        "University of Engineering and Technology Peshawar",
        "University of Agriculture Peshawar",
        "Abdul Wali Khan University Mardan",
        "Hazara University",
        "University of Haripur",
        "University of Swat",
        "University of Malakand",
        "University of Buner",
        "University of Chitral",
        "University of Lakki Marwat",
        "University of Science and Technology Bannu",
        "University of Engineering and Technology Mardan",
        "Kohat University of Science and Technology",
        "Gomal University",
        "Khyber Medical University",
        "Islamia College Peshawar",
        "University of Swabi",
        "Ghulam Ishaq Khan Institute",
        "Institute of Management Sciences Peshawar",
        "CECOS University",
        "City University of Science and Information Technology",
        "Sarhad University",
        "Abasyn University",
        "Qurtuba University",
        "Gandhara University",
        "Women University Mardan",
        "Women University Swabi",
        "Shaheed Benazir Bhutto Women University"
    ],

    "Balochistan": [
        "University of Balochistan",
        "BUITEMS",
        "Balochistan University of Engineering and Technology Khuzdar",
        "University of Turbat",
        "University of Gwadar",
        "University of Loralai",
        "Mir Chakar Khan Rind University",
        "Sardar Bahadur Khan Women's University",
        "Lasbela University of Agriculture Water and Marine Sciences",
        "Bolan University of Medical and Health Sciences",
        "Al-Hamd Islamic University"
    ],

    "Azad Jammu and Kashmir": [
        "University of Azad Jammu and Kashmir",
        "Mirpur University of Science and Technology",
        "University of Poonch Rawalakot",
        "Women University of Azad Jammu and Kashmir",
        "University of Kotli"
    ],

    "Gilgit-Baltistan": [
        "Karakoram International University",
        "University of Baltistan Skardu"
    ]
};

const PORTAL_FIELDS = {
    officialWebsite: "University Website",
    officialLmsUrl: "University LMS",
    studentPortalUrl: "Student Portal",
    academicPortalUrl: "Academic Portal",
    assignmentPortalUrl: "Assignment Submission",
    examPortalUrl: "Examination Portal",
    resultPortalUrl: "Results & Grades",
    attendancePortalUrl: "Attendance Portal",
    feePortalUrl: "Fee Portal",
    courseRegistrationUrl: "Course Registration",
    timetableUrl: "Class Timetable",
    academicCalendarUrl: "Academic Calendar",
    digitalLibraryUrl: "Digital Library",
    studentEmailUrl: "Student Email",
    scholarshipPortalUrl: "Scholarship Portal",
    complaintPortalUrl: "Complaint Portal",
    helpDeskUrl: "Student Help Desk",
    contactUrl: "University Contact"
};

const UNIVERSITY_ALIASES = {
    "Virtual University of Pakistan": "VU",
    "Allama Iqbal Open University": "AIOU",
    "Quaid-i-Azam University": "QAU",
    "National University of Sciences and Technology": "NUST",
    "COMSATS University Islamabad": "CUI",
    "National University of Modern Languages": "NUML",
    "International Islamic University Islamabad": "IIUI",
    "University of Central Punjab": "UCP",
    "University of the Punjab": "PU",
    "University of Management and Technology": "UMT",
    "University of Lahore": "UOL",
    "Lahore University of Management Sciences": "LUMS",
    "University of Gujrat": "UOG",
    "Bahauddin Zakariya University": "BZU",
    "The Islamia University of Bahawalpur": "IUB",
    "University of Karachi": "UOK",
    "National Textile University": "NTU",
    "Institute of Business Administration Karachi": "IBA",
    "Ghulam Ishaq Khan Institute": "GIKI",
    "GIFT University": "GIFT"
};

function universityId(name, campus = "") {
    return (name + " " + campus)
        .toLowerCase()
        .trim()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-|-$/g, "");
}

function universityRecord(name, province = "") {
    const record = {
        universityId: universityId(name),
        universityName: name,
        shortName: UNIVERSITY_ALIASES[name] || "",
        aliases: "",
        province,
        city: "",
        campus: "",
        country: "Pakistan",
        sector: "",
        universityLogo: "",
        universityThemeColor: "",
        hecRecognitionStatus: "Not Verified",
        w4CategoryStatus: "Not Verified",
        officialVerificationSource: "",
        lastVerifiedDate: "",
        portalVerificationStatus: "Not Verified",
        programs: [],
        gradingScale: [],
        sourceType: "Seed"
    };

    for (const field of Object.keys(PORTAL_FIELDS)) {
        record[field] = "";
    }

    if (name === "GIFT University") {
        Object.assign(record, {
            city: "Gujranwala",
            sector: "Private",
            shortName: "GIFT",
            officialWebsite: "https://gift.edu.pk/",
            featured: true,
            aliases: [
                "GIFT",
                "GIFT Gujranwala",
                "GIFT University Gujranwala",
                "GIFT University Pakistan",
                "Gujranwala Institute of Future Technologies"
            ].join(" ")
        });
    }

    return record;
}

const BASE_UNIVERSITIES = Object.entries(UNIVERSITY_SEEDS)
    .flatMap(([province, names]) =>
        names.map(name => universityRecord(name, province))
    );
