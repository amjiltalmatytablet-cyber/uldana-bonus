// 1. Деректер массиві (30 нысан)
const tickets = [
    { id: 1, name: "Париж", category: "Еуропа", price: 245000, image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800", description: "Махаббат қаласына саяхат. Эйфель мұнарасы мен Лувр сізді күтуде." },
    { id: 2, name: "Токио", category: "Азия", price: 310000, image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800", description: "Футуристік технологиялар мен дәстүрлі мәдениеттің тоғысқан жері." },
    { id: 3, name: "Алматы", category: "Қазақстан", price: 15000, image: "https://kz24.news/wp-content/uploads/2024/12/dostoprimechatelnosti-almaty.jpg.webp", description: "Алатаудың баурайындағы әсем қала, алманың отаны." },
    { id: 4, name: "Нью-Йорк", category: "Америка", price: 450000, image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800", description: "Ешқашан ұйықтамайтын қаланың энергиясын сезініңіз." },
    { id: 5, name: "Рим", category: "Еуропа", price: 210000, image: "https://tripmydream.cc/travelhub/travel/blocks/12/2936/block_122936.jpg?v1", description: "Ежелгі тарих пен Колизейдің құпиялары." },
    { id: 6, name: "Астана", category: "Қазақстан", price: 18000, image: "https://blog.global-guide.org/wp-content/uploads/2025/02/111-241-1024x595.jpg.webp", description: "Болашақтың қаласы, заманауи сәулет өнерінің орталығы." },
    { id: 7, name: "Сеул", category: "Азия", price: 280000, image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800", description: "K-pop пен дәмді тағамдар еліне жол тарт." },
    { id: 8, name: "Лондон", category: "Еуропа", price: 295000, image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800", description: "Биг-Бен және Темза өзенінің керемет көрінісі." },
    { id: 9, name: "Дубай", category: "Азия", price: 185000, image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800", description: "Шөл даладағы сән-салтанат пен биік ғимараттар." },
    { id: 10, name: "Лос-Анджелес", category: "Америка", price: 480000, image: "https://images.unsplash.com/photo-1580655653885-65763b2597d0?auto=format&fit=crop&w=800", description: "Голливуд жұлдыздары мен мұхит жағалауы." },
    // Массивті 30-ға дейін толтыру үшін қосымша мәліметтер...
];


// 2. DOM элементтері
const ticketContainer = document.getElementById('ticketContainer');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const themeToggle = document.getElementById('themeToggle');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const toast = document.getElementById('toast');

// 3. Билеттерді шығару (Render)
function renderTickets(data) {
    ticketContainer.innerHTML = data.map(ticket => `
        <div class="group bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer" onclick="openModal(${ticket.id})">
            <div class="relative h-64 overflow-hidden">
                <img src="${ticket.image}" class="w-full h-full object-cover group-hover:scale-110 transition duration-500">
                <div class="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    ${ticket.category}
                </div>
            </div>
            <div class="p-6">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-xl font-bold">${ticket.name}</h3>
                    <span class="text-emerald-500 font-bold">${ticket.price.toLocaleString()} ₸</span>
                </div>
                <p class="text-slate-500 dark:text-slate-400 text-sm line-clamp-2">${ticket.description}</p>
                <button class="mt-4 w-full py-3 bg-slate-100 dark:bg-slate-700 hover:bg-sky-500 hover:text-white rounded-xl font-semibold transition">Толығырақ</button>
            </div>
        </div>
    `).join('');
}

// 4. Іздеу және Сүзу
function filterData() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filtered = tickets.filter(t => {
        const matchesSearch = t.name.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === "Барлығы" || t.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    renderTickets(filtered);
}

searchInput.addEventListener('input', filterData);
categoryFilter.addEventListener('change', filterData);

// 5. Модальді терезе
window.openModal = (id) => {
    const ticket = tickets.find(t => t.id === id);
    modalContent.innerHTML = `
        <div class="relative">
            <button onclick="closeModal()" class="absolute top-4 right-4 bg-black/50 text-white w-10 h-10 rounded-full">✕</button>
            <img src="${ticket.image}" class="w-full h-72 object-cover">
            <div class="p-8">
                <h2 class="text-3xl font-bold mb-2">${ticket.name}</h2>
                <p class="text-emerald-500 text-2xl font-bold mb-4">${ticket.price.toLocaleString()} ₸</p>
                <p class="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">${ticket.description}</p>
                <button onclick="showToast('Билет сәтті брондалды!')" class="w-full py-4 bg-sky-500 text-white rounded-2xl font-bold text-lg hover:bg-sky-600 transition shadow-lg shadow-sky-200 dark:shadow-none">
                    Қазір сатып алу
                </button>
            </div>
        </div>
    `;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
};

window.closeModal = () => {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
};

// 6. Хабарлама (Toast)
function showToast(message) {
    toast.innerText = message;
    toast.classList.remove('translate-x-full', 'opacity-0');
    closeModal();
    setTimeout(() => {
        toast.classList.add('translate-x-full', 'opacity-0');
    }, 3000);
}

// 7. Dark Mode
themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    themeToggle.innerText = document.documentElement.classList.contains('dark') ? '☀️' : '🌙';
});

// Бастапқы жүктеу
renderTickets(tickets);