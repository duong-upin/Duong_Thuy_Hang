const consoleDiv = document.getElementById('console');
const overlay = document.getElementById('overlay');

// === 1. THIẾT LẬP DÀN NHẠC ===

const bgStart = new Audio('https://assets.mixkit.co/active_storage/sfx/118/118-preview.mp3'); 
bgStart.loop = true; 
bgStart.volume = 0.4;

const bgDump = new Audio('https://assets.mixkit.co/active_storage/sfx/2515/2515-preview.mp3');
bgDump.loop = true; 
bgDump.volume = 0.8; 

const bgParty = new Audio('https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3');
bgParty.volume = 1.0; // Max volume cho nhạc chúc mừng

const typeSound = new Audio('https://assets.mixkit.co/active_storage/sfx/2414/2414-preview.mp3');
typeSound.volume = 0.5;

// === 2. HÀM QUẢN LÝ ÂM THANH (CẬP NHẬT MỚI) ===

// Hàm này giúp TẮT HẲN mọi âm thanh đang chạy
function stopAllAudio() {
    bgStart.pause();
    bgStart.currentTime = 0; // Tua lại về 0 để chắc chắn nó im hẳn
    
    bgDump.pause();
    bgDump.currentTime = 0;
    
    // Lưu ý: Không tắt bgParty ở đây vì nó chuẩn bị được bật
}

function switchAudio(trackName) {
    stopAllAudio(); // Gọi hàm tắt hết nhạc cũ trước

    if (trackName === 'START') bgStart.play().catch(() => {});
    if (trackName === 'DUMP') bgDump.play().catch(() => {});
    if (trackName === 'PARTY') bgParty.play().catch(() => {});
}

// === 3. CÁC HÀM TIỆN ÍCH ===

function autoScroll() {
    window.scrollTo(0, document.body.scrollHeight);
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function randomHex(length) {
    let result = '';
    const characters = 'ABCDEF0123456789';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}

async function typeLine(text, speed = 10, isError = false) {
    const p = document.createElement('p');
    if (isError) p.classList.add('error-text');
    consoleDiv.appendChild(p);
    
    for (let i = 0; i < text.length; i++) {
        p.textContent += text.charAt(i);
        autoScroll();
        
        // Chỉ gõ tiếng lạch cạch khi nhạc nền không phải là tiếng ồn Data Dump
        // Và đảm bảo nhạc Party chưa bật
        if (i % 3 === 0 && bgDump.paused && bgParty.paused) { 
            const soundClone = typeSound.cloneNode(); 
            soundClone.play().catch(() => {});
        }
        
        await sleep(speed + Math.random() * 10); 
    }
}

async function printBlock(text, className = '') {
    const p = document.createElement('p');
    if (className) p.classList.add(className);
    p.textContent = text;
    consoleDiv.appendChild(p);
    autoScroll();
}

async function triggerGlitch(duration = 200) {
    document.body.classList.add('glitch-active');
    await sleep(duration);
    document.body.classList.remove('glitch-active');
}

async function fakeDataDump(rows = 20) { 
    for (let i = 0; i < rows; i++) {
        let address = `0x${randomHex(4).toUpperCase()}`;
        let hexData = "";
        for(let j = 0; j < 80; j++) { // Dòng siêu dài tràn màn hình
             hexData += randomHex(2) + " "; 
        }
        await printBlock(`${address}: ${hexData}`, 'data-dump');
        await sleep(2); 
    }
}

// === 4. KỊCH BẢN CHÍNH ===

const asciiCake = `
>>> DECRYPTED GIFT FILE:

      (   )   (   )   (   )
       ) (     ) (     ) (
    ._(___)_._(___)_._(___)_.
    |                       |
    |    HAPPY  BIRTHDAY    |
    |                       |
  __|    Dương Thúy Hằng    |__
 |  |                       |  |
 |  |    Tuổi Mới Vui Vẻ!   |  |
 |__|_______________________|__|
`;

async function runScript() {
    // --- GIAI ĐOẠN 1: KHỞI ĐỘNG ---
    await sleep(600);
    await typeLine("> Booting system...", 20);
    await typeLine("> Connect: SERVER_BIRTHDAY...", 10);
    
    await sleep(500);
    triggerGlitch(200);
    await typeLine("> WARNING: FIREWALL DETECTED!", 10, true);
    await typeLine("> Bypass initiated...", 10);

    // --- GIAI ĐOẠN 2: XẢ DỮ LIỆU ---
    switchAudio('DUMP'); 
    
    await fakeDataDump(150); 
    
    stopAllAudio(); // Tắt tiếng ồn ngay lập tức sau khi xả xong
    await sleep(600); // Khoảng lặng yên tĩnh
    
    // --- GIAI ĐOẠN 3: XÂM NHẬP THÀNH CÔNG ---
    switchAudio('START'); // Nhạc hồi hộp quay lại
    
    await typeLine("> ACCESS GRANTED. ROOT PRIVILEGES UNLOCKED.", 5);
    triggerGlitch(200);
    
    await typeLine("> Target: Dương Thúy Hằng detected.", 20);
    await typeLine("> Injecting wishes...", 10);
    
    await printBlock("Wait a minute....");
    await sleep(3000);
    
    // --- GIAI ĐOẠN 4: KẾT THÚC (QUAN TRỌNG NHẤT) ---
    
    // 1. Cắt đứt hoàn toàn mọi âm thanh u tối trước đó
    stopAllAudio(); 
    
    // 2. Tạo hiệu ứng giật màn hình
    triggerGlitch(1000);
    
    // 3. Bật nhạc vui
    bgParty.play().catch(() => {});
    
    const wishText = document.createElement('p');
    wishText.style.color = '#fff';
    wishText.style.fontSize = '24px';
    wishText.style.fontWeight = 'bold';
    wishText.innerHTML = "🎉 CHÚC MỪNG SINH NHẬT! 🎉<br>Chúc mừng DTH đã bước sang U30 🎉<br>Sang tuổi mới bớt đánh t lại nhé 😁<br>Tuổi mới tiền đầy túi, lộc lá đầy nhà và sớm lấy được anh công an nhé 🐧!";
    consoleDiv.appendChild(wishText);
    
    const pre = document.createElement('pre');
    pre.className = 'cake-art';
    consoleDiv.appendChild(pre);
    pre.textContent = asciiCake;
    
    autoScroll();
}

// === 5. KÍCH HOẠT ===

overlay.addEventListener('click', async () => {
    overlay.style.display = 'none';
    
    switchAudio('START');

    try {
        if (document.documentElement.requestFullscreen) {
            await document.documentElement.requestFullscreen();
        } else if (document.documentElement.webkitRequestFullscreen) {
            await document.documentElement.webkitRequestFullscreen();
        }
    } catch (err) {
        console.log("Lỗi Fullscreen:", err);
    }

    runScript();
});