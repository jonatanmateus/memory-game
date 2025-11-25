// Variaveis de estado jogo:
let flippedCards = [] // arrays que armazena as cartas viradas (sempre terá no máximo duas) 
let matchedPairs = 0 //contador de pares encontrados.
let attempts = 0 //contador de tentativas do jogador.
let isCheckingPair = false // Trava o jogo em quanto verifica o par ou esconde as cartas.

// array com todas as cartas do jogo
const cardItems = [
    {id: 1, content: "🚀", matched: false }, //objeto / cada objeto é uma carta
    {id: 2, content: "🚀", matched: false },
    {id: 3, content: "🛰", matched: false },
    {id: 4, content: "🛰", matched: false },
    {id: 5, content: "💻", matched: false },
    {id: 6, content: "💻", matched: false },
    {id: 7, content: "🏎", matched: false },
    {id: 8, content: "🏎", matched: false },
    {id: 9, content: "🎲", matched: false },
    {id: 10, content: "🎲", matched: false },
    {id: 11, content: "🍧", matched: false },
    {id: 12, content: "🍧", matched: false },
    {id: 13, content: "🦊", matched: false },
    {id: 14, content: "🦊", matched: false },
    {id: 15, content: "🐼", matched: false },
    {id: 16, content: "🐼", matched: false },
]

// função de embaralhar cartas

function shuffleCards(array){
    const shuffled = array.sort(() => (Math.random() > 0.5 ? 1 : -1))
    return shuffled
}

const cards = shuffleCards(cardItems)
console.log(cards)

// função para criar as cartas
function createCard(card){
    const cardElement = document.createElement("div")
    cardElement.className = "card"

    //cria o elemento do emoji
    const emoji = document.createElement("span")
    emoji.className = "card-emoji"
    emoji.textContent = card.content

    //adiciona o emoji ao card
    cardElement.appendChild(emoji)

    // adiciona o evento de click na carts
    cardElement.addEventListener("click", () => handleCardClick(cardElement, card))

    return cardElement
}



//funcão deck de cartas / gerar as cartas no html / renderizar apenas

function renderCards(){
    const deck = document.getElementById("deck")
    deck.innerHTML = ""

    const cards = shuffleCards(cardItems)
    cards.forEach((item) => { 
        const cardElement = createCard(item)
        deck.appendChild(cardElement)

    })        
    
}

function handleCardClick(cardElement, card){
    if(
        isCheckingPair || //ignora o click enquanto verifica o par
        cardElement.classList.contains("revealed") // ignora o click se a carta já esta virada
    ) {
        return
    }
    //revela a carta
    cardElement.classList.add("revealed")    

    //adicionar no array as cartas que estão viradas
    flippedCards.push({cardElement, card})

    // verifica se é a 2 carta virada.
    if(flippedCards.length === 2) {
        // atualiza para verdadeiro para sinalizar que vamos verificar o par
        isCheckingPair = true
        // incrementa o contador de tentativas
        attempts++

        // selecionar as cartas

        const [firtsCard, secondCard] = flippedCards
    // verificar se as cartas fomram um par
    if(firtsCard.card.content === secondCard.card.content) {
        // incrementa os pares encontrados
        matchedPairs++
        flippedCards = []
        isCheckingPair = false

        // marcar as cartas como encontradas
        cardItems.forEach(item => {
            if(item.content === firtsCard.card.content ){
                item.matched = true
            }
        })

        // verifica se tem items para encontrar
        const toFind = cardItems.find(item => item.matched === false)

        if(!toFind){
            alert("Prabéns, você encontrou todos os pares!")
        }
    } else {
        setTimeout(() => {
        firtsCard.cardElement.classList.remove("revealed")
        secondCard.cardElement.classList.remove("revealed")
        flippedCards = []
        isCheckingPair = false
        }, 1000)        
    }
        updateStats()
    }
}

function updateStats(){
    document.getElementById("stats").textContent = `${matchedPairs} acertos de ${attempts} tentativas`
}

// função que reinicia o jogo
function resetGame(){
    flippedCards = []
    matchedPairs = 0
    attempts = 0
    isCheckingPair = false
    
    // desmarcar todas as cartas
    cardItems.forEach((card) => (card.matched = false))

    // renderiza novamente e atualiza o placar
    renderCards()
    updateStats()
}



function initGame() {
    renderCards()

    // adiciona o evento de reiniciar o game
    document.getElementById("restart").addEventListener("click", resetGame)
}

initGame()