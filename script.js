// 平滑滚动
function smoothScroll() {
    const navLinks = document.querySelectorAll('.nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 20,
                behavior: 'smooth'
            });
        });
    });
}

// 导航栏高亮
function highlightNav() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav a');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// 滚动动画
function scrollAnimation() {
    const elements = document.querySelectorAll('.skill-card, .project-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        element.style.opacity = 0;
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// 响应式导航
function responsiveNav() {
    const nav = document.querySelector('.nav');
    const navToggle = document.createElement('button');
    navToggle.classList.add('nav-toggle');
    navToggle.innerHTML = '<i class="fas fa-bars"></i>';
    
    nav.parentNode.insertBefore(navToggle, nav);
    
    navToggle.addEventListener('click', function() {
        nav.classList.toggle('active');
        if (nav.classList.contains('active')) {
            navToggle.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            navToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
}

// 初始化所有功能
function init() {
    smoothScroll();
    highlightNav();
    scrollAnimation();
    responsiveNav();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);

// 添加导航栏激活状态的样式
const style = document.createElement('style');
style.textContent = `
    .nav a.active {
        font-weight: bold;
    }
    
    .nav a.active::after {
        width: 100%;
    }
    
    .nav-toggle {
        display: none;
        background: none;
        border: none;
        font-size: 1.5rem;
        color: white;
        cursor: pointer;
        margin-top: 20px;
    }
    
    @media (max-width: 768px) {
        .nav-toggle {
            display: block;
        }
        
        .nav {
            display: none;
            width: 100%;
        }
        
        .nav.active {
            display: block;
        }
        
        .nav ul {
            flex-direction: column;
            gap: 15px;
        }
    }
`;
document.head.appendChild(style);