# 📝 Vocabulary Game – English Project (Semester 2)

## 📚 Project Overview

This personnal project is a **vocabulary game** created for our **first semester English course**.
The goal is to improve our English vocabulary with a home made English Quizz. 
I choosed to make a **website** because I find it more fun and interactive, and also more interesting as an IT student.

🔗 **Play the game here:**
[https://dwarves.iut-fbleau.fr/~demircio/EngWords/](https://dwarves.iut-fbleau.fr/~demircio/EngWords/)

---

## 🎯 How the Game Works

* A word is displayed on the screen.
* The player must choose the correct definition among 4 choices.
* Each correct answer gives **10 points**.
* There are **10 questions** per game, related to our English lessons.
* The final score is displayed at the end.

Main pages:

* `index.html` → Home page
* `game.html` → The game itself
* `end.html` → Final score page

The score is stored using `localStorage` and displayed at the end of the game .

The questions and answers are dynamically loaded using `load_words.php`, and the score is saved with `save_score.php`.

---

## 🛠️ Technologies Used

* **HTML**
* **CSS**
* **JavaScript**
* **PHP**
* Hosted on the schools's server

The game logic (questions, score, answer validation) is handled with JavaScript in `game.js` .
The design is done with a custom CSS file to make it clean and modern .

---

## 👨‍🎓 Informations

* Course: English – Semester 2
* Student: Computer Science 
* University: University Institute of Technology of Fontainebleau C