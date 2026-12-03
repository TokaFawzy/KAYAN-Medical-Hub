# KAYAN Medical Hub

## 🌐 Live Demo

The website is deployed and available online:

**[Visit KAYAN Medical Hub](https://kayan-medical-hub.vercel.app/)**


A modern, responsive website for **KAYAN Medical Hub**, designed to introduce the medical center, present its specialties and facilities, and help visitors find the information they need.

The website uses a premium medical visual identity built around deep petrol/navy tones, gold accents, and warm ivory backgrounds.

## ✨ Features

- Responsive layout for desktop, tablet, and mobile screens.
- Arabic, right-to-left (RTL) page layout.
- Home page introducing KAYAN Medical Hub.
- About page presenting the center.
- Services page showcasing medical specialties.
- Doctors page for doctor-related information.
- Center page highlighting the center and its facilities.
- Branches page displaying branch information.
- Contact page with contact information and communication links.
- Shared navigation bar and footer.
- Optimized website images, including WebP assets.

> **Note:** KAYAN Medical Hub is an informational website. It does not provide an online appointment-booking system.

## 🛠️ Built With

- **Angular 20** – Frontend framework
- **TypeScript** – Application logic
- **SCSS / CSS** – Styling
- **Bootstrap** – Responsive layout and UI utilities
- **Angular Router** – Page navigation

## 🎨 Design Identity

The interface follows a premium medical design direction:

- Petrol / navy – primary brand color
- Gold – accent color
- Ivory / off-white – background color
- RTL layout – Arabic-first experience
- Responsive components and layouts

## 📄 Website Pages

| Page | Route | Description |
|---|---|---|
| Home | `/` | Main introduction and highlights |
| About | `/about` | Information about KAYAN Medical Hub |
| Services | `/services` | Medical specialties and services |
| Doctors | `/doctors` | Doctors information |
| Center | `/center` | Center overview and facilities |
| Branches | `/branches` | Available branches |
| Contact | `/contact` | Contact details and communication options |

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- Angular CLI (optional; you can use `npx` instead)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/TokaFawzy/KAYAN-Medical-Hub.git
   ```

2. Navigate to the project directory:

   ```bash
   cd KAYAN-Medical-Hub
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npx ng serve
   ```

5. Open your browser at:

   ```text
   http://localhost:4200/
   ```

The development server reloads the application when source files are changed.

## 🏗️ Build

To create a production build, run:

```bash
npx ng build
```

The generated build files are placed in the `dist/` directory.

## 📁 Project Structure

The project is organized into Angular pages and shared components. The main application source is inside `src/`.

```text
KAYAN-Medical-Hub/
├── public/
│   └── images/
├── src/
│   ├── app/
│   │   ├── pages/
│   │   │   ├── home/
│   │   │   ├── about/
│   │   │   ├── services/
│   │   │   ├── doctors/
│   │   │   ├── center/
│   │   │   ├── branches/
│   │   │   └── contact/
│   │   └── components/
│   │       ├── navbar/
│   │       └── footer/
│   └── styles.scss
├── angular.json
├── package.json
└── README.md
```

## 🖼️ Performance

Website images are optimized to reduce page weight and improve loading performance. WebP is used for supported image assets where available.

## 🔗 Repository

[ KAYAN Medical Hub on GitHub ](https://github.com/TokaFawzy/KAYAN-Medical-Hub)

## 📌 Future Improvements

- Further accessibility and performance refinements.
- Additional content and verified information for center branches and medical staff.
- Ongoing responsive UI/UX improvements.

## 📄 License

No license has been specified for this repository yet.
