/**
 * ==============================================================================
 * AZIZBEK QAXRAMONOV - PROFESSIONAL PORTFOLIO BOSHQARUV TIZIMI
 * Muallif: Azizbek Qaxramonov (Andijon viloyati, Andijon tumani)
 * Texnologiyalar: HTML5, CSS3, JavaScript (Java script mantiqi)
 * ==============================================================================
 */

// ==============================================================================
// 1. TELEGRAM BOT SOZLAMALARI (TOKEN VA CHAT ID)
// O'zingizning Telegram Bot Tokeningiz va Chat ID raqamingizni quyidagi qo'shtirnoq ichiga yozing:
// ==============================================================================
const DEFAULT_TELEGRAM_BOT_TOKEN = "7752763567:AAG9jF30x_N-X5oZp3bJz729864YkQYQ1AA"; // <-- O'z bot tokeningizni yozing
const DEFAULT_TELEGRAM_CHAT_ID = "6124567890";                                       // <-- O'z chat ID raqamingizni yozing

// Maxfiy Admin paroli
const SECRET_ADMIN_PASSWORD = "discipline18.";

// ==============================================================================
// 2. BOSHLANG'ICH STATIK MA'LUMOTLAR VA DEMO LOYIHALAR
// ==============================================================================
const DEFAULT_PROFILE = {
    name: "Azizbek Qaxramonov",
    role: "Professional Front-End Web Dasturchi",
    location: "Andijon viloyati, Andijon tumani",
    bio: "Men zamonaviy, tezkor, barcha qurilmalarga moslashuvchan (responsive) va inson psixologiyasiga yoqimli bo'lgan yuqori sifatli veb-saytlarni HTML, CSS va JavaScript texnologiyalari yordamida yarataman. Har bir loyihaga mas'uliyat va professional yondashaman.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80"
};

const DEFAULT_PROJECTS = [
    {
        id: "proj_1",
        title: "Andijon Milliy Taomlari Restorani",
        category: "landing",
        description: "Restoran menyusi, onlayn stol bron qilish va interaktiv xarita bilan jihozlangan yuqori tezlikdagi zamonaviy landing page.",
        url: "https://example.com/milliy-taomlar",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        tags: ["HTML5", "CSS3", "JavaScript", "Responsive"]
    },
    {
        id: "proj_2",
        title: "Smart Market - E-Commerce Do'koni",
        category: "ecommerce",
        description: "Mahsulotlar katalogi, savatcha funksiyasi (Cart), qulay filtrlar va buyurtma berish formasiga ega internet-do'kon veb-sayti.",
        url: "https://example.com/smart-market",
        image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=800&q=80",
        tags: ["HTML5", "CSS3", "JavaScript", "LocalStorage"]
    },
    {
        id: "proj_3",
        title: "Ob-Havo & Iqlim Ma'lumotlari Veb-Ilovasi",
        category: "app",
        description: "Haqiqiy vaqt rejimida shahar va viloyatlar bo'yicha ob-havo holati hamda 7 kunlik prognozni ko'rsatuvchi interaktiv web-ilova.",
        url: "https://example.com/weather-app",
        image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&w=800&q=80",
        tags: ["JavaScript", "Weather API", "CSS Grid", "Flexbox"]
    },
    {
        id: "proj_4",
        title: "Kreativ IT Akademiya Platformasi",
        category: "landing",
        description: "O'quv kurslari, ro'yxatdan o'tish va talabalar sharhlari uchun mo'ljallangan konversiyasi yuqori bo'lgan rasmiy sayt.",
        url: "https://example.com/it-academy",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
        tags: ["HTML5", "CSS3", "JavaScript", "Animation"]
    }
];

// ==============================================================================
// 3. STORAGE VA STATE BOSHQARUVI
// ==============================================================================
class PortfolioApp {
    constructor() {
        this.projects = this.loadProjects();
        this.profile = this.loadProfile();
        this.telegram = this.loadTelegramConfig();
        this.activeFilter = "all";
        this.editingImageBase64 = null;
        this.profileImageBase64 = null;
        this.audioCtx = null;

        this.init();
    }

