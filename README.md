# Student Information Portal

A simple Next.js (App Router) project demonstrating **file-based routing**.

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Required Routes

| URL Route           | Page Description       | File                                |
|----------------------|-------------------------|--------------------------------------|
| `/`                  | Home Page                | `app/page.js`                        |
| `/about`             | About the Portal         | `app/about/page.js`                  |
| `/students`          | List of Students         | `app/students/page.js`               |
| `/students/profile`  | Student Profile           | `app/students/profile/page.js`       |
| `/contact`           | Contact Information       | `app/contact/page.js`                |

## How File-Based Routing Works Here

In the Next.js App Router, every route corresponds to a folder inside
`app/`, and the folder becomes a URL segment when it contains a
`page.js` file.

```
app/
├── layout.js                 -> shared layout (navbar) for every route
├── page.js                   -> "/"                 (Home)
├── about/
│   └── page.js                -> "/about"            (About)
├── students/
│   ├── page.js                -> "/students"         (Students list)
│   └── profile/
│       └── page.js            -> "/students/profile" (Student Profile - nested route)
└── contact/
    └── page.js                -> "/contact"          (Contact)
```

### Key routing concepts demonstrated

- **Static routes**: `app/about/page.js`, `app/contact/page.js`, and the
  root `app/page.js` become `/about`, `/contact`, and `/` automatically —
  no route config file needed.
- **Folder = URL segment**: `app/students/page.js` becomes `/students`
  simply because it lives in a folder named `students`.
- **Nested routing**: `app/students/profile/page.js` is nested one level
  inside the `students/` folder, so Next.js automatically maps it to
  `/students/profile` — the folder structure IS the URL structure.
- **Shared layout**: `app/layout.js` wraps every page with a common
  `<Navbar />`, so navigation persists across route changes.

## Project Structure

```
student-portal/
├── app/
│   ├── layout.js
│   ├── page.js
│   ├── globals.css
│   ├── about/
│   │   └── page.js
│   ├── students/
│   │   ├── page.js
│   │   └── profile/
│   │       └── page.js
│   └── contact/
│       └── page.js
├── components/
│   └── Navbar.js
├── data/
│   └── students.js
├── package.json
└── next.config.mjs
```
