import { chromium } from 'playwright';
import fetch from 'node-fetch';

/**
 * SNAPBOT PRO - BRIDGE SCRIPT
 * 
 * Ce script permet de connecter votre dashboard au vrai Snapchat Web.
 * 
 * INSTALLATION :
 * 1. npm install playwright node-fetch
 * 2. node snap-bridge.mjs
 */

const API_URL = 'VOTRE_URL_ICI/api/chat'; // Remplacez par l'URL de votre app
const GROUP_NAME = 'Nom du Groupe'; // Le nom exact du groupe Snapchat

async function startBridge() {
  console.log('🚀 Démarrage du pont SnapBot...');
  
  const browser = await chromium.launch({ headless: false }); // headless: false pour pouvoir se connecter
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://web.snapchat.com');

  console.log('ℹ️ Veuillez vous connecter à Snapchat et ouvrir le groupe ciblé.');
  console.log('⌛ En attente de détection du groupe...');

  // Boucle de surveillance
  let lastMessageText = '';

  setInterval(async () => {
    try {
      // Vérifier si nous sommes dans la bonne conversation
      const currentChat = await page.evaluate(() => {
        const header = document.querySelector('[data-testid="chat-header-title"]');
        return header ? header.innerText : null;
      });

      if (currentChat && currentChat.includes(GROUP_NAME)) {
        // Récupérer le dernier message
        const lastMsg = await page.evaluate(() => {
          const messages = document.querySelectorAll('[data-testid="chat-message-container"]');
          if (messages.length === 0) return null;
          const last = messages[messages.length - 1];
          const textEl = last.querySelector('[data-testid="chat-message-text"]');
          const senderEl = last.querySelector('[data-testid="chat-message-sender-name"]'); // Tentative de trouver le nom
          
          return {
            text: textEl ? textEl.innerText : '',
            sender: senderEl ? senderEl.innerText : 'Utilisateur Snapchat',
            id: last.getAttribute('data-message-id')
          };
        });

        if (lastMsg && lastMsg.text !== lastMessageText) {
          console.log(`📩 Message de ${lastMsg.sender} : "${lastMsg.text}"`);
          lastMessageText = lastMsg.text;

          // Envoyer à l'API
          const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              message: lastMsg.text,
              sender: lastMsg.sender
            })
          });

        if (lastMsg && lastMsg.text !== lastMessageText) {
          console.log(`📩 Nouveau message : "${lastMsg.text}"`);
          lastMessageText = lastMsg.text;

          // Envoyer à l'API
          const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              message: lastMsg.text,
              sender: 'SnapchatUser'
            })
          });

          const data = await response.json();

          if (data.response) {
            console.log(`🤖 Réponse du bot : "${data.response}"`);
            
            // Taper la réponse
            await page.fill('[role="textbox"]', data.response);
            await page.keyboard.press('Enter');
          }
        }
      }
    } catch (err) {
      console.error('❌ Erreur bridge:', err.message);
    }
  }, 3000); // Vérifier toutes les 3 secondes
}

startBridge();
