// ===== DANH SÁCH LỜI CHÚC NGẪU NHIÊN (GIỮ NGUYÊN CỦA BẠN) =====
const WISHES = [
"Nhân ngày 8/3 chúc bạn luôn xinh tươi như nắng sớm, nụ cười luôn rạng rỡ trên môi, cuộc sống luôn tràn ngập niềm vui, ước mơ nào cũng sớm thành hiện thực và mỗi ngày trôi qua đều là một ngày thật đẹp. 🌸",

"Chúc bạn trong ngày 8/3 thật nhiều niềm vui, thật nhiều tiếng cười, luôn mạnh mẽ bước qua mọi khó khăn, và trên con đường phía trước luôn có thật nhiều may mắn chờ đón. 💐",

"Chúc bạn như cánh hoa giữa mùa xuân, luôn tươi tắn và rạng rỡ, dù gió mưa vẫn vững vàng, để mỗi ngày trôi qua đều mang theo hy vọng và những điều tốt đẹp. 🌷",

"Ngày 8/3 gửi đến bạn lời chúc chân thành nhất, mong rằng bạn luôn vui vẻ, học tập và làm việc thật tốt, luôn giữ được trái tim ấm áp và nụ cười khiến mọi người xung quanh cũng cảm thấy hạnh phúc. 💕",

"Chúc bạn mỗi buổi sáng thức dậy đều thấy cuộc đời thật đẹp, mỗi bước chân đi đều gặp may mắn, và mỗi giấc mơ đều có thể bay xa đến nơi bạn mong muốn. 🌺",

"Chúc bạn giống như ánh mặt trời buổi sớm, mang theo sự ấm áp và năng lượng tích cực, để bất cứ nơi đâu bạn đến cũng đều trở nên tươi sáng và đầy sức sống. ☀️",

"Nhân ngày đặc biệt 8/3, chúc bạn luôn xinh đẹp theo cách riêng của mình, luôn tự tin bước đi trên con đường đã chọn, và luôn có thật nhiều người yêu quý ở bên cạnh. 🌹",

"Chúc bạn một ngày 8/3 thật ý nghĩa, như một bản nhạc nhẹ nhàng vang lên giữa cuộc sống bận rộn, để tâm hồn luôn bình yên và trái tim luôn tràn đầy yêu thương. 🎶",

"Chúc bạn như bầu trời trong xanh sau cơn mưa, luôn tươi mới, luôn hy vọng, và luôn mang theo những điều tốt đẹp đến với mọi người xung quanh. 🌈",

"Ngày 8/3 chúc bạn thật nhiều niềm vui, thật nhiều hạnh phúc, để mỗi ngày trong cuộc đời đều giống như một bông hoa nở rộ, đẹp đẽ và đầy ý nghĩa. 🌼"
];

// ===== THÊM MỚI: DANH SÁCH CÂU TRÊU GHẸO NHÍ NHẢNH =====
const TEASER_MESSAGES = [
    "😜 Nè, nhập tên xong rồi... có dám đọc lời chúc không?",
    "🤪 8/3 rồi! Định gửi lời chúc cho ai mà cười tươi thế?",
    "😏 Ê, đang nhớ tên ai mà gõ chậm thế? Khai mau!",
    "🥰 Tên người thương đúng không? Đẹp quá trời!",
    "😎 Gõ tên nhanh lên, lời chúc đang sốt ruột chờ kìa!",
    "🤭 3 giây nữa không nhập tên là tôi đoán bạn đang nhớ ai đó đấy!",
    "😘 Nhanh tay lên, lời chúc sắp bay màu rồi!",
    "🧐 Tui cá là bạn đang mỉm cười khi gõ tên này!",
    "😆 Gõ xong rồi? Ấn nút hồng đi, đừng ngại!",
    "💕 Tên đẹp quá! Chắc chủ nhân cũng xinh lắm đây!",
    "🤣 Khoan đã! Bạn có chắc muốn gửi lời chúc này không?",
    "😳 Ôi, sắp có người được nhận lời chúc siêu ngọt rồi!",
    "🎯 Ấn nút đi rồi tôi bật mí điều bất ngờ!",
    "⭐ Bạn đã sẵn sàng để đối phương... cười tươi chưa?",
    "🌙 Nhập tên xong là thả thính ngay lập tức!"
];

// ===== BIẾN GLOBAL (GIỮ NGUYÊN) =====
let audio = null;
let isMusicPlaying = false;
let currentWishIndex = -1;

