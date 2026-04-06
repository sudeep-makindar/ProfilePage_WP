# Resume Builder

A simple browser-based resume builder that lets you fill in your details and generates a clean, printable resume — with PDF download support.

---

## Features

- **Form-based input** — Fill in your personal, professional, and educational details
- **Photo upload** — Upload a profile photo with live preview
- **Skills selection** — Pick from checkboxes (Java, Python, Web, SQL, C/C++, JavaScript)
- **Certifications** — Add your certifications
- **Hobbies & Interests** — Add personal hobbies
- **Resume Preview** — Instantly see your formatted resume
- **Edit button** — Go back to the form and make changes
- **Download as PDF** — Export your resume as a PDF file
- **Validation** — Clear error messages for required fields

---

## Files

| File | Purpose |
|------|---------|
| `index.html` | Main HTML structure with the form and resume output |
| `style.css` | Styling for the form, resume layout, and photo upload |
| `sc.js` | JavaScript for validation, photo upload, resume generation, edit, and PDF download |

---

## How to Use

1. Open `index.html` in any browser
2. Fill in the form fields
3. Click **Build Resume**
4. View your resume → click **Edit Resume** to go back, or **Download PDF** to save it

---

## Form Fields

### Required Fields
| Field | Validation |
|-------|-----------|
| Full Name | Minimum 3 characters |
| Job Title | Minimum 2 characters |
| Date of Birth | Must be selected |
| Gender | Must choose one |
| Email | Must contain `@` and `.` |
| Mobile | Exactly 10 digits |
| Address | Minimum 10 characters |
| Skills | At least one checkbox |
| Education | Must select from dropdown |
| Profile Summary | Minimum 20 characters |

### Optional Fields
- LinkedIn URL
- GitHub / Portfolio URL
- Languages Known
- Work Experience
- Projects
- Certifications
- Hobbies & Interests
- Profile Photo

---

## Sample Data

Use this to test the builder quickly:

| Field | Sample Value |
|-------|-------------|
| Full Name | Rahul Sharma |
| Job Title | Frontend Developer |
| DOB | 1999-05-15 |
| Gender | Male |
| Email | rahul.sharma@gmail.com |
| Mobile | 9876543210 |
| LinkedIn | https://linkedin.com/in/rahulsharma |
| GitHub | https://github.com/rahulsharma |
| Address | 42, MG Road, Bengaluru, Karnataka 560001 |
| Skills | Java, Python, Web, JavaScript |
| Languages | English, Hindi, Kannada |
| Education | Bachelor's |
| Experience | Infosys — Junior Developer — 2021-2023. Built REST APIs and dashboard UIs. |
| Projects | Weather App — React, OpenWeather API. Real-time weather dashboard. |
| Certifications | AWS Cloud Practitioner, Google UX Design Certificate |
| Hobbies | Reading, Chess, Photography |
| Summary | Passionate frontend developer with 2 years of experience building responsive web applications. Skilled in React, JavaScript, and modern CSS. Looking for challenging roles in product-based companies. |

---

## Sample Resume Output

When you fill in the sample data above and click **Build Resume**, the output looks like this:

```
┌─────────────────────────────────────────────────┐
│  [Photo]                                        │
│  RAHUL SHARMA                                   │
│  Frontend Developer                             │
│  rahul.sharma@gmail.com | 9876543210            │
│  linkedin.com/in/rahulsharma | github.com/...   │
├─────────────────────────────────────────────────┤
│  PROFILE                                        │
│  Passionate frontend developer with 2 years...  │
├─────────────────────────────────────────────────┤
│  SKILLS                                         │
│  • Java  • Python  • Web  • JavaScript          │
├─────────────────────────────────────────────────┤
│  EDUCATION                                      │
│  Bachelor's                                     │
├─────────────────────────────────────────────────┤
│  EXPERIENCE                                     │
│  Infosys — Junior Developer — 2021-2023.        │
│  Built REST APIs and dashboard UIs.             │
├─────────────────────────────────────────────────┤
│  PROJECTS                                       │
│  Weather App — React, OpenWeather API.          │
│  Real-time weather dashboard.                   │
├─────────────────────────────────────────────────┤
│  CERTIFICATIONS                                 │
│  AWS Cloud Practitioner, Google UX Design       │
├─────────────────────────────────────────────────┤
│  PERSONAL DETAILS                               │
│  DOB: 1999-05-15                                │
│  Gender: Male                                   │
│  Address: 42, MG Road, Bengaluru, KA 560001     │
│  Languages: English, Hindi, Kannada             │
├─────────────────────────────────────────────────┤
│  HOBBIES & INTERESTS                            │
│  Reading, Chess, Photography                    │
└─────────────────────────────────────────────────┘
```

---

## Dependencies

- **[html2pdf.js](https://github.com/eKoopmans/html2pdf.js)** — loaded via CDN for PDF export
- No other external libraries required

---

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