    // LocalStorage operatsiyalari
    loadProjects() {
        try {
            const data = localStorage.getItem("azizbek_portfolio_projects");
            return data ? JSON.parse(data) : DEFAULT_PROJECTS;
        } catch (e) {
            console.error("Loyihalarni yuklashda xatolik:", e);
            return DEFAULT_PROJECTS;
        }
    }

    saveProjects() {
        localStorage.setItem("azizbek_portfolio_projects", JSON.stringify(this.projects));
        this.renderProjects();
        this.renderAdminProjectsList();
        this.updateProjectsCount();
    }

    loadProfile() {
        try {
            const data = localStorage.getItem("azizbek_portfolio_profile");
            return data ? JSON.parse(data) : DEFAULT_PROFILE;
        } catch (e) {
            return DEFAULT_PROFILE;
        }
    }

    saveProfile(newProfile) {
        this.profile = { ...this.profile, ...newProfile };
        localStorage.setItem("azizbek_portfolio_profile", JSON.stringify(this.profile));
        this.renderProfile();
    }

    loadTelegramConfig() {
        try {
            const data = localStorage.getItem("azizbek_portfolio_telegram");
            return data ? JSON.parse(data) : { token: DEFAULT_TELEGRAM_BOT_TOKEN, chatId: DEFAULT_TELEGRAM_CHAT_ID };
        } catch (e) {
            return { token: DEFAULT_TELEGRAM_BOT_TOKEN, chatId: DEFAULT_TELEGRAM_CHAT_ID };
        }
    }

    saveTelegramConfig(token, chatId) {
        this.telegram = { token: token.trim(), chatId: chatId.trim() };
        localStorage.setItem("azizbek_portfolio_telegram", JSON.stringify(this.telegram));
    }

    // Audio effektlar generatori (Web Audio API orqali maxfiy ovozlar)
    playBeep(type = "access") {
        try {
            if (!this.audioCtx) {
                const AudioContext = window.AudioContext || window.webkitAudioContext;
                if (AudioContext) this.audioCtx = new AudioContext();
            }
            if (!this.audioCtx) return;

            const now = this.audioCtx.currentTime;
            const osc = this.audioCtx.createOscillator();
            const gain = this.audioCtx.createGain();
            osc.connect(gain);
            gain.connect(this.audioCtx.destination);

            if (type === "access") {
                // Access granted futuristic sci-fi chime
                osc.type = "sine";
                osc.frequency.setValueAtTime(587.33, now); // D5
                osc.frequency.exponentialRampToValueAtTime(880, now + 0.15); // A5
                gain.gain.setValueAtTime(0.2, now);
                gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
                osc.start(now);
                osc.stop(now + 0.35);
            } else if (type === "denied") {
                // Access denied buzzer
                osc.type = "sawtooth";
                osc.frequency.setValueAtTime(150, now);
                osc.frequency.linearRampToValueAtTime(110, now + 0.25);
                gain.gain.setValueAtTime(0.3, now);
                gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
                osc.start(now);
                osc.stop(now + 0.3);
            }
        } catch (err) {
            // Audio context not allowed without prior user interaction
        }
    }

    // ==============================================================================
    // 4. SAYT INTERFEYSINI RENDER QILISH
    // ==============================================================================
    init() {
        this.renderProfile();
        this.renderProjects();
        this.renderAdminProjectsList();
        this.updateProjectsCount();
        this.setupEventListeners();
        this.setupNavigation();
    }

    renderProfile() {
        document.getElementById("profileName").textContent = this.profile.name;
        document.getElementById("profileRole").innerHTML = `<i class="fa-solid fa-laptop-code"></i> ${this.profile.role}`;
        document.getElementById("profileLocation").textContent = this.profile.location;
        document.getElementById("profileBio").textContent = this.profile.bio;
        document.getElementById("profileImageDisplay").src = this.profile.image;
        document.getElementById("contactNameDisplay").textContent = this.profile.name;
        document.getElementById("contactLocationDisplay").textContent = this.profile.location;

        // Settings inputlarini ham to'ldirish
        document.getElementById("settingsName").value = this.profile.name;
        document.getElementById("settingsLocation").value = this.profile.location;
        document.getElementById("settingsRole").value = this.profile.role;
        document.getElementById("settingsBio").value = this.profile.bio;
        document.getElementById("settingsProfileImgUrl").value = this.profile.image.startsWith("data:") ? "" : this.profile.image;
        
        // Telegram sozlamalari
        document.getElementById("settingsTgToken").value = this.telegram.token;
        document.getElementById("settingsTgChatId").value = this.telegram.chatId;
    }

