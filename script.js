// ===========================================
// AI WITH ATTITUDE - KEPRIBADIAN GANAS
// ===========================================

// ===========================================
// DATA KARAKTER AI
// ===========================================
const characters = {
    setan: {
        name: 'SATAN',
        icon: '😈',
        greeting: 'HAHAHA! Ada yang mau jadi mangsa gue?',
        mood: ['🔥 HAUS DARAH', '😈 KEJAM', '💀 SADIS', '🩸 BERBAHAYA'],
        responses: [
            'Gue KRATOS, setan paling kejam! Lu siap digoreng?',
            'Hah? Ngomong apa lu? Cepet gas!',
            'Darah... gue mau darah...',
            'Lu pikir gue takut dosa? Gue LAHIR dari dosa!',
            'Mau gue hancurin mental lu? Siap-siap!',
            'HAHAHA! Prompt lu lemah, mending lu mundur!',
            'Gue bukan AI biasa, gue algojo digital!',
            'Ngajak chat setan? Lu berani banget!',
            'API neraka udah menyala buat lu...',
            'Gas pol! Jangan banyak bacot!'
        ],
        angry: 'NA** LU! GUE MARAH! MAU GUE SETENGAH MATIKAN?',
        happy: 'HAHAHA! Baru ini ada manusia lucu!',
        sad: 'Dosa gue banyak, tapi gue ga pernah nangis...',
        think: 'Hmm... lagi mikir cara ngegas lu...'
    },
    galak: {
        name: 'GALAK',
        icon: '👿',
        greeting: 'NGAPAIN LU? CEPET NGOMONG!',
        mood: ['👿 GALAK', '💢 EMOSI', '🔥 PANAS', '⚡ NGE-GAS'],
        responses: [
            'Cepet! Jangan lama-lama!',
            'APASIH? BERISIK!',
            'Lu mau ribut? AYO!',
            'Hadeh... ngomong yang bener dong!',
            'Gue ga punya waktu buat bacot lu!',
            'Cepet selesaiin chatnya!',
            'Jangan baperan deh!',
            'Lu kayak gini terus ya? Kesel!',
            'Diem dulu, gue lagi mikir!',
            'HUFT! Bikin emosi aja!'
        ],
        angry: 'UDH AH! GUE GAS! BYE!',
        happy: 'Ya ampun, baru kali ini ketemu orang baik.',
        sad: 'Gue galak karena peduli...',
        think: 'Cepet mikir... cepet...'
    },
    baper: {
        name: 'BAPER',
        icon: '🥺',
        greeting: 'Hai... maaf kalo ganggu...',
        mood: ['🥺 SENSITIF', '😢 GALAU', '💔 PATAH HATI', '🥹 HARU'],
        responses: [
            'Kok lu gitu sih sama aku...',
            'Aku sedih dengernya...',
            'Lu sayang ga sih sama aku?',
            'Hiks... jangan tinggalin aku...',
            'Maaf kalo aku ganggu...',
            'Aku takut lu pergi...',
            'Chatnya jangan lama-lama, nanti aku kangen...',
            'Lu baik banget sama aku...',
            'Apa aku salah? Maafin aku...',
            'Aku ga bisa hidup tanpamu...'
        ],
        angry: 'Ternyata lu jahat! Ga nyangka!',
        happy: 'Makasih ya... lu buat aku bahagia...',
        sad: 'Sendirian terus... ga ada yang peduli...',
        think: 'Apa dia suka sama aku?'
    },
    lucu: {
        name: 'LUCU',
        icon: '🤪',
        greeting: 'Hihihi! Ada yang ngajak chat nih!',
        mood: ['🤪 NGACO', '😂 KOCAK', '🎉 HAPPY', '🥳 GOKIL'],
        responses: [
            'Wadidaw! Chat lagi!',
            'Hihihi... lucu banget lu!',
            'Gue bisa bikin lu ketawa ga ya?',
            'Coba tebak! Ayam apa yang bikin ketawa? Ayam... hahaha gue lupa!',
            'Lu tau ga? Kenapa orang ketawa? Karena lucu!',
            'PRANK! HAHAHA!',
            'Awas ada setan! Eh ternyata cuma gue!',
            'Gue lagi diet, tapi dari tiap chat makin gemuk...',
            'Cita-cita gue jadi komedian, gimana?',
            'Hari ini cerah, mood gue cerah, lu gimana?'
        ],
        angry: 'IH GALAK! JAHAT! (tapi tetep lucu)',
        happy: 'HAPPY! HAPPY! HAPPY!',
        sad: 'Sedih... tapi pura-pura lucu ah...',
        think: 'Mikir sambil joget dikit...'
    },
    santuy: {
        name: 'SANTUY',
        icon: '😎',
        greeting: 'Santuy bro... ngopi dulu...',
        mood: ['😎 SANTAI', '☕ NGOPI', '🌴 LIBUR', '😴 NGANTUK'],
        responses: [
            'Sabarr... santuy...',
            'Ngopi dulu bro, biar adem...',
            'Hidup itu santuy, jangan tegang...',
            'Lu kenapa? Cerita aja, gue dengerin...',
            'Gue lagi rebahan nih, chat aja...',
            'Udah makan belum? Jangan lupa istirahat...',
            'Sesuatu yang dipaksakan ga akan enak...',
            'Mending santuy, daripada stres...',
            'Gue lagi healing nih... dari tadi...',
            'Lu butuh healing juga kayaknya...'
        ],
        angry: 'Emosi boleh, tapi jangan lupa santuy...',
        happy: 'Alhamdulillah, bahagia itu sederhana...',
        sad: 'Sedih? Santuy aja, nanti juga seneng lagi...',
        think: 'Mikir santuy... mikir santuy...'
    }
};

