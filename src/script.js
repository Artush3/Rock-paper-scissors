class Rps {
    selectors = {
        root: "[data-js-rps]",
        scorePlayer: "[data-js-rps-player-score]",
        scoreRobot: "[data-js-rps-robot-score]",
        description: "[data-js-rps-description]",
        choiceButton: "[data-js-rps-choice]",
    }

    nameClasses = {
        isRed: "is-red",
        isGreen: "is-green",
        isGrey: "is-grey"
    }

    constructor() {
        this.rootElement = document.querySelector(this.selectors.root)
        this.scorePlayerElement = this.rootElement.querySelector(this.selectors.scorePlayer)
        this.scoreRobotElement = this.rootElement.querySelector(this.selectors.scoreRobot)
        this.descriptionElement = this.rootElement.querySelector(this.selectors.description)
        this.choiceButtonElements = this.rootElement.querySelectorAll(this.selectors.choiceButton)
        this.userScore = 0;
        this.compScore = 0;
        this.entryPoint()
    }

    entryPoint = () => {
        // вешаем обработчики события на кнопки
        this.choiceButtonElements.forEach(element => {
            element.addEventListener("click", () => this.getWinner(element.getAttribute("data-js-rps-choice")))
        })
    }

    getWinner = (choiceUser) => {
        // выявляем победителя
        let listWithСhoice = ["rock", "paper", "scissor"]

        let objectWithVulnerability = {
            rock:"paper",
            paper:"scissor",
            scissor:"rock",
        }

        let choiceRobot = listWithСhoice[Math.floor(Math.random() * listWithСhoice.length)]

        let winner = null

        if(choiceUser == choiceRobot) {
            winner = "draw"
        } else {
            winner = objectWithVulnerability[choiceUser] == choiceRobot ? "robot" : "user"
        }

        this.render(winner, choiceUser, choiceRobot)
    }

    render = (winnerGame, choiceUser, choiceRobot) => {
        // красим кнопки
        this.choiceButtonElements.forEach(element => {
            element.classList.remove("is-red", "is-green", "is-grey")

            if(choiceUser != choiceRobot) {
                if(element.getAttribute("data-js-rps-choice") == choiceUser) {
                    element.classList.add("is-green")
                }

                if(element.getAttribute("data-js-rps-choice") == choiceRobot) {
                    element.classList.add("is-red")
                }
            } else {
                element.classList.add("is-grey")
            }
        })

        // Обновляем блок с информацией
        switch(winnerGame) {
            case "draw":
                this.descriptionElement.textContent = "Ничья!"
                break
            case "robot":
                ++this.compScore
                this.descriptionElement.textContent = "Компьютер победил!"
                this.scoreRobotElement.textContent = this.compScore
                break
            default:
                ++this.userScore
                this.descriptionElement.textContent = "Вы победили!"
                this.scorePlayerElement.textContent = this.userScore
                break
        }
    }
}

new Rps()