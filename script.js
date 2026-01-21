// Traducciones
const translations = {
    es: {
        logo: "Arquitectura Moderna",
        nav: {
            inicio: "Inicio",
            proyectos: "Proyectos",
            servicios: "Servicios",
            "sobre-nosotros": "Sobre Nosotros",
            soporte: "Soporte",
            contactos: "Contactos"
        },
        hero: {
            title: "Diseñando el Futuro",
            subtitle: "Transformamos visiones en espacios arquitectónicos excepcionales",
            button: "Ver Proyectos"
        },
        proyectos: {
            title: "Nuestros Proyectos",
            project1: {
                number: "Proyecto 1",
                title: "Residencia Moderna",
                description: "Diseño contemporáneo con integración de espacios abiertos y sostenibilidad."
            },
            project2: {
                number: "Proyecto 2",
                title: "Complejo Comercial",
                description: "Arquitectura comercial innovadora con enfoque en experiencia del usuario."
            },
            project3: {
                number: "Proyecto 3",
                title: "Edificio Corporativo",
                description: "Oficinas modernas con diseño eficiente y espacios colaborativos."
            },
            project4: {
                number: "Proyecto 4",
                title: "Centro Cultural",
                description: "Espacio cultural que combina tradición y modernidad arquitectónica."
            }
        },
        servicios: {
            title: "Nuestros Servicios",
            service1: {
                title: "Diseño Arquitectónico",
                description: "Creación de diseños innovadores y funcionales que se adaptan a tus necesidades."
            },
            service2: {
                title: "Planificación Urbana",
                description: "Desarrollo de planes urbanísticos sostenibles y visionarios."
            },
            service3: {
                title: "Diseño de Interiores",
                description: "Transformación de espacios interiores con estética y funcionalidad."
            },
            service4: {
                title: "Consultoría",
                description: "Asesoramiento especializado en proyectos arquitectónicos complejos."
            },
            service5: {
                title: "Arquitectura Sostenible",
                description: "Diseños ecológicos que respetan el medio ambiente."
            },
            service6: {
                title: "Gestión de Proyectos",
                description: "Supervisión completa desde el concepto hasta la construcción."
            }
        },
        "sobre-nosotros": {
            title: "Sobre Nosotros",
            historia: {
                title: "Nuestra Historia",
                p1: "Somos un estudio de arquitectura con más de 15 años de experiencia en el diseño y construcción de proyectos innovadores. Nuestro equipo está compuesto por arquitectos, diseñadores y especialistas comprometidos con la excelencia.",
                p2: "Nos especializamos en crear espacios que no solo son funcionales, sino que también inspiran y mejoran la calidad de vida de quienes los habitan. Cada proyecto es una oportunidad para combinar creatividad, sostenibilidad y funcionalidad."
            },
            mision: {
                title: "Nuestra Misión",
                p: "Transformar visiones en realidad arquitectónica, creando espacios que perduran en el tiempo y que tienen un impacto positivo en las comunidades."
            },
            stats: {
                proyectos: "Proyectos Completados",
                experiencia: "Años de Experiencia",
                profesionales: "Profesionales",
                premios: "Premios Obtenidos"
            }
        },
        soporte: {
            title: "Soporte",
            faq: {
                title: "Preguntas Frecuentes",
                q1: "¿Cuánto tiempo toma completar un proyecto?",
                a1: "El tiempo varía según la complejidad del proyecto. Proyectos residenciales pueden tomar de 6 a 12 meses, mientras que proyectos comerciales pueden extenderse de 12 a 24 meses.",
                q2: "¿Ofrecen servicios de construcción?",
                a2: "Nos enfocamos en el diseño arquitectónico y la supervisión. Trabajamos con constructores certificados para garantizar la calidad de la ejecución.",
                q3: "¿Cómo inicio un proyecto?",
                a3: "Puedes contactarnos a través de nuestra sección de contactos. Programaremos una consulta inicial para discutir tus necesidades y visiones."
            },
            recursos: {
                title: "Recursos",
                item1: "📄 Guía de Proceso de Diseño",
                item2: "📄 Catálogo de Materiales",
                item3: "📄 Casos de Estudio",
                item4: "📄 Guía de Permisos"
            },
            horarios: {
                title: "Horarios de Atención",
                lunes: "Lunes a Viernes: 9:00 AM - 6:00 PM",
                sabado: "Sábados: 10:00 AM - 2:00 PM",
                domingo: "Domingos: Cerrado"
            }
        },
        contactos: {
            title: "Contactos",
            info: {
                title: "Información de Contacto",
                "direccion.label": "📍 Dirección:",
                "email.label": "📧 Email:",
                "telefono.label": "📞 Teléfono:",
                "horario.label": "🕒 Horario:",
                "horario.value": "Lun - Vie: 9:00 AM - 6:00 PM"
            },
            form: {
                title: "Envíanos un Mensaje",
                nombre: "Nombre *",
                correo: "Correo Electrónico *",
                telefono: "Teléfono *",
                ciudad: "Ciudad *",
                mensaje: "Mensaje (Opcional)",
                submit: "Enviar Mensaje"
            },
            messages: {
                required: "Por favor, completa todos los campos obligatorios.",
                emailInvalid: "Por favor, ingresa un correo electrónico válido.",
                success: "¡Mensaje enviado exitosamente! Nos pondremos en contacto contigo pronto."
            }
        },
        footer: {
            company: "Arquitectura Moderna",
            rights: "Todos los derechos reservados."
        }
    },
    en: {
        logo: "Modern Architecture",
        nav: {
            inicio: "Home",
            proyectos: "Projects",
            servicios: "Services",
            "sobre-nosotros": "About Us",
            soporte: "Support",
            contactos: "Contact"
        },
        hero: {
            title: "Designing the Future",
            subtitle: "We transform visions into exceptional architectural spaces",
            button: "View Projects"
        },
        proyectos: {
            title: "Our Projects",
            project1: {
                number: "Project 1",
                title: "Modern Residence",
                description: "Contemporary design with integration of open spaces and sustainability."
            },
            project2: {
                number: "Project 2",
                title: "Commercial Complex",
                description: "Innovative commercial architecture focused on user experience."
            },
            project3: {
                number: "Project 3",
                title: "Corporate Building",
                description: "Modern offices with efficient design and collaborative spaces."
            },
            project4: {
                number: "Project 4",
                title: "Cultural Center",
                description: "Cultural space that combines tradition and architectural modernity."
            }
        },
        servicios: {
            title: "Our Services",
            service1: {
                title: "Architectural Design",
                description: "Creation of innovative and functional designs that adapt to your needs."
            },
            service2: {
                title: "Urban Planning",
                description: "Development of sustainable and visionary urban plans."
            },
            service3: {
                title: "Interior Design",
                description: "Transformation of interior spaces with aesthetics and functionality."
            },
            service4: {
                title: "Consulting",
                description: "Specialized advice on complex architectural projects."
            },
            service5: {
                title: "Sustainable Architecture",
                description: "Ecological designs that respect the environment."
            },
            service6: {
                title: "Project Management",
                description: "Complete supervision from concept to construction."
            }
        },
        "sobre-nosotros": {
            title: "About Us",
            historia: {
                title: "Our History",
                p1: "We are an architecture studio with more than 15 years of experience in the design and construction of innovative projects. Our team is composed of architects, designers and specialists committed to excellence.",
                p2: "We specialize in creating spaces that are not only functional, but also inspire and improve the quality of life of those who inhabit them. Each project is an opportunity to combine creativity, sustainability and functionality."
            },
            mision: {
                title: "Our Mission",
                p: "Transform visions into architectural reality, creating spaces that endure over time and have a positive impact on communities."
            },
            stats: {
                proyectos: "Completed Projects",
                experiencia: "Years of Experience",
                profesionales: "Professionals",
                premios: "Awards Obtained"
            }
        },
        soporte: {
            title: "Support",
            faq: {
                title: "Frequently Asked Questions",
                q1: "How long does it take to complete a project?",
                a1: "Time varies depending on the complexity of the project. Residential projects can take 6 to 12 months, while commercial projects can extend from 12 to 24 months.",
                q2: "Do you offer construction services?",
                a2: "We focus on architectural design and supervision. We work with certified builders to ensure execution quality.",
                q3: "How do I start a project?",
                a3: "You can contact us through our contact section. We will schedule an initial consultation to discuss your needs and visions."
            },
            recursos: {
                title: "Resources",
                item1: "📄 Design Process Guide",
                item2: "📄 Materials Catalog",
                item3: "📄 Case Studies",
                item4: "📄 Permits Guide"
            },
            horarios: {
                title: "Business Hours",
                lunes: "Monday to Friday: 9:00 AM - 6:00 PM",
                sabado: "Saturdays: 10:00 AM - 2:00 PM",
                domingo: "Sundays: Closed"
            }
        },
        contactos: {
            title: "Contact",
            info: {
                title: "Contact Information",
                "direccion.label": "📍 Address:",
                "email.label": "📧 Email:",
                "telefono.label": "📞 Phone:",
                "horario.label": "🕒 Hours:",
                "horario.value": "Mon - Fri: 9:00 AM - 6:00 PM"
            },
            form: {
                title: "Send us a Message",
                nombre: "Name *",
                correo: "Email *",
                telefono: "Phone *",
                ciudad: "City *",
                mensaje: "Message (Optional)",
                submit: "Send Message"
            },
            messages: {
                required: "Please fill in all required fields.",
                emailInvalid: "Please enter a valid email address.",
                success: "Message sent successfully! We will contact you soon."
            }
        },
        footer: {
            company: "Modern Architecture",
            rights: "All rights reserved."
        }
    }
};