// ===== INIT (CẬP NHẬT: thêm initTeaser) =====
document.addEventListener('DOMContentLoaded', function() {
    // Khởi tạo particles
    initParticles();
    
    // THAY ĐỔI: initWishPreview() giữ nguyên, THÊM initTeaser()
    initWishPreview();  // Giữ nguyên phần preview lời chúc
    initTeaser();       // THÊM phần trêu ghẹo mới
    
    // Khởi tạo nhạc
    initMusic();
    
    // Bắt sự kiện
    initEvents();
    
    // Hiệu ứng loading
    showLoading();
    
    // Tạo tim bay
    startFloatingHearts();
});

// ===== PARTICLES (GIỮ NGUYÊN) =====
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: { value: 60 },
                color: { value: ['#ff8da1', '#c8a2c8', '#ffffff'] },
                shape: { type: 'circle' },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: { enable: true, speed: 1 }
                },
                size: {
                    value: 3,
                    random: true
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#ffffff',
                    opacity: 0.2
                },
                move: {
                    enable: true,
                    speed: 1.5,
                    direction: 'none',
                    random: true,
                    out_mode: 'out'
                }
            },
            interactivity: {
                events: {
                    onhover: { enable: true, mode: 'repulse' }
                }
            }
        });
    }
}

// ===== PREVIEW LỜI CHÚC (GIỮ NGUYÊN CỦA BẠN) =====
function initWishPreview() {
    const previewContainer = document.getElementById('previewMessages');
    if (!previewContainer) return;
    
    previewContainer.innerHTML = '';
    
    // Lấy 3 lời chúc ngẫu nhiên để preview
    const randomIndices = [];
    while (randomIndices.length < 3) {
        const random = Math.floor(Math.random() * WISHES.length);
        if (!randomIndices.includes(random)) {
            randomIndices.push(random);
        }
    }
    
    randomIndices.forEach(index => {
        const previewItem = document.createElement('div');
        previewItem.className = 'preview-item';
        previewItem.textContent = WISHES[index].substring(0, 40) + '...';
        previewContainer.appendChild(previewItem);
        
        // Animation delay
        previewItem.style.animationDelay = Math.random() * 0.5 + 's';
    });
}

// ===== THÊM MỚI: HÀM HIỂN THỊ CÂU TRÊU GHẸO =====
function initTeaser() {
    const teaserText = document.getElementById('teaserText');
    if (!teaserText) return;
    
    // Chọn câu trêu ghẹo ngẫu nhiên
    const randomIndex = Math.floor(Math.random() * TEASER_MESSAGES.length);
    teaserText.innerHTML = TEASER_MESSAGES[randomIndex];
    
    // Thay đổi câu mỗi 4 giây
    setInterval(() => {
        const newIndex = Math.floor(Math.random() * TEASER_MESSAGES.length);
        teaserText.style.opacity = '0';
        teaserText.style.transform = 'scale(0.9)';
        teaserText.style.transition = 'all 0.3s ease';
        
        setTimeout(() => {
            teaserText.innerHTML = TEASER_MESSAGES[newIndex];
            teaserText.style.opacity = '1';
            teaserText.style.transform = 'scale(1)';
        }, 300);
    }, 4000);
}

// ===== MUSIC (GIỮ NGUYÊN) =====
function initMusic() {
    const musicControl = document.getElementById('musicControl');
    
    try {
        audio = new Audio('music.mp3');
        audio.loop = true;
        audio.volume = 0.4;
    } catch (error) {
        console.log('Không tìm thấy file nhạc');
        musicControl.style.display = 'none';
    }
    
    musicControl.addEventListener('click', toggleMusic);
}

function toggleMusic() {
    if (!audio) return;
    
    if (isMusicPlaying) {
        audio.pause();
        document.getElementById('musicControl').classList.remove('playing');
    } else {
        audio.play().catch(e => console.log('Autoplay bị chặn'));
        document.getElementById('musicControl').classList.add('playing');
    }
    
    isMusicPlaying = !isMusicPlaying;
}

// ===== FLOATING HEARTS (GIỮ NGUYÊN) =====
function startFloatingHearts() {
    setInterval(() => {
        const heart = document.createElement('i');
        heart.className = 'fas fa-heart heart-particle';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = Math.random() * 3 + 3 + 's';
        heart.style.fontSize = Math.random() * 20 + 15 + 'px';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
        
        document.getElementById('floatingHearts').appendChild(heart);
        
        setTimeout(() => heart.remove(), 5000);
    }, 200);
}

// ===== EVENTS (GIỮ NGUYÊN) =====
function initEvents() {
    // Nút tạo thư
    document.getElementById('createBtn').addEventListener('click', createLetter);
    
    // Enter key
    document.getElementById('nameInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') createLetter();
    });
    
    // Mở thư
    document.getElementById('envelope').addEventListener('click', openEnvelope);
    
    // Nút quay lại
    document.getElementById('backBtn').addEventListener('click', resetToPage1);
}

