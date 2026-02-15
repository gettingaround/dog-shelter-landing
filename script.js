document.addEventListener('DOMContentLoaded', () => {

    // --- Mock Dog Data ---
    const dogs = {
        small: [
            { name: 'Pip', age: '2 years', breed: 'Chihuahua Mix', img: '🐕' },
            { name: 'Beans', age: '4 years', breed: 'Pug', img: '🌭' },
            { name: 'Tiny', age: '1 year', breed: 'Terrier', img: '🦴' }
        ],
        medium: [
            { name: 'Bruno', age: '3 years', breed: 'Beagle', img: '🐶' },
            { name: 'Luna', age: '2 years', breed: 'Spaniel', img: '🎾' },
            { name: 'Max', age: '5 years', breed: 'Bulldog', img: '🐾' }
        ],
        large: [
            { name: 'Rex', age: '4 years', breed: 'Shepherd', img: '🐺' },
            { name: 'Bella', age: '3 years', breed: 'Labrador', img: '🦮' },
            { name: 'Thor', age: '2 years', breed: 'Husky', img: '❄️' }
        ]
    };

    // --- Render Dogs ---
    function createDogCard(dog) {
        return `
            <div class="dog-card">
                <div class="dog-img">${dog.img}</div>
                <div class="dog-info">
                    <h4>${dog.name}</h4>
                    <p>${dog.breed} • ${dog.age}</p>
                    <button class="btn-primary" style="padding: 8px 16px; font-size: 0.9rem;">Meet Me</button>
                </div>
            </div>
        `;
    }

    function renderDogs() {
        document.getElementById('small-dogs').innerHTML = dogs.small.map(createDogCard).join('');
        document.getElementById('medium-dogs').innerHTML = dogs.medium.map(createDogCard).join('');
        document.getElementById('large-dogs').innerHTML = dogs.large.map(createDogCard).join('');
    }

    renderDogs();

    // --- Stats Counter Animation ---
    const stats = document.querySelectorAll('.stat-number');
    const observerOptions = { threshold: 0.5 };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = +entry.target.getAttribute('data-target');
                const duration = 2000; // ms
                const increment = target / (duration / 16); 
                
                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        entry.target.textContent = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        entry.target.textContent = target;
                    }
                };
                updateCounter();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    stats.forEach(stat => statsObserver.observe(stat));

    // --- Volunteer Modal ---
    const modal = document.getElementById('volunteer-modal');
    const btn = document.getElementById('volunteer-btn');
    const closeBtn = document.querySelector('.close-btn');

    btn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.style.display = 'flex';
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // --- Form Submission (Mock) ---
    document.getElementById('volunteer-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        const originalText = btn.textContent;
        
        btn.textContent = 'Sent!';
        btn.style.backgroundColor = '#B5EAD7';
        btn.style.color = '#555';
        
        setTimeout(() => {
            modal.style.display = 'none';
            e.target.reset();
            btn.textContent = originalText;
            btn.style.backgroundColor = '';
            btn.style.color = '';
        }, 1500);
    });

    // --- Smooth Scroll for Anchors ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

});
