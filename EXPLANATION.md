# Resume Builder — Complete Code Explanation

This document explains every file, every HTML tag, every CSS property, and every JavaScript method used in this project.

---

## Project Files

| File | Type | Purpose |
|------|------|---------|
| `index.html` | HTML | The main page — contains the form and resume output structure |
| `style.css` | CSS | All the styling — layout, colors, fonts, photo box, resume look |
| `sc.js` | JavaScript | All the logic — validation, photo upload, resume building, PDF download, edit |
| `README.md` | Markdown | Project overview and sample data |
| `EXPLANATION.md` | Markdown | This file — explains everything |

---

---

# FILE 1: `index.html`

This is the main HTML file. It has two sections:
1. **Form Section** — where user fills in their details
2. **Resume Section** — where the generated resume is displayed

---

## HTML Tags Used

### Document Structure Tags

| Tag | Line | What It Does |
|-----|------|-------------|
| `<!DOCTYPE html>` | 1 | Tells the browser this is an HTML5 document |
| `<html lang="en">` | 2 | Root element of the page. `lang="en"` says the content is in English |
| `<head>` | 3 | Contains metadata — things the browser needs but the user doesn't see |
| `<meta charset="UTF-8">` | 4 | Sets character encoding to UTF-8 so special characters (like ✏️, 📥) work |
| `<title>` | 5 | Sets the text shown on the browser tab: "Simple Resume Builder" |
| `<link rel="stylesheet" href="style.css">` | 6 | Connects the CSS file to this HTML page |
| `<body>` | 8 | Contains everything visible on the page |
| `<script src="...">` | 146-147 | Loads external JavaScript files (html2pdf library + our sc.js) |

### Layout & Grouping Tags

| Tag | Where Used | What It Does |
|-----|-----------|-------------|
| `<div>` | Throughout | A generic container — used to group elements together. Has no meaning on its own |
| `<h2>` | Line 11 | A heading — "Resume Builder" title at the top of the form |
| `<h1>` | Resume output | The person's name in the resume (biggest heading) |
| `<h3>` | Resume output | Section headings in the resume (Profile, Skills, etc.) |
| `<p>` | Resume output | A paragraph of text |
| `<ul>` | Resume output | An unordered (bulleted) list |
| `<li>` | Resume output | A single list item inside `<ul>` |
| `<br>` | Resume output | A line break — forces text to the next line |
| `<span>` | Line 19 | An inline container — used for the "Click to upload" text |
| `<img>` | Line 18 | Displays an image — used for the photo preview |

### Form Tags

| Tag | Attribute | What It Does |
|-----|-----------|-------------|
| `<form id="profileForm">` | id | A form container. The `id` lets JavaScript find it |
| `<label>` | — | Text that describes an input field (e.g. "Full Name") |
| `<input type="text">` | type="text" | A single-line text box (used for name, email, mobile, etc.) |
| `<input type="date">` | type="date" | A date picker — shows a calendar dropdown |
| `<input type="radio">` | name="gender" | A radio button — only one can be selected in a group with the same `name` |
| `<input type="checkbox">` | name="skills" | A checkbox — multiple can be selected at once |
| `<input type="file">` | accept="image/*" | A file picker — `accept="image/*"` limits it to image files only |
| `<textarea>` | — | A multi-line text box (used for address, experience, projects, etc.) |
| `<select>` | — | A dropdown menu |
| `<option>` | value | One choice inside a `<select>` dropdown |
| `<button type="submit">` | type="submit" | A button that submits the form when clicked |

### Important HTML Attributes Used

| Attribute | Example | What It Does |
|-----------|---------|-------------|
| `id` | `id="name"` | Gives an element a unique name so JavaScript can find it with `getElementById` |
| `class` | `class="form-group"` | Assigns a CSS class for styling. Multiple elements can share the same class |
| `name` | `name="gender"` | Groups radio buttons/checkboxes together |
| `value` | `value="Male"` | The data that gets sent when a radio/checkbox is selected |
| `placeholder` | `placeholder="English, Hindi"` | Gray hint text shown inside an empty input |
| `hidden` | on `<input type="file">` | Hides the element from view (the file input is hidden, we show a custom photo box instead) |
| `alt` | `alt="Photo preview"` | Alternative text for images — shows if the image can't load, also used by screen readers |
| `accept` | `accept="image/*"` | Limits file picker to only accept image files |
| `type` | `type="submit"` | Defines the behavior of an input or button |