// ===== TẠO THƯ (GIỮ NGUYÊN) =====
function createLetter() {
    const name = document.getElementById('nameInput').value.trim();
    
    if (!name) {
        alert('Nhập tên người nhận đi bạn ơi! 🥰');
        return;
    }
    
    // Lưu tên
    document.getElementById('nameDisplay').textContent = name;
    
    // Chọn lời chúc ngẫu nhiên
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * WISHES.length);
    } while (randomIndex === currentWishIndex && WISHES.length > 1);
    
    currentWishIndex = randomIndex;
    const wish = WISHES[randomIndex];
    
    // Hiển thị lời chúc với hiệu ứng gõ chữ
    displayWishWithEffect(wish);
    
    // Chuyển trang
    document.getElementById('page1').classList.remove('active');
    document.getElementById('page2').classList.add('active');
    
    // Tạo confetti
    startConfetti();
    
    // Tự động mở thư sau 1 giây
    setTimeout(() => {
        document.getElementById('envelope').classList.add('opened');
        
        setTimeout(() => {
            document.getElementById('letterCard').classList.add('visible');
            
            setTimeout(() => {
                document.getElementById('videoWrapper').classList.add('visible');
                playVideo();
            }, 300);
        }, 500);
    }, 1000);
}

// ===== HIỂN THỊ LỜI CHÚC (GIỮ NGUYÊN) =====
function displayWishWithEffect(wish) {
    const wishBox = document.getElementById('wishBox');
    wishBox.innerHTML = '';
    
    const wishDiv = document.createElement('div');
    wishDiv.className = 'wish-text';
    wishBox.appendChild(wishDiv);
    
    let i = 0;
    const typing = setInterval(() => {
        if (i < wish.length) {
            wishDiv.innerHTML += wish[i];
            i++;
        } else {
            clearInterval(typing);
        }
    }, 30);
}

// ===== MỞ PHONG BÌ (GIỮ NGUYÊN) =====
function openEnvelope() {
    const envelope = document.getElementById('envelope');
    const letterCard = document.getElementById('letterCard');
    const videoWrapper = document.getElementById('videoWrapper');
    
    if (!envelope.classList.contains('opened')) {
        envelope.classList.add('opened');
        
        setTimeout(() => {
            letterCard.classList.add('visible');
            
            setTimeout(() => {
                videoWrapper.classList.add('visible');
                playVideo();
            }, 300);
        }, 500);
    }
}

// ===== VIDEO (GIỮ NGUYÊN) =====
function playVideo() {
    const video = document.getElementById('greetingVideo');
    video.play().catch(e => console.log('Video autoplay bị chặn'));
}

// ===== RESET (CẬP NHẬT: gọi cả initTeaser) =====
function resetToPage1() {
    // Reset trang
    document.getElementById('page1').classList.add('active');
    document.getElementById('page2').classList.remove('active');
    
    // Reset các element
    document.getElementById('envelope').classList.remove('opened');
    document.getElementById('letterCard').classList.remove('visible');
    document.getElementById('videoWrapper').classList.remove('visible');
    
    // Dừng video
    const video = document.getElementById('greetingVideo');
    video.pause();
    video.currentTime = 0;
    
    // Clear input
    document.getElementById('nameInput').value = '';
    
    // Refresh preview (giữ nguyên)
    initWishPreview();
    
    // THÊM: Gọi lại teaser để có câu mới
    initTeaser();
}

// ===== CONFETTI (GIỮ NGUYÊN) =====
function startConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const colors = ['#ff8da1', '#c8a2c8', '#ffb6c1', '#ffffff'];
    
    for (let i = 0; i < 150; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 8 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            speed: Math.random() * 4 + 2,
            angle: Math.random() * Math.PI * 2
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.y += p.speed;
            p.x += Math.sin(p.angle) * 0.3;
            
            if (p.y > canvas.height) {
                p.y = -p.size;
                p.x = Math.random() * canvas.width;
            }
            
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Dừng confetti sau 4 giây
    setTimeout(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 4000);
}

// ===== LOADING (GIỮ NGUYÊN) =====
function showLoading() {
    const loading = document.createElement('div');
    loading.className = 'loading';
    loading.innerHTML = '<div class="loading-spinner"></div>';
    document.body.appendChild(loading);
    
    setTimeout(() => {
        loading.classList.add('fade-out');
        setTimeout(() => loading.remove(), 500);
    }, 1000);
}

// ===== RESIZE (GIỮ NGUYÊN) =====
window.addEventListener('resize', function() {
    const canvas = document.getElementById('confettiCanvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});