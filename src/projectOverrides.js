// Put your own text here. Key = exact GitHub repo name. Anything you leave out falls back to
// the repo's GitHub description / README. "details" supports Markdown and is shown in the popup.
export const overrides = {
    "weather-report": {
        title: "Cheonan Weather Report",
        desc: "A menu-driven Python console app that shows a 5-day forecast for Cheonan with outfit tips, weather scores and temperature statistics.",
        tags: ["Python", "Console app"],
        details: `## What it does
Cheonan Weather Report is a console program I wrote for a Python programming assignment. From one menu you can check today's weather, see a 5-day forecast for Cheonan, South Korea, get a weather tip and an outfit suggestion, see a star-rated weather score, read a random weather fact, and view temperature statistics.

## Key features
- A menu with 7 options that keeps running until you choose Exit, and shows a message when the input is invalid.
- A 5-day forecast with high and low temperatures, humidity, and an emoji for each day.
- Outfit recommendations based on the day's high temperature, and tips based on the weather.
- A star-rating score for each day's weather.
- Statistics: average high and low temperatures, plus the warmest and coldest days.
- Random weather facts.

## How it works
The forecast is stored as a list of dictionaries, one for each day. A separate function handles each feature, and the menu simply calls the right one. The data is sample data, not a live weather feed.

## Tools used
- Python (standard library only, using the random module)
- Lists and dictionaries, functions, loops, f-strings and lambda expressions

## What I learned
This was one of my first complete Python programs. Splitting it into small functions, one for each menu option, made it much easier to understand and fix. I also practiced working with lists of dictionaries, and saw how f-strings and emojis make console output friendlier. Next time I would connect it to a real weather API instead of fixed sample data.`,
    },
    "adclass": {
        title: "AdClass",
        desc: "Coursework repository with Python practice programs, starting with a prime number checker.",
        tags: ["Python"],
        details:
            "## What it is\nA class project repository. It currently contains `prime-number.py`, a Python program about prime numbers.\n\n## Tools used\n- Python\n\n## What I learned\n[Add 1-2 lines: how the program works and what concept it practiced.]",
    },
    // RC car: fill in, then remove the // marks at the start of each line below.
    // "rc_car": {
    //   title: "RC Car",
    //   desc: "One sentence on what the car does and how it is controlled.",
    //   tags: ["tool 1", "tool 2"],
    // },
};

// Projects added by hand. They are ALWAYS shown, even for private repos or repos owned by someone else,
// and they don't depend on GitHub's API. Leave repo: "" if the repo is private (the Code button is then hidden).
export const manualProjects = [
    {
        title: "WearCast (team project)",
        desc: "A Python Telegram bot that checks the weather and air quality every morning and recommends what to wear from your own closet.",
        tags: ["Python", "Telegram Bot API", "Weather API", "Team project"],
        repo: "https://github.com/hwangjh0220/Autofit_teamproject",
        live: "",
        details: `## What it does
WearCast is an automated Python project. Every morning it collects the short-term forecast from the Korea Meteorological Administration (temperature, rain type, wind speed) and air quality data from AirKorea (fine dust PM10 and ultrafine dust PM2.5). It then picks the best outfit from the user's real wardrobe and sends a morning briefing through a Telegram bot.

## Key features
- **Live weather and air quality:** temperature, daily high and low, rain type and wind speed from the weather API, and PM10 and PM2.5 grades from the air quality API.
- **Location-based coordinates:** a Lambert conformal conic projection converts latitude and longitude into the weather service's grid coordinates (nx, ny) automatically.
- **Closet-based recommendations:** instead of generic advice, it filters the user's own clothing list (closet.json) into tops, bottoms and outerwear that suit the temperature.
- **Smart reminders:** it suggests taking an umbrella based on rain probability, and recommends a KF94 or KF80 mask based on dust levels.
- **Unattended automation:** it runs through the Telegram Bot API, so tokens don't expire, and it can send the briefing to a whole team group chat in a readable Markdown card.
- **Scheduling and security:** the schedule library triggers the pipeline at a set time (for example 07:30), and python-dotenv keeps API keys and the bot token out of the code in a .env file.

## Tools used
- Python
- Telegram Bot API
- Korea Meteorological Administration forecast API
- AirKorea air quality API
- schedule, python-dotenv
- JSON data for the closet inventory

## My role
For this project, I built the Telegram bot notification module (notifier.py) to deliver AI outfit recommendations to team members. I integrated the bot token and group chat ID to send messages reliably to the group chat, and secured sensitive credentials by storing tokens in a .env file.

## What I learned
I learned how to build a game as a separate module that fits into a shared hub, and how to work in a team with branches and pull requests. Writing 38 unit tests taught me to check edge cases, like invalid moves, draws and every winning line, before sharing code with teammates.`,


    },
    {
        title: "Game Hub (team project)",
        desc: "A console mini-game collection built by a team of five to practice GitHub collaboration. I built the Tic-Tac-Toe game, with emoji themes, colored output and 38 unit tests.",
        tags: ["Python", "unittest", "Git & GitHub", "Team project"],
        repo: "https://github.com/hwangjh0220/minigame_poject",
        live: "",
        details: `## What it does
Game Hub is a collection of console mini games that you launch from one menu (main.py). It was built as a hands-on project for practicing teamwork on GitHub. The hub includes Hangman, Rock-Paper-Scissors and Tic-Tac-Toe, with Number Baseball planned, and each game was developed by a different team member.

## My part: Tic-Tac-Toe
I built the Tic-Tac-Toe game (games/tictactoe.py) and its tests:
- A TicTacToe class that sets up the board, validates moves, and detects wins and draws.
- 4 emoji themes (Classic, Pets, Space, Fire & Ice) and colored terminal output using ANSI color codes.
- Random witty comments after wins, draws and moves.
- A replay loop that keeps score across as many rounds as the players want.
- Python standard library only, so nothing needs to be installed.
- 38 unit tests written with unittest, covering moves, wins, draws, themes and score tracking.

## Team workflow
- Each game lived on its own feature branch and was merged through a pull request, with at least one teammate's approval.
- Commit messages followed a shared format (feat, fix, test, docs, chore).
- Passwords, tokens and .env files were never committed.

## Tools used
- Python and unittest
- Git and GitHub (branches, pull requests, code review)
- ANSI escape codes for the terminal colors

## What I learned
I learned how to build a game as a separate module that fits into a shared hub, and how to work in a team with branches and pull requests. Writing 38 unit tests taught me to check edge cases, like invalid moves, draws and every winning line, before sharing code with teammates.`,
    },
];