### HTML Comments

| Comment | Line | Purpose |
|---------|------|---------|
| `<!-- Photo Upload -->` | 14 | Marks the start of the photo upload section |
| `<!-- New: Certifications -->` | 115 | Marks the certifications field (new addition) |
| `<!-- New: Hobbies & Interests -->` | 121 | Marks the hobbies field (new addition) |
| `<!-- Resume Output -->` | 137 | Marks the start of the resume display section |

---

---

# FILE 2: `style.css`

This file controls how everything looks — colors, sizes, spacing, layout.

---

## CSS Selectors Used

| Selector | Type | What It Targets |
|----------|------|----------------|
| `body` | Element | The entire page body |
| `.container` | Class | The main white card that holds the form/resume |
| `h2` | Element | The "Resume Builder" heading |
| `.form-group` | Class | Each form field wrapper (adds spacing between fields) |
| `label` | Element | All labels above input fields |
| `input[type=text]` | Attribute | All text inputs |
| `input[type=date]` | Attribute | The date picker input |
| `textarea` | Element | All multi-line text boxes |
| `select` | Element | The dropdown menu |
| `.error` | Class | Error message text below fields |
| `button` | Element | All buttons |
| `button:hover` | Pseudo-class | Button appearance when mouse hovers over it |
| `.photo-group` | Class | The photo upload wrapper |
| `.photo-box` | Class | The circular dashed upload area |
| `.photo-box:hover` | Pseudo-class | Photo box when hovered |
| `.photo-text` | Class | The "Click to upload" text |
| `.photo-preview` | Class | The uploaded photo image |
| `.resume-actions` | Class | The Edit/Download button row |
| `.resume-actions button` | Nested | Buttons inside the actions row |
| `.resume` | Class | The resume output container |
| `.resume-header` | Class | Top of resume (photo + name + contact) |
| `.resume-photo` | Class | Profile photo in the resume |
| `.resume-header h1` | Nested | The person's name in the resume |
| `.resume-title` | Class | Job title text below the name |
| `.resume-contact` | Class | Email/phone/links line |
| `.resume-section` | Class | Each section block in the resume |
| `.resume-section h3` | Nested | Section headings (Skills, Education, etc.) |
| `.resume ul` | Nested | Bulleted lists inside the resume |
| `.hidden` | Class | Utility class that hides an element |

---

## CSS Properties Explained

### Body & Container

| Property | Value | What It Does |
|----------|-------|-------------|
| `font-family` | `Arial, Helvetica, sans-serif` | Sets the font. Browser tries Arial first, then Helvetica, then any sans-serif |
| `background` | `#eef2f7` | Light gray-blue background color for the full page |
| `width` | `750px` | Fixed width of the white card |
| `margin` | `30px auto` | 30px top/bottom spacing, `auto` centers it horizontally |
| `padding` | `20px 30px` | Inner spacing — 20px top/bottom, 30px left/right |
| `border-radius` | `8px` | Rounds the corners of the container |
| `box-shadow` | `0 5px 15px rgba(0,0,0,0.1)` | Adds a soft drop shadow below the card |

### Inputs & Text Areas

| Property | Value | What It Does |
|----------|-------|-------------|
| `width` | `100%` | Input stretches to fill its parent container |
| `padding` | `8px` | Inner spacing inside the input |
| `border` | `1px solid #ccc` | Light gray border around the input |
| `border-radius` | `4px` | Slightly rounds the input corners |

### Buttons

| Property | Value | What It Does |
|----------|-------|-------------|
| `background` | `black` | Black background color |
| `color` | `white` | White text |
| `border` | `none` | Removes the default browser border |
| `cursor` | `pointer` | Changes mouse cursor to a hand when hovering |

### Photo Box