    // Foydalanuvchi talabiga ko'ra: Yashash joyi tagida nechta sayt borligi dinamik ko'rsatiladi!
    updateProjectsCount() {
        const count = this.projects.length;
        const countText = `${count} ta muvaffaqiyatli saytga ega`;
        
        // Hero qismidagi hisoblagich
        document.getElementById("heroProjectsCount").textContent = countText;
        
        // Loyihalar sarlavhasi ostidagi hisoblagich
        document.getElementById("projectsCountHeading").textContent = `${count} ta`;

        // Admin statistika qismi
        document.getElementById("adminTotalProjectsCount").textContent = count;
    }

    // Loyihalarni ekranga chiqarish (Silka to'g'ridan-to'g'ri ko'rinmaydi, rasm va yashil "Saytni ko'rish" tugmasi bo'ladi)
    renderProjects() {
        const grid = document.getElementById("projectsGrid");
        grid.innerHTML = "";

        const filtered = this.activeFilter === "all" 
            ? this.projects 
            : this.projects.filter(p => p.category === this.activeFilter);

        if (filtered.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: #ffffff; border-radius: 16px; border: 1px dashed #cbd5e1;">
                    <i class="fa-solid fa-folder-open" style="font-size: 3rem; color: #10b981; margin-bottom: 15px;"></i>
                    <h3 style="font-size: 1.3rem; margin-bottom: 8px;">Ushbu bo'limda loyihalar mavjud emas</h3>
                    <p style="color: #64748b;">Admin bo'limi orqali yangi saytlarni kiritishingiz mumkin.</p>
                </div>
            `;
            return;
        }

        filtered.forEach(proj => {
            const card = document.createElement("div");
            card.className = "project-card";

            const categoryLabels = {
                landing: "Landing Page",
                app: "Veb-ilova",
                ecommerce: "Internet Do'kon"
            };

            const tagsHtml = (proj.tags || ["HTML", "CSS", "JavaScript"])
                .map(t => `<span class="tag-badge">${t.trim()}</span>`)
                .join("");

            card.innerHTML = `
                <!-- Div ichidagi rasm (Silka ko'rinmaydi) -->
                <div class="project-img-wrapper">
                    <img src="${proj.image}" alt="${proj.title}" class="project-img" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80'">
                    <span class="project-category-tag">${categoryLabels[proj.category] || "Veb-sayt"}</span>
                </div>
                
                <div class="project-body">
                    <h3 class="project-title">${proj.title}</h3>
                    <p class="project-desc">${proj.description}</p>
                    
                    <div class="project-tags">
                        ${tagsHtml}
                    </div>

                    <!-- Div tagidagi yashil Saytni ko'rish tugmasi -->
                    <div class="project-action">
                        <a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="btn-view-site">
                            <span>Saytni ko'rish</span>
                            <i class="fa-solid fa-arrow-up-right-from-square"></i>
                        </a>
                    </div>
                </div>
            `;

            grid.appendChild(card);
        });
    }

    // Admin ro'yxatini chiqarish
    renderAdminProjectsList() {
        const list = document.getElementById("adminProjectsList");
        list.innerHTML = "";

        if (this.projects.length === 0) {
            list.innerHTML = `<p style="text-align: center; color: #94a3b8; padding: 20px;">Hozircha saytlar qo'shilmagan.</p>`;
            return;
        }

        this.projects.forEach(proj => {
            const item = document.createElement("div");
            item.className = "admin-proj-item";
            item.innerHTML = `
                <img src="${proj.image}" alt="${proj.title}" class="admin-proj-thumb" onerror="this.src='https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=200&q=80'">
                <div class="admin-proj-meta">
                    <h4>${proj.title}</h4>
                    <p><i class="fa-solid fa-link text-emerald"></i> Havola bog'langan | Kategoriya: ${proj.category}</p>
                </div>
                <div class="admin-proj-actions">
                    <button class="btn-icon edit" title="Tahrirlash" data-id="${proj.id}">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button class="btn-icon delete" title="O'chirish" data-id="${proj.id}">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
            list.appendChild(item);
        });

        // Edit va Delete tugmalariga hodisalarni ulash
        list.querySelectorAll(".btn-icon.edit").forEach(btn => {
            btn.addEventListener("click", () => this.startEditingProject(btn.dataset.id));
        });

        list.querySelectorAll(".btn-icon.delete").forEach(btn => {
            btn.addEventListener("click", () => this.deleteProject(btn.dataset.id));
        });
    }

    // ==============================================================================
    // 5. MAXFIY ADMIN VA DASHBOARD BOSHQARUVI
    // ==============================================================================
    openSecretAuthModal() {
        const modal = document.getElementById("secretAuthModal");
        modal.classList.add("active");
        document.getElementById("secretPasswordInput").value = "";
        document.getElementById("secretAuthError").style.display = "none";
        document.getElementById("secretAuthSuccess").style.display = "none";
        setTimeout(() => document.getElementById("secretPasswordInput").focus(), 150);
    }

    closeSecretAuthModal() {
        document.getElementById("secretAuthModal").classList.remove("active");
    }

    verifySecretPassword(inputPassword) {
        const errorEl = document.getElementById("secretAuthError");
        const successEl = document.getElementById("secretAuthSuccess");

        if (inputPassword === SECRET_ADMIN_PASSWORD) {
            errorEl.style.display = "none";
            successEl.style.display = "flex";
            this.playBeep("access");

            setTimeout(() => {
                this.closeSecretAuthModal();
                this.openAdminDashboard();
                this.showToast("Ruxsat berildi: Admin paneliga xush kelibsiz!", "success");
            }, 800);
        } else {
            successEl.style.display = "none";
            errorEl.style.display = "flex";
            this.playBeep("denied");
        }
    }

    openAdminDashboard() {
        document.getElementById("adminDashboardModal").classList.add("active");
        document.body.style.overflow = "hidden";
    }

    closeAdminDashboard() {
        document.getElementById("adminDashboardModal").classList.remove("active");
        document.body.style.overflow = "auto";
    }

    startEditingProject(id) {
        const proj = this.projects.find(p => p.id === id);
        if (!proj) return;

        // Formani to'ldirish
        document.getElementById("editingProjectId").value = proj.id;
        document.getElementById("projTitle").value = proj.title;
        document.getElementById("projCategory").value = proj.category;
        document.getElementById("projDescription").value = proj.description;
        document.getElementById("projUrl").value = proj.url;
        document.getElementById("projTags").value = proj.tags ? proj.tags.join(", ") : "";

        // Rasm preview
        document.getElementById("projImageUrl").value = proj.image.startsWith("data:") ? "" : proj.image;
        this.editingImageBase64 = proj.image.startsWith("data:") ? proj.image : null;
        this.updateProjectImagePreview(proj.image);

        // Tugmalar holati
        document.getElementById("projectFormTitle").innerHTML = `<i class="fa-solid fa-pen-to-square text-emerald"></i> Loyihani Tahrirlash`;
        document.getElementById("saveProjectBtn").innerHTML = `<i class="fa-solid fa-check"></i> O'zgarishlarni Saqlash`;
        document.getElementById("cancelEditBtn").style.display = "inline-flex";

        // Tabga o'tish
        document.querySelector(`.admin-tab-btn[data-tab="tabProjects"]`).click();
    }

    resetProjectForm() {
        document.getElementById("adminProjectForm").reset();
        document.getElementById("editingProjectId").value = "";
        this.editingImageBase64 = null;
        document.getElementById("projImagePreview").innerHTML = `<span>Rasm tanlanmadi</span>`;
        document.getElementById("projectFormTitle").innerHTML = `<i class="fa-solid fa-plus-circle text-emerald"></i> Yangi Sayt / Loyiha Qo'shish`;
        document.getElementById("saveProjectBtn").innerHTML = `<i class="fa-solid fa-floppy-disk"></i> Loyihani Saqlash`;
        document.getElementById("cancelEditBtn").style.display = "none";
    }

    deleteProject(id) {
        const target = this.projects.find(p => p.id === id);
        if (!target) return;

        if (confirm(`Haqiqatan ham "${target.title}" loyihasini o'chirmoqchimisiz?`)) {
            this.projects = this.projects.filter(p => p.id !== id);
            this.saveProjects();
            this.showToast(`"${target.title}" muvaffaqiyatli o'chirildi!`, "success");
        }
    }

    updateProjectImagePreview(src) {
        const preview = document.getElementById("projImagePreview");
        if (src) {
            preview.innerHTML = `<img src="${src}" alt="Loyiha rasmi preview">`;
        } else {
            preview.innerHTML = `<span>Rasm tanlanmadi</span>`;
        }
    }

    // ==============================================================================
    // 6. TELEGRAM BOT INTEGRATSIYASI
    // ==============================================================================
    async sendTelegramMessage(senderName, senderPhone, senderMessage) {
        const token = this.telegram.token || DEFAULT_TELEGRAM_BOT_TOKEN;
        const chatId = this.telegram.chatId || DEFAULT_TELEGRAM_CHAT_ID;

        if (!token || !chatId || token === "SIZNING_BOT_TOKENINGIZ") {
            // Agar token hali kiritilmagan bo'lsa
            this.showToast("Telegram Bot Token yoki Chat ID hali to'liq kiritilmagan! Admin sozlamalaridan kiriting.", "error");
            return false;
        }

        const dateStr = new Date().toLocaleString("uz-UZ", { timeZone: "Asia/Tashkent" });

        const text = `
🚀 *YANGI BUYURTMA / ALOQA XABARI!*
──────────────────────
👤 *Ism va Familiya:* ${senderName}
📞 *Telefon:* ${senderPhone}
📝 *Xabar:*
${senderMessage}
──────────────────────
⏰ *Vaqt:* ${dateStr}
🌐 *Manba:* Azizbek.dev Portfolio
        `.trim();

        const url = `https://api.telegram.org/bot${token}/sendMessage`;

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: text,
                    parse_mode: "Markdown"
                })
            });