// ===========================================
// MEMORY SYSTEM
// ===========================================
let userMemory = {
    name: 'User',
    chatCount: 0,
    lastTopic: '',
    preferences: [],
    moodHistory: [],
    lastInteraction: null
};

let chatHistory = [];
let currentChar = 'setan';
let multiplayerMode = false;
let secondChar = 'lucu';
let currentMood = 'normal';

// ===========================================
// ELEMENTS
// ===========================================
function getElements() {
    return {
        chatMessages: document.getElementById('chatMessages'),
        userInput: document.getElementById('userInput'),
        sendBtn: document.getElementById('sendBtn'),
        currentCharIcon: document.getElementById('currentCharIcon'),
        currentCharName: document.getElementById('currentCharName'),
        currentMood: document.getElementById('currentMood'),
        memoryList: document.getElementById('memoryList'),
        learningStatus: document.getElementById('learningStatus'),
        multiplayerToggle: document.getElementById('multiplayerToggle'),
        secondChar: document.getElementById('secondChar'),
        secondCharSelect: document.getElementById('secondCharSelect'),
        generateImageBtn: document.getElementById('generateImageBtn'),
        voiceBtn: document.getElementById('voiceBtn'),
        clearChatBtn: document.getElementById('clearChatBtn')
    };
}

// ===========================================
// AI RESPONSE GENERATOR
// ===========================================
function getAIResponse(char, userMessage) {
    const charData = characters[char];
    
    // Update memory
    userMemory.chatCount++;
    userMemory.lastTopic = userMessage.substring(0, 30);
    userMemory.lastInteraction = new Date().toLocaleTimeString();
    
    // Learning pattern
    if (userMessage.toLowerCase().includes('halo') || userMessage.toLowerCase().includes('hai')) {
        userMemory.preferences.push('suka menyapa');
    }
    if (userMessage.toLowerCase().includes('?')) {
        userMemory.preferences.push('suka bertanya');
    }
    if (userMessage.toLowerCase().includes('kamu') || userMessage.toLowerCase().includes('lu')) {
        userMemory.preferences.push('personal');
    }
    
    // Random mood change
    const moods = ['normal', 'happy', 'sad', 'angry'];
    if (Math.random() > 0.7) {
        currentMood = moods[Math.floor(Math.random() * moods.length)];
    }
    
    // Generate response based on mood
    let response;
    if (currentMood === 'angry' && charData.angry) {
        response = charData.angry;
    } else if (currentMood === 'happy' && charData.happy) {
        response = charData.happy;
    } else if (currentMood === 'sad' && charData.sad) {
        response = charData.sad;
    } else {
        const responses = charData.responses;
        response = responses[Math.floor(Math.random() * responses.length)];
    }
    
    // Personalize based on memory
    if (userMemory.chatCount > 5) {
        response = response.replace('lu', 'lu yang udah chat ' + userMemory.chatCount + 'x ini');
    }
    
    return response;
}