| Property | Value | What It Does |
|----------|-------|-------------|
| `border` | `2px dashed #ccc` | Dashed gray border (indicates upload area) |
| `border-radius` | `50%` | Makes it a perfect circle |
| `display` | `flex` | Uses flexbox layout |
| `align-items` | `center` | Vertically centers content inside |
| `justify-content` | `center` | Horizontally centers content inside |
| `overflow` | `hidden` | Clips the photo to the circular shape |
| `object-fit` | `cover` | Makes image fill the circle without stretching |

### Resume Header

| Property | Value | What It Does |
|----------|-------|-------------|
| `display` | `flex` | Puts photo and info side-by-side |
| `gap` | `16px` | Space between photo and text |
| `border-bottom` | `2px solid black` | Black line separating header from content |

### Resume Sections

| Property | Value | What It Does |
|----------|-------|-------------|
| `margin-top` | `15px` | Space above each section |
| `border-bottom` | `1px solid #ccc` | Light line under each section heading |
| `padding-bottom` | `4px` | Space between heading text and underline |

### Hidden Class

| Property | Value | What It Does |
|----------|-------|-------------|
| `display` | `none` | Completely hides the element — it takes no space on the page |

---

---

# FILE 3: `sc.js`

This is the JavaScript file. It handles all the interactive behavior.

---

## Variables

| Variable | Type | What It Stores |
|----------|------|---------------|
| `photoSrc` | `null` / string | Stores the uploaded photo as a base64 data URL, or `null` if no photo uploaded |
| `valid` | boolean | Tracks whether the form has passed all validation checks |
| `name` | string | The full name from the form |
| `title` | string | The job title from the form |
| `dob` | string | The date of birth value |
| `gender` | DOM element | The selected gender radio button element |
| `email` | string | The email from the form |
| `mobile` | string | The mobile number from the form |
| `address` | string | The address from the form |
| `skills` | NodeList | List of all checked skill checkboxes |
| `education` | string | The selected education level |
| `summary` | string | The profile summary text |
| `linkedin` | string | LinkedIn URL |
| `github` | string | GitHub/portfolio URL |
| `languages` | string | Languages known |
| `experience` | string | Work experience text |
| `projects` | string | Projects text |
| `certifications` | string | Certifications text |
| `hobbies` | string | Hobbies text |
| `skillList` | array | Array of `<li>` tags built from checked skills |
| `photoHTML` | string | HTML string for the photo `<img>` tag (or empty) |
| `resumeHTML` | string | The complete HTML string for the resume output |

---

## JavaScript Methods & Functions Used

### DOM Methods

| Method | Example | What It Does |
|--------|---------|-------------|
| `document.getElementById()` | `document.getElementById("name")` | Finds ONE element by its `id` attribute |
| `document.querySelector()` | `document.querySelector('input[name="gender"]:checked')` | Finds the FIRST element matching a CSS selector |
| `document.querySelectorAll()` | `document.querySelectorAll(".error")` | Finds ALL elements matching a CSS selector — returns a list |
| `.value` | `document.getElementById("name").value` | Gets the current text/value inside an input |
| `.value.trim()` | `name.trim()` | Removes whitespace from the start and end of a string |
| `.innerText` | `el.innerText = "error message"` | Sets/gets the visible text of an element |
| `.innerHTML` | `el.innerHTML = "<h1>Hello</h1>"` | Sets/gets the HTML content inside an element |
| `.classList.add()` | `el.classList.add("hidden")` | Adds a CSS class to an element |
| `.classList.remove()` | `el.classList.remove("hidden")` | Removes a CSS class from an element |
| `.style.display` | `el.style.display = "none"` | Directly changes a CSS property on an element |
| `.click()` | `document.getElementById("photoInput").click()` | Simulates a click on an element |
| `.scrollIntoView()` | `el.scrollIntoView({behavior: "smooth"})` | Smoothly scrolls the page to make the element visible |
| `window.scrollTo()` | `window.scrollTo({top: 0})` | Scrolls the page to a specific position |

### Event Handling

| Event | Used On | What It Does |
|-------|---------|-------------|
| `.onclick` | photoBox, editBtn, downloadBtn | Runs a function when the element is clicked |
| `.onchange` | photoInput | Runs a function when the user selects a file |
| `.onsubmit` | profileForm | Runs a function when the form is submitted (Build Resume button) |
| `e.preventDefault()` | Form submit | Stops the form from reloading the page (default browser behavior) |

