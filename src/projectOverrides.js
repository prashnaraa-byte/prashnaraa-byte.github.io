// Put your own text here. Key = exact GitHub repo name. Anything you leave out falls back to
// the repo's GitHub description / README. "details" supports Markdown and is shown in the popup.
export const overrides = {
    "weather-report": {
        title: "Weather Report",
        desc: "A Python program that generates a weather report.",
        tags: ["Python"],
        details:
            "## What it does\nA Python script (`weather_report.py`) that produces a weather report.\n\n## Tools used\n- Python\n\n## What I learned\n[Add 1-2 lines: where the weather data comes from and what the report shows.]",
    },
    "rc_car": {
        title: "RC Car",
        desc: "Your one-sentence description.",
        tags: ["Python"],
    },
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
[Implemented the Telegram bot notification module (notifier.py) to send AI outfit recommendations to the group chat using a bot token and chat ID, with sensitive tokens externalized to .env.]`,
    },
    // Paste this in place of the old Minigame { ... }, block inside manualProjects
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
[Add 1-2 lines, for example about working with branches and pull requests, or testing your own code.]`,
    },// Paste this in place of the old Minigame { ... }, block inside manualProjects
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
[Add 1-2 lines, for example about working with branches and pull requests, or testing your own code.]`,
    },

];