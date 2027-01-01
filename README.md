# Year Progress Tracker

Year Progress Tracker is a simple and visually engaging web app that shows how much of the current year has passed. The app calculates the progress of the year in real-time and presents it through a dynamic progress bar.

---

## 🚀 **Features**
- 📅 **Live Year Progress**: Displays the exact day of the year and the percentage completed so far.
- 🏞 **Dynamic Progress Bar**: A sleek, responsive progress bar that updates every second.
- 📊 **Accurate Calculations**: Handles both leap and common years using calendar dates.
- 🖼 **Modern Design**: Clean UI with beautiful SVG assets for a professional feel.
- **Links to Projects**:
  - [Year Progress](https://year-progresss.web.app/): Learn more about the creator’s work.

---


## 🛠️ **Technologies Used**
- **Frontend Framework**: [React.js](https://reactjs.org/)
- **Styling**: Tailwind CSS for responsive and modern design.
- **Date Handling**: native `Date` (`src/lib/progress.ts`).
- **Tests**: Vitest (`npm test`).

---

## 📦 **Setup Instructions**
1. Clone the repository:
   ```bash
   git clone https://github.com/Mykola-Dzoban/year-progress.git
   cd year-progress
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser at [http://localhost:3000](http://localhost:3000).

---

## ⚙️ **How It Works**
1. **Leap Year Detection**: The number of days (365 or 366) is counted between January 1 of this year and of the next one.
2. **Current Day Calculation**: The day of the year comes from the local calendar date; the percentage comes from the time elapsed since local midnight on January 1.
3. **Progress Bar Rendering**:
   - **Filled Section**: Proportional to the percentage of the year completed.
   - **Empty Section**: Covers the remaining percentage of the year.

---

## 🤝 **Contributing**
Contributions are welcome! Feel free to fork the repo and submit pull requests. For major changes, please open an issue first to discuss your ideas.

---

## 📄 **License**
This project is licensed under the [MIT License](./LICENSE).

---

## 🌐 **Live Demo**
Check out the live version here: [Year Progress Tracker](https://year-progresss.web.app/)

---

## ✨ **Credits**
- **Icons**: Original SVG assets.
- **Developed by**: [Mykola Dzoban](https://github.com/Mykola-Dzoban).

Enjoy tracking your year's progress! 🎉