### FileReader API (Photo Upload)

| Step | Code | What It Does |
|------|------|-------------|
| 1 | `var file = e.target.files[0]` | Gets the file the user selected |
| 2 | `var reader = new FileReader()` | Creates a FileReader object that can read files |
| 3 | `reader.readAsDataURL(file)` | Reads the file and converts it to a base64 string |
| 4 | `reader.onload = function(ev) {...}` | Runs when reading is done — `ev.target.result` contains the base64 image data |

### Array/List Methods

| Method | Example | What It Does |
|--------|---------|-------------|
| `.forEach()` | `skills.forEach(function(s) {...})` | Loops through each item in a list and runs a function |
| `.push()` | `skillList.push("<li>" + s.value + "</li>")` | Adds an item to the end of an array |
| `.join("")` | `skillList.join("")` | Combines all array items into a single string |

### String Methods

| Method | Example | What It Does |
|--------|---------|-------------|
| `.trim()` | `name.trim()` | Removes spaces from start/end |
| `.includes()` | `email.includes("@")` | Checks if a string contains a specific character/word — returns true/false |
| `.replace()` | `experience.replace(/\n/g, '<br>')` | Replaces text. Here it replaces newlines with `<br>` tags |
| `.length` | `name.length` | Returns the number of characters in a string |
| `isNaN()` | `isNaN(mobile)` | Returns true if the value is Not A Number |

### html2pdf.js (PDF Download)

| Step | Code | What It Does |
|------|------|-------------|
| 1 | `html2pdf()` | Creates a new pdf generator instance |
| 2 | `.set(opt)` | Passes configuration options (margins, quality, paper size) |
| 3 | `.from(resumeEl)` | Tells it which HTML element to convert |
| 4 | `.save()` | Generates and downloads the PDF file |
| 5 | `.then(function() {...})` | Runs after the PDF is saved — resets the button text |

### PDF Options Explained

| Option | Value | What It Does |
|--------|-------|-------------|
| `margin` | `0.4` | 0.4 inch margin on all sides |
| `filename` | `"Name_Resume.pdf"` | The downloaded file name |
| `image.type` | `"jpeg"` | Image format used internally |
| `image.quality` | `0.98` | Image quality (0 to 1, higher = better) |
| `html2canvas.scale` | `2` | Renders at 2x resolution for sharper text |
| `jsPDF.unit` | `"in"` | Uses inches as the measurement unit |
| `jsPDF.format` | `"a4"` | Standard A4 paper size |
| `jsPDF.orientation` | `"portrait"` | Vertical page layout |

---

---

## Validation Rules Summary

| Field | Rule | Error Message |
|-------|------|---------------|
| Full Name | Minimum 3 characters | "Please enter a valid name (at least 3 characters)" |
| Job Title | Minimum 2 characters | "Please enter your job title or role" |
| Date of Birth | Must be selected | "Please select your date of birth" |
| Gender | One must be chosen | "Please select your gender" |
| Email | Must contain `@` and `.` | "Please enter a valid email address (e.g. name@example.com)" |
| Mobile | Exactly 10 digits, numbers only | "Please enter a valid 10-digit mobile number" |
| Address | Minimum 10 characters | "Please enter your full address (at least 10 characters)" |
| Skills | At least 1 checkbox | "Please select at least one skill" |
| Education | Must select from dropdown | "Please select your education level" |
| Profile Summary | Minimum 20 characters | "Please write a profile summary (at least 20 characters)" |

---

## How the Code Flows

```
User opens index.html
    ↓
Browser loads style.css (styling) and sc.js (logic)
    ↓
User sees the form (formSection is visible, resumeSection is hidden)
    ↓
User optionally uploads a photo → FileReader converts it to base64 → preview shown
    ↓
User fills in all fields and clicks "Build Resume"
    ↓
sc.js validates all required fields
    ↓
If errors → show error messages, scroll to first error, stop
    ↓
If valid → build resume HTML string from all field values
    ↓
Insert resume HTML into profileDisplay div
    ↓
Hide formSection, show resumeSection
    ↓
User can click "Edit Resume" → hides resume, shows form again (data preserved)
    ↓
User can click "Download PDF" → html2pdf converts resume div to PDF and downloads it
```
