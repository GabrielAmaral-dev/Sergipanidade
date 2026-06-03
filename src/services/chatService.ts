export async function enviarMensagemParaIA(mensagemUsuario: string): Promise<string> {
  try {
    // ajusta a porta aqui 
    const URL_DO_BACKEND = 'http://localhost:5001/api/chat'; 

    const response = await fetch(URL_DO_BACKEND, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      
      body: JSON.stringify({ message: mensagemUsuario }), 
    });

    if (!response.ok) {
      throw new Error("Erro ao se comunicar com o servidor backend");
    }

    const data = await response.json();
    
    
    return data.reply; 
    
  } catch (error) {
    console.error("Erro no chatService:", error);
    throw error; 
  }
}