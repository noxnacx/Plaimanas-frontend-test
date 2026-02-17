document.addEventListener("DOMContentLoaded", () => {
    
    const mobileMenuOverlay = document.getElementById("mobile-menu-overlay");

    // ==========================================
    // Language Dropdown Toggle
    // ==========================================
    const langToggleBtn = document.getElementById("lang-toggle-btn");
    const langMenu = document.getElementById("lang-menu");

    if (langToggleBtn) {
        langToggleBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            langMenu.classList.toggle("show");
        });
    }

    window.addEventListener("click", () => {
        if (langMenu && langMenu.classList.contains("show")) {
            langMenu.classList.remove("show");
        }
    });

    // ==========================================
    // Logo Hide Logic (Editorial Hover)
    // ==========================================
    const editorialTrigger = document.getElementById("editorial-trigger");
    
    if (editorialTrigger) {
        editorialTrigger.addEventListener("mouseenter", () => {
            document.body.classList.add("menu-active");
        });
        editorialTrigger.addEventListener("mouseleave", () => {
            document.body.classList.remove("menu-active");
        });
    }

    // ==========================================
    // Mobile Menu Toggle
    // ==========================================
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener("click", () => {
            mobileMenuBtn.classList.toggle("open");
            mobileMenuOverlay.classList.toggle("open");
            document.body.classList.toggle("menu-open");
        });
    }

    // ==========================================
    // Mobile Sub-menu Toggle
    // ==========================================
    const mobileEditorialBtn = document.getElementById("mobile-editorial-btn");
    const mobileEditorialMenu = document.getElementById("mobile-editorial-menu");

    if (mobileEditorialBtn) {
        mobileEditorialBtn.addEventListener("click", (e) => {
            e.preventDefault();
            mobileEditorialMenu.classList.toggle("open-mobile");
        });
    }

    // ==========================================
    // FAQ Logic
    // ==========================================
    const openFirstAccordion = (group) => {
        const allItems = group.querySelectorAll(".accordion-item");
        
        allItems.forEach(item => {
            item.classList.remove("active");
            const content = item.querySelector('.accordion-content');
            if (content) content.style.maxHeight = null;
        });

        const firstItem = allItems[0];
        if (firstItem) {
            firstItem.classList.add("active");
            const firstContent = firstItem.querySelector('.accordion-content');
            if (firstContent) {
                setTimeout(() => {
                    firstContent.style.maxHeight = firstContent.scrollHeight + "px";
                }, 20);
            }
        }
    };

    // Tab Switching
    const tabBtns = document.querySelectorAll(".tab-btn");
    const faqGroups = document.querySelectorAll(".faq-group");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", function() {
            tabBtns.forEach(t => t.classList.remove("active"));
            this.classList.add("active");

            faqGroups.forEach(group => {
                group.classList.remove("active");
                group.style.display = "none"; 
            });

            const targetId = this.getAttribute("data-target");
            const targetGroup = document.getElementById(targetId);
            
            if (targetGroup) {
                targetGroup.style.display = "block";
                setTimeout(() => targetGroup.classList.add("active"), 10);
                openFirstAccordion(targetGroup);
            }
        });
    });

    const initialActiveGroup = document.querySelector(".faq-group.active");
    if (initialActiveGroup) {
        setTimeout(() => {
            openFirstAccordion(initialActiveGroup);
        }, 100); 
    }

    // Accordion Expand/Collapse
    const accordionHeaders = document.querySelectorAll(".accordion-header");
    
    accordionHeaders.forEach(header => {
        header.addEventListener("click", function() {
            const item = this.parentElement;
            const content = this.nextElementSibling;
            const group = item.closest('.faq-group');
            
            group.querySelectorAll(".accordion-item").forEach(el => {
                if (el !== item) {
                    el.classList.remove("active");
                    el.querySelector('.accordion-content').style.maxHeight = null;
                }
            });
            
            item.classList.toggle("active");
            
            if (item.classList.contains("active")) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
        });
    });

    // ==========================================
    // Back to Top Button
    // ==========================================
    const backToTopBtn = document.getElementById("back-to-top");
    
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});