// Función para obtener el valor de traducción anidado
function getNestedTranslation(obj, path) {
    return path.split('.').reduce((current, key) => current && current[key], obj);
}

// Función para cambiar el idioma
function changeLanguage(lang) {
    // Guardar preferencia en localStorage
    localStorage.setItem('preferredLanguage', lang);
    
    // Actualizar atributo lang del HTML
    document.documentElement.lang = lang;
    
    // Actualizar selector de idioma
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        languageSelect.value = lang;
    }
    
    // Obtener todas las traducciones para el idioma seleccionado
    const t = translations[lang];
    
    // Actualizar todos los elementos con data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = getNestedTranslation(t, key);
        if (translation) {
            element.textContent = translation;
        }
    });
    
    // Actualizar placeholders de inputs si tienen data-i18n
    document.querySelectorAll('input[data-i18n], textarea[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = getNestedTranslation(t, key);
        if (translation) {
            element.placeholder = translation;
        }
    });
}

// Navegación entre secciones
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const languageSelect = document.getElementById('languageSelect');

    // Cargar idioma guardado o usar español por defecto
    const savedLanguage = localStorage.getItem('preferredLanguage') || 'es';
    changeLanguage(savedLanguage);

    // Event listener para cambio de idioma
    if (languageSelect) {
        languageSelect.addEventListener('change', function() {
            changeLanguage(this.value);
        });
    }

    // Función para cambiar de sección
    function showSection(sectionId) {
        // Ocultar todas las secciones
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // Mostrar la sección seleccionada
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Actualizar enlaces activos
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            }
        });

        // Cerrar menú móvil si está abierto
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }

        // Scroll suave al inicio de la sección
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Event listeners para los enlaces de navegación
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            showSection(targetId);
        });
    });

    // Menú hamburguesa para móvil
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });

    // Manejo del formulario de contacto
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Obtener idioma actual
        const currentLang = localStorage.getItem('preferredLanguage') || 'es';
        const t = translations[currentLang].contactos.messages;

        // Obtener valores del formulario
        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('correo').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const ciudad = document.getElementById('ciudad').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();

        // Validación básica
        if (!nombre || !correo || !telefono || !ciudad) {
            showMessage(t.required, 'error');
            return;
        }

        // Validar formato de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(correo)) {
            showMessage(t.emailInvalid, 'error');
            return;
        }

        // Guardar contacto en localStorage
        const contacto = {
            id: Date.now(),
            nombre,
            correo,
            telefono,
            ciudad,
            mensaje: mensaje || '',
            fecha: new Date().toISOString(),
            fechaFormateada: new Date().toLocaleString('es-ES', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
            })
        };

        // Obtener contactos existentes
        let contactos = JSON.parse(localStorage.getItem('contactos') || '[]');
        contactos.push(contacto);
        
        // Guardar en localStorage
        localStorage.setItem('contactos', JSON.stringify(contactos));

        // Mostrar mensaje de éxito
        showMessage(t.success, 'success');

        // Limpiar formulario
        contactForm.reset();
    });

    // Función para mostrar mensajes
    function showMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = `form-message ${type}`;
        
        // Ocultar mensaje después de 5 segundos
        setTimeout(() => {
            formMessage.className = 'form-message';
        }, 5000);
    }

    // Smooth scroll para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const targetId = href.substring(1);
                showSection(targetId);
            }
        });
    });

    // Mostrar sección inicial al cargar
    showSection('inicio');
});
