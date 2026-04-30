# Harry Porter English Learning App (Primary 4)

A beginner-friendly web app for Primary 4 students to practice:
- Vocabulary
- Sentence building
- Grammar
- Quick quizzes

## Content source note
This app uses **original, simplified learning sentences** that are *inspired by themes and characters* from the Harry Potter book series (e.g., Harry, Hermione, Ron, castle, library, owls). It does **not** include direct copyrighted passages from the novels.

## For parents: Download and use (easy steps)

### Option A: Download ZIP from GitHub (easiest)
1. Open the repository page in your browser.
2. Click **Code** → **Download ZIP**.
3. Unzip the folder on your computer.
4. Open the unzipped folder.
5. Double-click `index.html`.
6. The app opens in your web browser (Chrome/Edge/Safari/Firefox).

### Option B: Using Git (if installed)
1. Open Terminal (Mac/Linux) or PowerShell (Windows).
2. Run:
   ```bash
   git clone <REPO_URL>
   ```
3. Open the new folder:
   ```bash
   cd Harry-Porter-English-Learning
   ```
4. Open `index.html` in your browser.

## No installation needed
- No npm install
- No server required
- Works offline after files are downloaded

## Student usage guide
1. Start in **Words** and read each vocabulary card.
2. Move to **Sentences** and tap words in order.
3. Complete **Grammar** questions.
4. Click **Start Quiz** in **Quick Quiz**.
5. Collect stars (`Daily Stars`) as motivation.

## Built-in language storage
The app now ships with a built-in language storage model in `app.js` (`seededLanguageStore`) and persists it automatically to browser `localStorage` using the key `hp_primary4_language_store_v1`.

This means parents/students do **not** need to insert content manually before using the app.
