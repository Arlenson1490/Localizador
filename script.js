// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    console.log('🎉 Portafolio Profesional cargado correctamente');
    console.log('📄 Página actual:', document.title);
    
    // ========================================
    // DARK MODE - TEMA OSCURO PERSISTENTE
    // ========================================
    const darkBtn = document.getElementById("darkModeBtn");
    
    // Cargar tema guardado al iniciar
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        if (darkBtn) darkBtn.textContent = "☀️";
    }
    
    // Alternar entre modo claro y oscuro
    if (darkBtn) {
        darkBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark");
            
            if (document.body.classList.contains("dark")) {
                darkBtn.textContent = "☀️";
                localStorage.setItem("theme", "dark");
                console.log("🌙 Modo oscuro activado");
            } else {
                darkBtn.textContent = "🌙";
                localStorage.setItem("theme", "light");
                console.log("☀️ Modo claro activado");
            }
        });
    }
    
    // ========================================
    // ANIMACIONES DE SCROLL SUAVES
    // ========================================
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // ========================================
    // BOTONES DE COMPRA INTERACTIVOS
    // ========================================
    const buyButtons = document.querySelectorAll('.btn-buy');
    
    buyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;
            
            // Crear mensaje profesional
            const mensaje = `
🛒 PRODUCTO SELECCIONADO

📦 ${productName}
💰 ${productPrice}

¿Deseas proceder con la compra?
            `;
            
            if (confirm(mensaje.trim())) {
                // Simular proceso de compra
                this.textContent = 'PROCESANDO...';
                this.style.background = '#7CB895';
                
                setTimeout(() => {
                    alert('✅ ¡Compra realizada con éxito!\n\nRecibirás un correo de confirmación.');
                    this.textContent = 'COMPRAR AHORA';
                    this.style.background = '';
                }, 1500);
            }
            
            // Efecto visual al hacer clic
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
        });
    });
    
    // ========================================
    // EFECTOS PROFESIONALES EN HOBBIES
    // ========================================
    const hobbyCards = document.querySelectorAll('.hobby-card');
    
    hobbyCards.forEach((card, index) => {
        // Animación de entrada escalonada
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
        
        // Efecto de hover suave
        card.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'var(--bg-tertiary)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
        });
        
        // Log al seleccionar hobby
        card.addEventListener('click', function() {
            const hobbyTitle = this.querySelector('h3').textContent;
            console.log('📌 Hobby seleccionado:', hobbyTitle);
        });
    });
    
    // ========================================
    // VALIDACIÓN DE ENLACES EXTERNOS
    // ========================================
    const blogLinkCard = document.getElementById('blogLinkCard');
    
    if (blogLinkCard) {
        blogLinkCard.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Evitar abrir enlaces vacíos o falsos
            if (!href || href === '#' || href === 'https://tu-blog.com') {
                e.preventDefault();
                alert("⚠️ Este enlace aún no está configurado.\nPronto estará disponible.");
                console.warn("🔗 Enlace no válido:", href);
            }
        });
    }
    
});
