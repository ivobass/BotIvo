// Autor: Ivo Baptista
// quickstart: npm install qrcode-terminal
// quickstart: npm install whatsapp-web.js
// quickstart: npm install fs
// quickstart: node botivo.js

//constante para o qrcode
const qrcode = require('qrcode-terminal');
//constante para o whatsapp-web.js
const { Client } = require('whatsapp-web.js');
//constante para o fs
const fs = require('fs');

// Inicializa o cliente com o puppeteer
const client = new Client({
    puppeteer: {
        executablePath: '/usr/bin/chromium',
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
        ],
    },
});

// Variáveis para a resposta automática
let autoResponseActive = true;
let autoResponses = [
    "Olá, sou o BotIvo. Precisas de ajuda? Escreve 'ivo /menu'.",
    "Olá, eu sou o BotIvo, o assistente do Ivo. Se precisas de ajuda, escreve 'ivo /menu'.",
    "Sou eu, o BotIvo. Já disse se precisas ajuda, escreve 'ivo /menu'.",
    "Então, gostas de falar comigo? Eu sou o BotIvo, o assistente do Ivo ele não esta disponível. Se precisas de ajuda, escreve 'ivo /menu'.",
    "Infelizmente, o Ivo não se encontra disponível de momento, mas eu Botivo estou aqui! Para obteres ajuda, escreve 'ivo /menu'.",
    "Queres falar o Ivo, agora não se encontra disponível, mas podes falar comigo, sou Botivo e estou aqui para te ajudar! Para obteres ajuda, escreve 'ivo /menu'.",
    "Ivo não está disponível agora, mas eu estou e me chamo Botivo! Para ajuda, escreve 'ivo /menu'."
];

// Função para reativar a resposta automática após um período de inatividade
function enableAutoResponse() {
    autoResponseActive = true;
}

// Função para ler qrcode
client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

// Função para inicializar o cliente
client.on('ready', () => {
    console.log('Client is ready!');
});

// Função para falha na autenticação
client.on('auth_failure', message => {
    console.error('Falha na autenticação:', message);
});

// Função para cliente desconectado
client.on('disconnected', reason => {
    console.error('Cliente desconectado:', reason);
});

// Função para erro na inicialização do cliente
client.on('error', error => {
    console.error('Erro na inicialização do cliente:', error);
});

// Função para receber mensagens
client.on('message', async message => {
    const messageContent = message.body.toLowerCase();
    //console.log(messageContent);
    if (messageContent.trim() !== '') {
        let isGroup;
        // Verifica se a mensagem é de um grupo ou de um contato
        if (message.from) {
            try {
                const chat = await message.getChat();
                isGroup = chat.isGroup;
            } catch (e) {
                console.error('Failed to get chat from message', e);
                return;
            }
        } else {
            console.error('Message did not have a valid from field');
            return;
        }

        // Verifica se contém a palavra "ivo" ou o número de telefone do Ivo
        const ivoMatch = /\b(@?ivo baptista\s*|@?ivobaptista\s*|\bivo\b|@\s*lvo\s*|@?351917981200\s*|@\s*iv0\s*|@\s*iv0 baptista\s*)\b/i.test(messageContent);
        console.log(`IvoMatch: ${ivoMatch}`);

        // Se for uma mensagem de um grupo e contiver "ivo" ou o número de telefone do Ivo
        if (ivoMatch) {
            const logMessage = `Message from ${message.author || message.from}: ${message.body}\n`;

            // Grava a mensagem no arquivo chatlog.txt
            fs.appendFile('chatlog.txt', logMessage, err => {
                if (err) console.error(err);
            });

            // Se for uma mensagem de um grupo, menciona o autor da mensagem
            console.log(`Received message: ${messageContent}`);

            // Ativa ou desativa a resposta automática
            if (messageContent.includes('ivo /online')) {
                autoResponseActive = false;
                message.reply("Modo de resposta automática desativado.");
                return;
            } else if (messageContent.includes('ivo /out')) {
                autoResponseActive = true;
                message.reply("Modo de resposta automática ativado.");
                return;
            }

            // Verifica se contém alguma palavra de comando
            const commandWords = ['/menu', '/info', '/music', '/cyber', '/pet', '/adv', '/web', '/server', '/contacts'];
            const words = messageContent.split(' ');
            const command = words.find(word => commandWords.includes(word));
            console.log(`Command: ${command}`);

            // Se "Ivo" for mencionado e nenhuma palavra de comando for encontrada, resposta automática
            if (autoResponseActive) {
                const autoResponse = autoResponses[Math.floor(Math.random() * autoResponses.length)];
                message.reply(autoResponse);
                setTimeout(enableAutoResponse, 10 * 60 * 1000); // Reativa após 10 minutos de inatividade.
            }

            // Menu de ajuda
            switch (command) {
                case '/menu':
                    message.reply('Aqui estão algumas opções que pode utilizar:\n' +
                        'Ivo /menu - Menu de ajuda\n' +
                        'Ivo /info - Informações\n' +
                        'Ivo /music - Música\n' +
                        'Ivo /cyber - Cybersecurity\n' +
                        'Ivo /pet - IlhaDosPatudos\n' +
                        'Ivo /adv - Minha esposa, Advogada\n' +
                        'Ivo /web - Cria o teu Website\n' +
                        'Ivo /server - Compra teu Servidor e Dominio\n' +
                        'Ivo /contacts - Contatos e Vcard\n');
                    break;
                case '/info':
                    message.reply('Informações sobre o Ivo: https://ivo.com.pt');
                    break;
                case '/music':
                    message.reply('Música do Ivo aqui: https://ivobass.com');
                    break;
                case '/cyber':
                    message.reply('Cybersecurity: https://i2forensicmasters.com');
                    break;
                case '/pet':
                    message.reply('IlhadosPatudos: https://ilhadospatudos.pt');
                    break;
                case '/adv':
                    message.reply('Advogada: https://monicabaptista.pt');
                    break;
                case '/web':
                    message.reply('Cria teu Website: https://frontweb.pt');
                    break;
                case '/server':
                    message.reply('Compra teu Servidor e Dominio: https://www.frontcloud.pt');
                    break;
                case '/contacts':
                    message.reply('Contatos disponíveis em: https://social.ivo.com.pt, Aqui crias o teu Vcard: https://vcard.frontcp.com, este é o meu: https://vcard.frontcp.com/IvoBaptista');
                    break;
            }
        }
    }
});

// Falha na autenticação
client.on('auth_failure', (msg) => {
    console.error('Authentication failed:', msg);
});

// Cliente desconectado
client.on('disconnected', (reason) => {
    console.error('Client disconnected:', reason);
});

// Inicializa o cliente
client.initialize().catch(error => {
    console.error('Error during client initialization:', error);
});