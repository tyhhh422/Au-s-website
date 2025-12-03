document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------
    // I. 动态粒子背景 (Canvas 实现)
    // ----------------------------------------------------
    const canvas = document.createElement('canvas');
    const particleBg = document.getElementById('particle-bg');
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    const particleCount = 70; // 粒子数量

    // 设置 Canvas 尺寸
    function setCanvasSize() {
        canvas.width = particleBg.clientWidth;
        canvas.height = particleBg.clientHeight;
    }
    setCanvasSize();
    particleBg.appendChild(canvas);

    // 粒子构造函数
    class Particle {
        constructor(x, y) {
            this.x = x || Math.random() * canvas.width;
            this.y = y || Math.random() * canvas.height;
            this.radius = Math.random() * 2 + 1; // 1 到 3
            this.vx = Math.random() * 1 - 0.5; // -0.5 到 0.5
            this.vy = Math.random() * 1 - 0.5;
            this.color = '#00FFFF'; // 霓虹蓝
            this.opacity = Math.random() * 0.5 + 0.1; // 0.1 到 0.6
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            // 粒子出界处理 (反弹)
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 255, 255, ${this.opacity})`;
            ctx.shadowColor = this.color;
            ctx.shadowBlur = 5;
            ctx.fill();
        }
    }

    // 初始化粒子
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    // 连接粒子
    function connectParticles() {
        let maxDistance = 120; // 连接的最大距离
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                let p1 = particles[i];
                let p2 = particles[j];
                let distance = Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));

                if (distance < maxDistance) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(0, 255, 255, ${1 - distance / maxDistance})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            }
        }
    }

    // 动画循环
    function animateParticles() {
        requestAnimationFrame(animateParticles);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        connectParticles();

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
        }
    }

    // 窗口大小变化时重设 Canvas 尺寸
    window.addEventListener('resize', () => {
        setCanvasSize();
        // 重置粒子位置或重新生成
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    });

    animateParticles();


    // ----------------------------------------------------
    // II. 核心交互 (打字机 & 平滑滚动)
    // ----------------------------------------------------
    
    // 平滑滚动逻辑 (与之前相同)
    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - document.querySelector('.header').offsetHeight, 
                    behavior: 'smooth'
                });
            }
        });
    });

    // 打字机效果逻辑 (与之前相同)
    function typewriterEffect(element, text, delay = 100) {
        let i = 0;
        element.textContent = '';
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, delay);
            }
        }
        type();
    }

    const heroTitle = document.querySelector('.type-effect');
    if (heroTitle) {
        const textToType = heroTitle.getAttribute('data-text');
        setTimeout(() => {
            typewriterEffect(heroTitle, textToType, 90);
        }, 500);
    }

    // ----------------------------------------------------
    // III. 技能栈笔记交互
    // ----------------------------------------------------

    const skillNotes = {
        "HTML/CSS/JS": {
            title: "前端三核：性能与交互的基石",
            body: "精通语义化 HTML5, 响应式布局 (Flexbox/Grid), CSS 动画 (Keyframes) 和原生 JavaScript (ES6+)。\n\n核心关注点：性能优化 (Lighthouse), 浏览器兼容性, Webpack/Vite 模块化打包。"
        },
        "React/Vue": {
            title: "框架驱动：构建复杂的单页应用 (SPA)",
            body: "React：熟悉 Hooks, Context API, Redux/Zustand 状态管理。掌握组件生命周期和性能调优。\n\nVue：熟悉 Vue 3 Composition API, Vue Router, Vuex 状态管理。擅长快速原型开发。"
        },
        "Node.js/Express": {
            title: "后端与全栈：服务器端逻辑",
            body: "熟悉 Node.js 异步编程和事件循环。使用 Express 或 Koa 框架构建 RESTful APIs。\n\n核心能力：中间件开发, 认证与授权 (JWT), 性能监控。"
        },
        "MongoDB/SQL": {
            title: "数据工程：持久化与查询",
            body: "MongoDB (NoSQL)：灵活的数据建模，聚合管道操作，索引优化。\n\nSQL (PostgreSQL/MySQL)：复杂查询编写 (JOINs, Subqueries), 事务管理，数据库设计范式。"
        },
        "UI/UX Design": {
            title: "用户体验：从想法到像素",
            body: "熟练使用 Figma/Sketch 进行高保真原型设计。\n\n关注点：信息架构 (IA), 可访问性 (A11y), 跨设备的用户流程设计。将设计思维融入开发过程。"
        }
        // 您可以根据您的实际技能添加更多条目
    };

    const modal = document.getElementById('noteModal');
    const closeBtn = document.querySelector('.close-btn');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const skillItems = document.querySelectorAll('.skill-item');

    // 绑定点击事件
    skillItems.forEach(item => {
        item.addEventListener('click', () => {
            const skillName = item.textContent.trim();
            const note = skillNotes[skillName];

            if (note) {
                modalTitle.textContent = note.title;
                modalBody.textContent = note.body;
                modal.style.display = 'block'; // 显示弹窗
            } else {
                alert(`暂无 ${skillName} 的笔记档案。`);
            }
        });
    });

    // 关闭弹窗事件 (点击 'x' 或背景)
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // 按 ESC 键关闭弹窗
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    });
});

const flipCards = document.querySelectorAll('.flip-card');

flipCards.forEach(card => {
    card.addEventListener('click', () => {
        // 切换 .is-flipped 类名来触发 CSS 3D 动画
        card.classList.toggle('is-flipped');
    });
});

// ... (结束 document.addEventListener('DOMContentLoaded', ...) )