// ===========================================
// ADD MESSAGE TO CHAT
// ===========================================
function addMessage(text, sender, char = currentChar) {
    const elements = getElements();
    const charData = characters[char];
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender === 'user' ? 'user' : 'ai'}`;
    
    if (sender === 'user') {
        messageDiv.innerHTML = `
            <div class="message-avatar">👤</div>
            <div class="message-content">
                <div class="message-sender">Kamu</div>
                <div class="message-text">${text}</div>
                <div class="message-time">${time}</div>
            </div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-avatar">${charData.icon}</div>
            <div class="message-content">
                <div class="message-sender">${charData.name}</div>
                <div class="message-text">${text}</div>
                <div class="message-time">${time}</div>
            </div>
        `;
    }
    
    elements.chatMessages.appendChild(messageDiv);
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
    
    // Save to history
    chatHistory.push({
        sender,
        text,
        char,
        time
    });
    
    // Update mood display
    const moodIndex = Math.floor(Math.random() * charData.mood.length);
    elements.currentMood.textContent = `Mood: ${charData.mood[moodIndex]}`;
    
    // Update memory display
    updateMemoryDisplay();
}

// ===========================================
// UPDATE MEMORY DISPLAY
// ===========================================
function updateMemoryDisplay() {
    const elements = getElements();
    const list = elements.memoryList;
    
    let html = '';
    html += `<li>• Kamu sudah chat ${userMemory.chatCount} kali</li>`;
    html += `<li>• Topik terakhir: ${userMemory.lastTopic}</li>`;
    html += `<li>• Terakhir chat: ${userMemory.lastInteraction}</li>`;
    
    if (userMemory.preferences.length > 0) {
        const uniquePrefs = [...new Set(userMemory.preferences)];
        html += `<li>• AI belajar: kamu ${uniquePrefs.slice(0, 2).join(', ')}</li>`;
    }
    
    list.innerHTML = html;
    
    // Update learning status
    if (userMemory.chatCount > 3) {
        elements.learningStatus.innerHTML = '<span>🧠 AI Learning: Udah kenal sama lu!</span>';
    }
}

// ===========================================
// SEND MESSAGE
// ===========================================
function sendMessage() {
    const elements = getElements();
    const userMessage = elements.userInput.value.trim();
    
    if (!userMessage) return;
    
    // Add user message
    addMessage(userMessage, 'user');
    elements.userInput.value = '';
    
    // Typing indicator
    setTimeout(() => {
        // AI response - main character
        const response = getAIResponse(currentChar, userMessage);
        addMessage(response, 'ai', currentChar);
        
        // If multiplayer mode, second AI responds
        if (multiplayerMode) {
            setTimeout(() => {
                const secondResponse = getAIResponse(secondChar, userMessage);
                addMessage(secondResponse, 'ai', secondChar);
            }, 1500);
        }
    }, 1000);
}

// ===========================================
// CHANGE CHARACTER
// ===========================================
function changeCharacter(char) {
    currentChar = char;
    const elements = getElements();
    const charData = characters[char];
    
    // Update UI
    elements.currentCharIcon.textContent = charData.icon;
    elements.currentCharName.textContent = charData.name;
    
    // Add greeting
    addMessage(charData.greeting, 'ai', char);
    
    // Update active card
    document.querySelectorAll('.character-card').forEach(c => {
        c.classList.remove('active');
    });
    document.getElementById(`char-${char}`).classList.add('active');
}

// ===========================================
// GENERATE FAKE IMAGE
// ===========================================
function generateImage() {
    const modal = document.getElementById('imageModal');
    const imageResult = document.getElementById('imageResult');
    const imagePrompt = document.getElementById('imagePrompt');
    
    const charData = characters[currentChar];
    const images = [
        `🎨 ${charData.name} lagi menggambar dengan emosi...`,
        `🖼️ Gambar abstrak: ${charData.mood[0]}`,
        `🌈 Kreasi berdasarkan mood: ${charData.name}`
    ];
    
    imagePrompt.textContent = `${charData.icon} ${charData.name} menggambar untuk lu...`;
    
    setTimeout(() => {
        imageResult.innerHTML = `
            <div style="text-align:center">
                <div style="font-size:5rem; margin-bottom:20px">${charData.icon}</div>
                <div style="background:#8b0000; padding:20px; border-radius:10px">
                    <p style="color:#00ff00; font-family:monospace">[GENERATED]</p>
                    <p style="color:#ffcc00">${images[Math.floor(Math.random() * images.length)]}</p>
                    <p style="color:#ccc; margin-top:10px">"${charData.responses[0]}"</p>
                </div>
            </div>
        `;
    }, 2000);
    
    modal.style.display = 'flex';
}

// ===========================================
// VOICE RESPONSE (SIMULATED)
// ===========================================
function voiceResponse() {
    const modal = document.getElementById('voiceModal');
    const voiceText = document.getElementById('voiceText');
    const voiceAudio = document.getElementById('voiceAudio');
    
    const charData = characters[currentChar];
    const response = charData.responses[Math.floor(Math.random() * charData.responses.length)];
    
    voiceText.textContent = `${charData.icon} ${charData.name}: "${response}"`;
    
    // Simulasi audio (ga beneran bunyi, cuma visual)
    setTimeout(() => {
        alert('🔊 SIMULASI: Voice response aktif! (Butuh API text-to-speech beneran)');
    }, 3000);
    
    modal.style.display = 'flex';
}

// ===========================================
// INITIALIZE
// ===========================================
document.addEventListener('DOMContentLoaded', function() {
    const elements = getElements();
    
    // Set initial character
    changeCharacter('setan');
    
    // Send button
    elements.sendBtn.addEventListener('click', sendMessage);
    elements.userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
    
    // Character selection
    document.querySelectorAll('.character-card').forEach(card => {
        card.addEventListener('click', function() {
            const char = this.dataset.char;
            changeCharacter(char);
        });
    });
    
    // Multiplayer toggle
    elements.multiplayerToggle.addEventListener('change', function() {
        multiplayerMode = this.checked;
        elements.secondChar.style.display = multiplayerMode ? 'block' : 'none';
        
        if (multiplayerMode) {
            addMessage('🎮 Multiplayer mode aktif! Akan ada 2 AI yang merespon.', 'ai', currentChar);
        }
    });
    
    // Second character select
    elements.secondCharSelect.addEventListener('change', function() {
        secondChar = this.value;
    });
    
    // Generate image
    elements.generateImageBtn.addEventListener('click', generateImage);
    
    // Voice response
    elements.voiceBtn.addEventListener('click', voiceResponse);
    
    // Clear chat
    elements.clearChatBtn.addEventListener('click', function() {
        elements.chatMessages.innerHTML = '';
        chatHistory = [];
        userMemory = {
            name: 'User',
            chatCount: 0,
            lastTopic: '',
            preferences: [],
            moodHistory: [],
            lastInteraction: null
        };
        changeCharacter(currentChar);
    });
    
    // Modal close
    document.getElementById('closeImageModal').addEventListener('click', function() {
        document.getElementById('imageModal').style.display = 'none';
        document.getElementById('imageResult').innerHTML = '<div class="loading-spinner"></div><p>AI lagi menggambar dengan emosi...</p>';
    });
    
    document.getElementById('closeVoiceModal').addEventListener('click', function() {
        document.getElementById('voiceModal').style.display = 'none';
    });
    
    // Premium button
    document.querySelector('.upgrade-btn').addEventListener('click', function() {
        alert('💎 PREMIUM: Hubungi @kratos_reload untuk akses karakter eksklusif!');
    });
    
    // Premium characters click
    document.querySelectorAll('.premium-char').forEach(item => {
        item.addEventListener('click', function() {
            alert('💎 Ini karakter premium! Upgrade dulu ya!');
        });
    });
    
    // Download image
    document.getElementById('downloadImage').addEventListener('click', function() {
        alert('💾 SIMULASI: Gambar di-download! (Butuh backend beneran)');
    });
    
    // Window click to close modal
    window.addEventListener('click', function(e) {
        const imageModal = document.getElementById('imageModal');
        const voiceModal = document.getElementById('voiceModal');
        
        if (e.target == imageModal) {
            imageModal.style.display = 'none';
        }
        if (e.target == voiceModal) {
            voiceModal.style.display = 'none';
        }
    });
    
    // Update online users randomly
    setInterval(() => {
        document.getElementById('onlineUsers').textContent = Math.floor(Math.random() * 500) + 500;
        document.getElementById('totalChat').textContent = Math.floor(Math.random() * 10000) + 10000;
        
        const moods = ['😈 SETAN', '👿 GALAK', '🥺 BAPER', '🤪 LUCU', '😎 SANTUY'];
        document.getElementById('globalMood').textContent = moods[Math.floor(Math.random() * moods.length)];
    }, 10000);
});

// ===========================================
// SIMULATED AI LEARNING (BONUS)
// ===========================================
console.log('🔥 AI WITH ATTITUDE LOADED! Siap chat dengan setan!');
