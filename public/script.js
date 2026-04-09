const container = document.getElementById('chat-container')
const input = document.getElementById('userInput')
const btn = document.getElementById('sendBtn')

//enviar com a tecla enter
input.addEventListener("keypress", (e) => {
    if(e.key === "Enter") sendMessage();
}); 

async function sendMessage() {
    const message = input.value.trim();
    if (!message) return;

    //Adicionando pergunta do usuário
    input.value = "";
    appendMessage("user", message)

    //Interface
    btn.disabled = true;
    btn.classList.add("opacity-50");
    btn.innerText = "...";

    try {
        //Comunicação com PHP
        const response = await fetch("../src/chat.php", {
            method: 'POST',
            headers: {"Contente-Type": "application/json"},
            body: JSON.stringify({message: message})    
    });
    
    const data = await responde.json();

    if (data.reply){
        appendMessage("mentor", data.reply);    
    } else {
        appendMessage("mentor", 'Erro: ' + (data.error || "Não foi possível obter a resposta"));
    }

    }catch{
 
    }        
}
