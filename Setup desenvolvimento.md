# Setup desenvolvimento

 - Pra quem vai fazer o setup em casa, segue um passo a passo simplificado de instalar o react e rodar o codigo pela primeira vez;

- Passo 1: Logar no gitlab https://gitlab.com/poptechsquad11/frontend-sergipanidade

- Passo 2: Instalar o gitBash: windows https://git-scm.com/install/windows
 	- Mac: https://git-scm.com/install/mac
 	- Linux: https://git-scm.com/install/linux

- Passo 3: Instalar o node/react: Existem varios jeitos de fazer isso, pra mim o mais simples e rapido é usando o NVM, basta seguir os passos descritos aqui https://github.com/nvm-sh/nvm#installing-and-updating  *Fazer esses passos pelo gitBash pra ficar mais facil*
	- 3.1: Apos instalar o nvm basta rodar o comando ```nvm install 21```

- Passo 4: Clonar o projeto para a sua maquina: 
	- criar uma pasta para armazenar os codigos
	- Abrir o git bash nessa pasta: Shift + botao direito do mouse, "Abrir gitBash aqui"
	- usar o comando ```git clone https://gitlab.com/poptechsquad11/frontend-sergipanidade.git```
- Passo 5: Apos instalar o node seguir esses comandos na pasta do projeto:
	- ``` cd Desktop/Pasta-do-codigo/frontend-sergipanidade``` *para que o gitbash esteja apontando para a pasta onde ta o codigo*
	- ``` git checkout master ``` *Para mudar o codigo da sua maquina para a versao que tem codigo a modificar*
	- ``` npm install OR npm i ``` *Para instalar as dependencias e pacotes do codigo*
	- ``` npm start ``` *Apos instalar as dependencias pode iniciar o projeto*
	