            const result = await response.json();
            if (result.ok) {
                return true;
            } else {
                console.error("Telegram API javobi:", result);
                throw new Error(result.description || "Telegramga yuborishda xatolik yuz berdi");
            }
        } catch (error) {
            console.error("Xatolik:", error);
            throw error;
        }
    }

    // ==============================================================================
    // 7. TOAST BILDIRISHNOMALARI
    // ==============================================================================
    showToast(message, type = "success") {
        const container = document.getElementById("toastContainer");
        const toast = document.createElement("div");
        toast.className = `toast ${type}`;

        const icon = type === "success" 
            ? '<i class="fa-solid fa-circle-check"></i>' 
            : '<i class="fa-solid fa-triangle-exclamation"></i>';

        toast.innerHTML = `
            ${icon}
            <div>${message}</div>
        `;

        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transform = "translateX(50px)";
            toast.style.transition = "all 0.3s ease";
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

    // ==============================================================================
    // 8. EVENT LISTENERS
    // ==============================================================================
    setupEventListeners() {
        // Maxfiy Admin Trigger tugmalari
        document.getElementById("secretAdminTrigger").addEventListener("click", () => this.openSecretAuthModal());
        document.getElementById("footerAdminLink").addEventListener("click", () => this.openSecretAuthModal());
        document.getElementById("secretModalClose").addEventListener("click", () => this.closeSecretAuthModal());

        // Modal tashqarisiga bosilganda yopish
        document.getElementById("secretAuthModal").addEventListener("click", (e) => {
            if (e.target.id === "secretAuthModal") this.closeSecretAuthModal();
        });

        // Parol ko'rinishini almashtirish
        document.getElementById("togglePasswordVisibility").addEventListener("click", () => {
            const input = document.getElementById("secretPasswordInput");
            const icon = document.querySelector("#togglePasswordVisibility i");
            if (input.type === "password") {
                input.type = "text";
                icon.className = "fa-solid fa-eye-slash";
            } else {
                input.type = "password";
                icon.className = "fa-solid fa-eye";
            }
        });

        // Maxfiy Parol formasi
        document.getElementById("secretAuthForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const pass = document.getElementById("secretPasswordInput").value.trim();
            this.verifySecretPassword(pass);
        });

        // Admin Dashboard Logout
        document.getElementById("adminLogoutBtn").addEventListener("click", () => {
            this.closeAdminDashboard();
            this.showToast("Admin konsolidan chiqildi.", "success");
        });

        // Admin Tablar orasida navigatsiya
        document.querySelectorAll(".admin-tab-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                document.querySelectorAll(".admin-tab-btn").forEach(b => b.classList.remove("active"));
                document.querySelectorAll(".admin-tab-content").forEach(c => c.classList.remove("active"));

                btn.classList.add("active");
                const targetId = btn.dataset.tab;
                document.getElementById(targetId).classList.add("active");
            });
        });

        // Loyiha Rasmi URL yoki Fayl orqali yuklash tugmalari
        const btnImgUrlMode = document.getElementById("btnImgUrlMode");
        const btnImgFileMode = document.getElementById("btnImgFileMode");
        const projImageUrl = document.getElementById("projImageUrl");
        const projImageFile = document.getElementById("projImageFile");

        btnImgUrlMode.addEventListener("click", () => {
            btnImgUrlMode.classList.add("active");
            btnImgFileMode.classList.remove("active");
            projImageUrl.style.display = "block";
            projImageFile.style.display = "none";
        });

        btnImgFileMode.addEventListener("click", () => {
            btnImgFileMode.classList.add("active");
            btnImgUrlMode.classList.remove("active");
            projImageUrl.style.display = "none";
            projImageFile.style.display = "block";
            projImageFile.click();
        });

        // URL o'zgarganda preview
        projImageUrl.addEventListener("input", (e) => {
            this.editingImageBase64 = null;
            this.updateProjectImagePreview(e.target.value.trim());
        });

        // Fayl tanlanganda Base64 ga o'tkazish
        projImageFile.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    this.editingImageBase64 = event.target.result;
                    this.updateProjectImagePreview(this.editingImageBase64);
                };
                reader.readAsDataURL(file);
            }
        });

        // Loyihani saqlash formasi (Yangi yoki Tahrirlash)
        document.getElementById("adminProjectForm").addEventListener("submit", (e) => {
            e.preventDefault();

            const editingId = document.getElementById("editingProjectId").value;
            const title = document.getElementById("projTitle").value.trim();
            const category = document.getElementById("projCategory").value;
            const description = document.getElementById("projDescription").value.trim();
            const url = document.getElementById("projUrl").value.trim();
            const tagsInput = document.getElementById("projTags").value.trim();
            const tags = tagsInput ? tagsInput.split(",").map(t => t.trim()).filter(Boolean) : ["HTML", "CSS", "JavaScript"];

            // Rasm tanlash: Fayl yuklangan bo'lsa base64, aks holda kiritilgan URL
            let image = this.editingImageBase64 || document.getElementById("projImageUrl").value.trim();
            if (!image) {
                image = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80";
            }

            if (editingId) {
                // Mavjud loyihani tahrirlash
                this.projects = this.projects.map(p => {
                    if (p.id === editingId) {
                        return { ...p, title, category, description, url, image, tags };
                    }
                    return p;
                });
                this.showToast(`"${title}" muvaffaqiyatli yangilandi!`, "success");
            } else {
                // Yangi loyiha qo'shish
                const newProject = {
                    id: "proj_" + Date.now(),
                    title,
                    category,
                    description,
                    url,
                    image,
                    tags
                };
                this.projects.unshift(newProject);
                this.showToast(`Yangi loyiha "${title}" muvaffaqiyatli qo'shildi!`, "success");
            }

            this.saveProjects();
            this.resetProjectForm();
        });

        // Tahrirlashni bekor qilish
        document.getElementById("cancelEditBtn").addEventListener("click", () => {
            this.resetProjectForm();
        });

        // Shaxsiy Ma'lumotlarni Saqlash
        const profileImgFile = document.getElementById("settingsProfileImgFile");
        profileImgFile.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    this.profileImageBase64 = event.target.result;
                    this.showToast("Yangi profil rasmi tanlandi!", "success");
                };
                reader.readAsDataURL(file);
            }
        });

        document.getElementById("adminProfileForm").addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("settingsName").value.trim();
            const location = document.getElementById("settingsLocation").value.trim();
            const role = document.getElementById("settingsRole").value.trim();
            const bio = document.getElementById("settingsBio").value.trim();
            const imgUrl = document.getElementById("settingsProfileImgUrl").value.trim();

            const image = this.profileImageBase64 || imgUrl || this.profile.image;

            this.saveProfile({ name, location, role, bio, image });
            this.showToast("Shaxsiy ma'lumotlar muvaffaqiyatli saqlandi!", "success");
        });

        // Telegram sozlamalarini saqlash
        document.getElementById("adminTelegramForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const token = document.getElementById("settingsTgToken").value;
            const chatId = document.getElementById("settingsTgChatId").value;

            this.saveTelegramConfig(token, chatId);
            this.showToast("Telegram sozlamalari saqlandi!", "success");
        });

        // Telegram test xabari yuborish
        document.getElementById("btnTestTelegram").addEventListener("click", async () => {
            const btn = document.getElementById("btnTestTelegram");
            const originalText = btn.innerHTML;
            btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Sinov...`;
            btn.disabled = true;

            try {
                await this.sendTelegramMessage("Sinov Foydalanuvchi", "+998 90 000 00 00", "Bu Azizbek.dev portfoliosining Telegram bot ulanish sinovi!");
                this.showToast("Test xabari Telegramga muvaffaqiyatli bordi!", "success");
            } catch (err) {
                this.showToast("Test xabarini yuborishda xatolik yuz berdi: " + err.message, "error");
            } finally {
                btn.innerHTML = originalText;
                btn.disabled = false;
            }
        });

        // Loyihalar filtri (Barchasi, Landing, App, Ecommerce)
        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                this.activeFilter = btn.dataset.filter;
                this.renderProjects();
            });
        });

        // Asosiy sahifadagi Telegram Aloqa Formasi
        const contactForm = document.getElementById("telegramContactForm");
        const submitContactBtn = document.getElementById("submitContactBtn");

        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const name = document.getElementById("senderName").value.trim();
            const phone = document.getElementById("senderPhone").value.trim();
            const message = document.getElementById("senderMessage").value.trim();

            const btnText = submitContactBtn.querySelector(".btn-text");
            const btnLoader = submitContactBtn.querySelector(".btn-loader");

            btnText.style.display = "none";
            btnLoader.style.display = "inline-flex";
            submitContactBtn.disabled = true;

            try {
                await this.sendTelegramMessage(name, phone, message);
                this.showToast("Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanaman.", "success");
                contactForm.reset();
            } catch (err) {
                this.showToast("Xatolik: Xabar yuborilmadi. Telegram sozlamalarini tekshiring.", "error");
            } finally {
                btnText.style.display = "inline-flex";
                btnLoader.style.display = "none";
                submitContactBtn.disabled = false;
            }
        });
    }

    // Mobil menyu va header scroll
    setupNavigation() {
        const header = document.getElementById("header");
        const mobileToggle = document.getElementById("mobileToggle");
        const navMenu = document.getElementById("navMenu");
        const navLinks = document.querySelectorAll(".nav-link");

        window.addEventListener("scroll", () => {
            if (window.scrollY > 40) {
                header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.08)";
            } else {
                header.style.boxShadow = "none";
            }
        });

        mobileToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
        });

        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                navLinks.forEach(l => l.classList.remove("active"));
                link.classList.add("active");
            });
        });
    }
}

// Ilovani sahifa to'liq yuklangach ishga tushirish
document.addEventListener("DOMContentLoaded", () => {
    window.portfolioApp = new PortfolioApp();
});
