document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 2. Sticky Header on Scroll
    const mainHeader = document.getElementById('mainHeader');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainHeader.classList.add('sticky');
        } else {
            mainHeader.classList.remove('sticky');
        }
    });

    // 3. Scrollspy: Highlight Active Nav Link
    const sections = document.querySelectorAll('section');
    const options = {
        root: null,
        threshold: 0.2, // Trigger when 20% of section is visible
        rootMargin: "-80px 0px 0px 0px" // Adjusted for header height
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, options);

    sections.forEach(section => observer.observe(section));

    // 4. FAQ Accordion Toggle
    const faqTriggers = document.querySelectorAll('.faq-trigger');
    faqTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const parent = trigger.parentElement;
            const content = trigger.nextElementSibling;
            const indicator = trigger.querySelector('.faq-icon-indicator');
            const isActive = parent.classList.contains('active');

            // Close all FAQ items first
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-content').style.maxHeight = null;
                item.querySelector('.faq-icon-indicator').textContent = '+';
            });

            // If not active before, open it now
            if (!isActive) {
                parent.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
                indicator.textContent = '−';
            }
        });
    });

    // 5. Gallery Lightbox Logic
    const galleryCards = document.querySelectorAll('.gallery-card');
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');

    if (galleryCards.length && lightboxModal && lightboxImg && lightboxCaption && lightboxClose) {
        galleryCards.forEach(card => {
            card.addEventListener('click', () => {
                const img = card.querySelector('.gallery-img');
                const title = card.querySelector('h4').textContent;
                const desc = card.querySelector('p').textContent;

                lightboxImg.src = img.src;
                lightboxCaption.innerHTML = `<strong>${title}</strong><br><span>${desc}</span>`;
                lightboxModal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Lock background scrolling
            });
        });

        const closeLightbox = () => {
            lightboxModal.classList.remove('active');
            document.body.style.overflow = ''; // Restore scroll
        };

        lightboxClose.addEventListener('click', closeLightbox);
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                closeLightbox();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
                closeLightbox();
            }
        });
    }

    // 5b. Services Details Modal Logic
    const serviceDetailsData = {
        acne: {
            title: "Acne Treatment",
            category: "Clinical Skincare",
            image: "./assets/images/service_skin.png",
            description: "Our comprehensive acne treatment targets the root causes of breakouts. By analyzing your skin sebum levels and bacterial activity, we customize chemical peels, light therapy, and medical extractions to clear your skin and prevent future flare-ups.",
            duration: "45 - 60 Mins",
            recovery: "None (Mild redness for 2-3 hours)",
            type: "Clinical Peels & LED Light",
            results: "Regulated sebum production, cleared pores, and 70-80% reduction in active breakouts within 3-4 sessions."
        },
        scar: {
            title: "Scar Removal",
            category: "Clinical Skincare",
            image: "./assets/images/service_skin.png",
            description: "Acne scars and stretch marks are revised using collagen-induction therapies. We utilize state-of-the-art Microneedling Fractional Radiofrequency (MNRF) and Fractional CO2 laser technology to safely vaporize scar tissue and trigger fresh collagen synthesis.",
            duration: "60 - 90 Mins",
            recovery: "2 - 3 Days (Mild peeling/redness)",
            type: "Fractional Laser & RF Microneedles",
            results: "Visibly smoother skin texture, shallowing of deep pitted scars, and a reduction of stretch mark widths."
        },
        hairloss: {
            title: "Hair Loss Treatment",
            category: "Trichology & Hair",
            image: "./assets/images/service_hair.png",
            description: "Struggling with thinning or bald patches? Our multi-stage trichology protocol includes scalp health mapping, nutritional balancing, and medical follicle triggers to halt active shedding and reactivate dormant hair follicles.",
            duration: "30 - 45 Mins",
            recovery: "None",
            type: "Medical Trichology Consult",
            results: "Stops active shedding within 4 weeks, improves hair shaft thickness, and promotes follicle vitality."
        },
        prp: {
            title: "PRP Therapy",
            category: "Trichology & Hair",
            image: "./assets/images/service_hair.png",
            description: "Platelet-Rich Plasma (PRP) therapy utilizes the healing factors present in your own blood. We extract and concentrate growth factors, injecting them directly into the scalp or facial skin to stimulate organic cell repair and fast hair regrowth.",
            duration: "45 - 60 Mins",
            recovery: "1 Day (Slight scalp soreness)",
            type: "Autologous Growth Factors",
            results: "Substantial increase in hair follicle density, visible hair volume restoration, and radiant skin rejuvenation."
        },
        laser: {
            title: "Laser Hair Removal",
            category: "Aesthetic Laser",
            image: "./assets/images/service_laser.png",
            description: "Get rid of painful waxing and razor bumps. Our US-FDA approved Triple Wavelength Diode laser gently and painlessly destroys hair roots at the growth stage, ensuring smooth, hair-free skin across all skin tones.",
            duration: "15 - 45 Mins",
            recovery: "None",
            type: "Triple Wavelength Diode Laser",
            results: "Permanent reduction of 80-90% hair growth over 6-8 sessions, with smoother skin and no ingrown hair."
        },
        allergy: {
            title: "Skin Allergy Treatment",
            category: "Clinical Skincare",
            image: "./assets/images/service_skin.png",
            description: "Chronic itching, hives, eczema, and psoriasis are diagnosed down to the root trigger. Dr. Priya designs targeted antihistamine, topical barrier replacement, and lifestyle modification plans to rebuild skin immunity.",
            duration: "30 Mins",
            recovery: "None",
            type: "Clinical Immunology & Topical",
            results: "Immediate itch relief, rapid healing of red eczema patches, and long-term control over autoimmune flare-ups."
        },
        antiaging: {
            title: "Anti-Aging Treatment",
            category: "Anti-Aging & Injectables",
            image: "./assets/images/service_antiaging.png",
            description: "Restore your youthful contours naturally. We utilize medical Botox to relax dynamic expression wrinkles, Dermal Fillers to restore volume to cheeks and lips, and High-Intensity Focused Ultrasound (HIFU) for non-surgical face lifting.",
            duration: "45 - 75 Mins",
            recovery: "None (Minor swelling for 1 day)",
            type: "Botox, Fillers, & HIFU Lifting",
            results: "Softened expression lines, restored youthful cheek contours, lifted jawline, and tightened skin."
        },
        chemicalpeel: {
            title: "Chemical Peel",
            category: "Clinical Skincare",
            image: "./assets/images/service_skin.png",
            description: "Gently strip away dull dead skin layers and reveal the radiant skin underneath. We apply medical-grade fruit acid complexes (Glycolic, Salicylic, and Yellow Peels) calibrated to your skin sensitivity to target tanning and dark spots.",
            duration: "30 Mins",
            recovery: "1 - 2 Days (Mild dry flaking)",
            type: "Clinical Acid Exfoliation",
            results: "Instantly brighter complexion, faded sun tan, lightened superficial pigmentation, and smoother skin texture."
        },
        brightening: {
            title: "Skin Brightening",
            category: "Clinical Skincare",
            image: "./assets/images/service_skin.png",
            description: "Dull, fatigued, or uneven skin is restored using glutathione antioxidants, microdermabrasion, and skin toning lasers. This combined protocol regulates melanin synthesis to give you a long-lasting, healthy glow.",
            duration: "45 - 60 Mins",
            recovery: "None",
            type: "Laser Toning & Antioxidants",
            results: "Brighter skin tone, faded dark patches, cleared sun spots, and an even complexion."
        },
        moles: {
            title: "Mole & Wart Removal",
            category: "Clinical Skincare",
            image: "./assets/images/service_skin.png",
            description: "Remove unwanted warts, skin tags, moles, and other benign skin growths safely. Under local anesthesia, we use advanced Radiofrequency (RF) cauterization to cleanly remove the growth without scarring.",
            duration: "15 - 30 Mins",
            recovery: "3 - 5 Days (Tiny scab falls off)",
            type: "Radiofrequency Cauterization",
            results: "Immediate, complete removal of moles or warts with zero scarring and clean, healthy skin healing."
        }
    };

    const serviceModal = document.getElementById('serviceDetailsModal');
    const serviceClose = document.getElementById('serviceModalClose');
    const serviceCards = document.querySelectorAll('.service-card');

    if (serviceModal && serviceClose) {
        const openServiceModal = (serviceId) => {
            const data = serviceDetailsData[serviceId];
            if (!data) return;

            document.getElementById('serviceModalImg').src = data.image;
            document.getElementById('serviceModalBadge').textContent = data.category;
            document.getElementById('serviceModalTitle').textContent = data.title;
            document.getElementById('serviceModalDesc').textContent = data.description;
            document.getElementById('serviceModalDuration').textContent = data.duration;
            document.getElementById('serviceModalRecovery').textContent = data.recovery;
            document.getElementById('serviceModalType').textContent = data.type;
            document.getElementById('serviceModalResults').textContent = data.results;

            // Store current selected service name on the modal booking button to link it
            document.getElementById('btnBookFromServiceModal').setAttribute('data-target-treatment', data.title);

            serviceModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        };

        // Open modal when clicking the card
        serviceCards.forEach(card => {
            card.addEventListener('click', () => {
                const serviceId = card.getAttribute('data-service');
                openServiceModal(serviceId);
            });
        });

        // Close service modal
        const closeServiceModal = () => {
            serviceModal.classList.remove('active');
            document.body.style.overflow = '';
        };

        serviceClose.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent re-triggering parent card click
            closeServiceModal();
        });

        serviceModal.addEventListener('click', (e) => {
            if (e.target === serviceModal) {
                closeServiceModal();
            }
        });

        // Hook up the Booking redirect button inside the modal
        const modalBookBtn = document.getElementById('btnBookFromServiceModal');
        if (modalBookBtn) {
            modalBookBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const targetTreatment = modalBookBtn.getAttribute('data-target-treatment');
                
                // Close Modal
                closeServiceModal();

                // Select the treatment in the booking form dropdown
                const treatmentSelect = document.getElementById('treatmentType');
                if (treatmentSelect) {
                    treatmentSelect.value = targetTreatment;
                }

                // Smooth scroll to the form
                const bookingSection = document.getElementById('book-appointment');
                if (bookingSection) {
                    bookingSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }
    }

    // 5c. Services Carousel Navigation Scroll Logic
    const servicesGrid = document.getElementById('servicesGrid');
    const servicesPrevBtn = document.getElementById('servicesPrevBtn');
    const servicesNextBtn = document.getElementById('servicesNextBtn');

    if (servicesGrid && servicesPrevBtn && servicesNextBtn) {
        const getScrollAmount = () => {
            const card = servicesGrid.querySelector('.service-card');
            if (!card) return 352; // Fallback: card width (320px) + gap (32px)
            const style = window.getComputedStyle(card);
            const cardWidth = card.offsetWidth;
            const cardMarginRight = parseInt(style.marginRight) || 0;
            const cardMarginLeft = parseInt(style.marginLeft) || 0;
            return cardWidth + cardMarginRight + cardMarginLeft + 32; // Card width + margins + gap
        };

        servicesNextBtn.addEventListener('click', () => {
            servicesGrid.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
        });

        servicesPrevBtn.addEventListener('click', () => {
            servicesGrid.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
        });
    }

    // 6. Appointment Booking Form Validation & Submission
    const appointmentForm = document.getElementById('appointmentForm');
    const successModal = document.getElementById('bookingSuccessModal');
    const closeModalBtn = document.getElementById('closeModalBtn');

    // Setup minimum date selector to today's date
    const dateInput = document.getElementById('preferredDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }

    if (appointmentForm && successModal && closeModalBtn) {
        appointmentForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear errors
            const errorMsgs = document.querySelectorAll('.error-msg');
            errorMsgs.forEach(msg => msg.classList.remove('active'));

            const fields = {
                name: document.getElementById('fullName'),
                phone: document.getElementById('phoneNumber'),
                email: document.getElementById('emailAddress'),
                treatment: document.getElementById('treatmentType'),
                date: document.getElementById('preferredDate')
            };

            let isValid = true;

            // Name validation
            if (!fields.name.value.trim()) {
                document.getElementById('nameError').classList.add('active');
                isValid = false;
            }

            // Phone validation (10 digits)
            const phonePattern = /^[6-9]\d{9}$/;
            if (!phonePattern.test(fields.phone.value.trim())) {
                document.getElementById('phoneError').classList.add('active');
                isValid = false;
            }

            // Email validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(fields.email.value.trim())) {
                document.getElementById('emailError').classList.add('active');
                isValid = false;
            }

            // Treatment validation
            if (!fields.treatment.value) {
                document.getElementById('treatmentError').classList.add('active');
                isValid = false;
            }

            // Date validation
            if (!fields.date.value) {
                document.getElementById('dateError').classList.add('active');
                isValid = false;
            }

            if (isValid) {
                // Populate success modal
                document.getElementById('modalPatientName').textContent = fields.name.value.trim();
                document.getElementById('modalTreatment').textContent = fields.treatment.value;
                
                // Format date for display
                const selectedDate = new Date(fields.date.value);
                const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
                document.getElementById('modalDate').textContent = selectedDate.toLocaleDateString('en-US', options);
                
                document.getElementById('modalPhone').textContent = fields.phone.value.trim();

                // Open modal
                successModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });

        // Close Success Modal
        closeModalBtn.addEventListener('click', () => {
            successModal.classList.remove('active');
            document.body.style.overflow = '';
            appointmentForm.reset(); // Reset fields
        });

        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
                document.body.style.overflow = '';
                appointmentForm.reset();
            }
        });
    }
});
