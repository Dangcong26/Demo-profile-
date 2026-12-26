// =========================================================
// Portfolio — Đặng Danh Công (VNU-UET)
// Tương tác thuần JavaScript (Vanilla JS)
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Tự động cập nhật tuổi theo ngày sinh 26/10/2006 và năm hiện tại
  const calculateAge = (day, month, year) => {
    const today = new Date();
    let age = today.getFullYear() - year;
    const hasBirthdayPassed =
      today.getMonth() + 1 > month ||
      (today.getMonth() + 1 === month && today.getDate() >= day);
    if (!hasBirthdayPassed) age -= 1;
    return age;
  };

  const age = calculateAge(26, 10, 2006);
  const heroAgeEl = document.getElementById('heroAge');
  const aboutAgeEl = document.getElementById('aboutAge');
  const currentYearEl = document.getElementById('currentYear');

  if (heroAgeEl) heroAgeEl.textContent = `${age} tuổi (26/10/2006)`;
  if (aboutAgeEl) aboutAgeEl.textContent = `${age} tuổi`;
  if (currentYearEl) currentYearEl.textContent = String(new Date().getFullYear());

  // 2. Header scroll shadow & Mobile Menu Drawer
  const header = document.getElementById('header');
  const nav = document.getElementById('nav');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  const handleHeaderScroll = () => {
    if (window.scrollY > 12) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  handleHeaderScroll();
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  const closeMenu = () => {
    nav.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Mở menu điều hướng');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      closeModal();
    }
  });

  // 3. Highlight active navigation link khi cuộn
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('active', matches);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );
  sections.forEach((section) => sectionObserver.observe(section));

  // 4. Reveal animation + GPA Ring & Skill Bars animation
  const animateGpaRing = (ring) => {
    const gpa = parseFloat(ring.dataset.gpa || '3.3');
    const max = parseFloat(ring.dataset.max || '4.0');
    const radius = ring.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;
    const ratio = Math.min(Math.max(gpa / max, 0), 1);
    ring.style.strokeDasharray = `${circumference}`;
    ring.style.strokeDashoffset = `${circumference * (1 - ratio)}`;
  };

  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');

        const ring = entry.target.querySelector('#gpaRing');
        if (ring) animateGpaRing(ring);

        entry.target.querySelectorAll('.bar-fill').forEach((bar) => {
          bar.style.width = bar.dataset.width || '0%';
        });

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: '0px 0px -40px 0px' }
  );
  revealElements.forEach((el) => revealObserver.observe(el));

  // 5. Lọc dự án theo danh mục
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      projectCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !matches);
      });
    });
  });

  // 6. Modal chi tiết dự án (dữ liệu mẫu dễ chỉnh sửa)
  const projectDetails = {
    portfolio: {
      badge: 'Web · Mẫu',
      title: 'Trang Portfolio Cá Nhân',
      desc: 'Trang web giới thiệu bản thân theo phong cách tối giản, tông xanh navy và trắng. Tập trung vào cấu trúc rõ ràng, tốc độ tải nhanh và trải nghiệm mượt mà trên cả máy tính lẫn điện thoại.',
      highlights: [
        'Hoàn toàn bằng HTML5, CSS3 và JavaScript thuần (không phụ thuộc thư viện nặng).',
        'Tương thích đa kích thước màn hình với menu điều hướng di động mượt mà.',
        'Hiệu ứng hiển thị khi cuộn, vòng tròn tiến độ GPA 3.3/4.0 và bộ lọc dự án.',
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript'],
    },
    'student-manager': {
      badge: 'Học thuật · Mẫu',
      title: 'Quản Lý Sinh Viên & Điểm Số',
      desc: 'Dự án mẫu phục vụ môn Lập trình hướng đối tượng và Cấu trúc dữ liệu: quản lý danh sách sinh viên, điểm thành phần và thống kê GPA theo thang 4.0.',
      highlights: [
        'Tổ chức mã nguồn rõ ràng theo hướng đối tượng (Class, Encapsulation).',
        'Hỗ trợ tìm kiếm, sắp xếp theo tên hoặc GPA nhanh chóng.',
        'Đọc / ghi dữ liệu bền vững bằng tệp tin.',
      ],
      tech: ['C++', 'OOP', 'File I/O'],
    },
    'task-tracker': {
      badge: 'Công cụ · Mẫu',
      title: 'Ứng Dụng Quản Lý Công Việc',
      desc: 'Ứng dụng web nhẹ giúp lập kế hoạch học tập hằng ngày, theo dõi hạn nộp bài và đánh dấu tiến độ trực tiếp trên trình duyệt.',
      highlights: [
        'Thêm, sửa, xóa và lọc nhiệm vụ theo trạng thái hoàn thành.',
        'Lưu dữ liệu cục bộ bằng LocalStorage để không mất khi tải lại trang.',
        'Giao diện sạch sẽ, ưu tiên thao tác nhanh trên điện thoại.',
      ],
      tech: ['JavaScript', 'LocalStorage', 'Responsive UI'],
    },
  };

  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTech = document.getElementById('modalTech');

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  const openModal = (key) => {
    const data = projectDetails[key];
    if (!data || !modal) return;

    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;

    modalHighlights.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTech.innerHTML = '';
    data.tech.forEach((item) => {
      const span = document.createElement('span');
      span.textContent = item;
      modalTech.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  };

  document.querySelectorAll('.project-link[data-project]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.project));
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // 7. Toast notification
  const toast = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  };

  // 8. Sao chép email nhanh
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailValue = document.getElementById('emailValue');

  if (copyEmailBtn && emailValue) {
    copyEmailBtn.addEventListener('click', async () => {
      const text = emailValue.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        showToast('Đã sao chép địa chỉ email.');
      } catch {
        const range = document.createRange();
        range.selectNodeContents(emailValue);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        showToast('Hãy nhấn Ctrl+C để sao chép email.');
      }
    });
  }

  // 9. Kiểm tra hợp lệ biểu mẫu liên hệ
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const nameInput = document.getElementById('senderName');
    const emailInput = document.getElementById('senderEmail');
    const msgInput = document.getElementById('senderMessage');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const msgError = document.getElementById('messageError');

    const setError = (input, errorEl, message) => {
      input.classList.toggle('invalid', Boolean(message));
      errorEl.textContent = message;
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      if (nameInput.value.trim().length < 2) {
        setError(nameInput, nameError, 'Vui lòng nhập họ và tên hợp lệ.');
        valid = false;
      } else {
        setError(nameInput, nameError, '');
      }

      if (!emailRegex.test(emailInput.value.trim())) {
        setError(emailInput, emailError, 'Vui lòng nhập địa chỉ email hợp lệ.');
        valid = false;
      } else {
        setError(emailInput, emailError, '');
      }

      if (msgInput.value.trim().length < 10) {
        setError(msgInput, msgError, 'Nội dung cần tối thiểu 10 ký tự.');
        valid = false;
      } else {
        setError(msgInput, msgError, '');
      }

      if (!valid) return;

      contactForm.reset();
      showToast('Cảm ơn bạn! Tin nhắn đã được kiểm tra hợp lệ (chế độ demo).');
    });
  }
});
