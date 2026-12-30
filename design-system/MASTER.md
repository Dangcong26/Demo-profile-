# CongHai Portfolio — Design System (`MASTER.md`)

> **Trạng thái:** Giai đoạn 1 — Audit & Design System (chưa chỉnh sửa mã nguồn)  
> **Dự án:** Personal Portfolio Website — Đặng Danh Công (`CongHai`)  
> **Stack giữ nguyên:** React 19 · TypeScript 5.7 · Vite 6 · Tailwind CSS v4 · Framer Motion 12 · Lucide React  
> **Cơ sở nghiên cứu:** UI UX Pro Max (`Dark Mode (OLED)` + `Bento Box Grid` + `Vietnamese Friendly` Typography + WCAG 2.1 AA/AAA checks)  
> **Cập nhật:** 2026-12-30

---

## 1. Triết lý thiết kế & Lý do lựa chọn

Sản phẩm hướng tới **Modern Developer Portfolio** cho sinh viên Khoa học máy tính (VNU-UET) theo đuổi **Software Development, AI & Machine Learning**:

1. **Tối giản có chiều sâu (High-Craft Minimalism):** Giảm hiệu ứng trang trí dư thừa để nội dung dự án, kỹ năng và câu chuyện cá nhân nổi bật trước.
2. **Dark Navy làm mặc định (adapted từ UI UX Pro Max `Dark Mode (OLED)`):** Thay vì đen tuyền `#000000` gây chói chữ trắng khi đọc lâu hoặc dùng accent xanh lá `#22C55E` mặc định của dataset *Developer Tool*, hệ thống giữ đúng định hướng thương hiệu **Midnight Navy (`#070B14` / `#0D1424`) + Electric/Sky Blue (`#2563EB` / `#38BDF8`)**. Nền navy sâu tạo cảm giác kỹ thuật, đáng tin cậy và đồng bộ hoàn toàn với 4 hình minh họa AI/ML hiện có.
3. **Bento Grid có chủ đích (từ UI UX Pro Max `Bento Box Grid`):** Thay thế các lưới đều 2×2 / 3×1 lặp lại bằng bố cục tile đa kích thước (12-col grid) cho `About`, `Skills`, `Projects` và `Interests`, tạo trọng tâm thị giác rõ ràng (visual anchor) mà không rối mắt.
4. **Font tiếng Việt chuẩn xác (`Be Vietnam Pro` + `JetBrains Mono`):** UI UX Pro Max xác nhận `Be Vietnam Pro` (Google Fonts rank #105) hỗ trợ đầy đủ subset `vietnamese`, giải quyết triệt để vấn đề dấu tiếng Việt (`Đặng Danh Công`, `ư`, `ơ`, `ắ`, `ệ`) bị lệch font fallback như `Space Grotesk` hiện tại. `JetBrains Mono` đảm nhiệm code tag, eyebrow, metadata và nhãn kỹ thuật — giữ đúng chất developer.
5. **Glassmorphism tiết chế:** Chỉ dùng kính mờ (`backdrop-filter`) cho các lớp nổi thực sự (`Navbar` khi cuộn, `Modal` header/close button, `Floating chips` ở Hero) để tránh nặng GPU khi cuộn và giữ sự phân tầng rõ rệt giữa mặt phẳng nội dung và lớp điều hướng.

---

## 2. Bảng màu (Semantic Color Tokens)

Tất cả màu giao diện **bắt buộc** dùng CSS Custom Properties (không hardcode hex hay class dark-only như `text-amber-300`, `bg-cyan-500/10` trong component).

### 2.1 Dark Theme (Mặc định — `.dark`)

| Nhóm | Token | Hex / Value | Mục đích |
|------|-------|-------------|----------|
| **Canvas** | `--bg-canvas` | `#070B14` | Nền trang chính (Midnight Navy) |
| **Section Alt** | `--bg-subtle` | `#0A1020` | Nền band xen kẽ để tạo nhịp cuộn |
| **Surface** | `--bg-surface` | `#0D1424` | Mặt thẻ (Card) chính, không blur |
| **Surface Elevated** | `--bg-elevated` | `#131C31` | Card nổi, hover surface, modal body |
| **Glass Surface** | `--bg-glass` | `rgba(13, 20, 36, 0.78)` | Chỉ cho Navbar khi cuộn & overlay chips |
| **Text Primary** | `--text-primary` | `#F8FAFC` | Tiêu đề, chữ nhấn mạnh chính |
| **Text Secondary** | `--text-secondary` | `#CBD5E1` | Nội dung đoạn văn, mô tả card |
| **Text Muted** | `--text-muted` | `#94A3B8` | Metadata, caption, ngày tháng |
| **Brand Primary** | `--accent-primary` | `#2563EB` | Nền nút CTA chính (chữ trắng `#FFFFFF`) |
| **Brand Primary Hover** | `--accent-primary-hover` | `#1D4ED8` | Hover nút CTA chính |
| **Accent Link / Glow** | `--accent-blue` | `#60A5FA` | Link/icon xanh sáng trên nền tối |
| **Accent Secondary** | `--accent-cyan` | `#38BDF8` | Điểm nhấn phụ, active dot, focus ring |
| **Accent Soft (Support)** | `--accent-indigo` | `#818CF8` | Dùng rất tiết chế (10%) cho nhóm AI/ML |
| **Border Hairline** | `--border-subtle` | `#1E293B` | Viền phân cách trang trí giữa các thẻ |
| **Border Interactive** | `--border-control` | `#64748B` | Viền input, button outline (đạt `3:1` non-text) |
| **Border Active** | `--border-accent` | `rgba(56, 189, 248, 0.45)` | Viền thẻ khi hover/selected |
| **Focus Ring** | `--ring-focus` | `#38BDF8` | Outline focus bàn phím (`2px` + offset `2px`) |
| **Badge BG / Text** | `--badge-bg` / `--badge-text` | `#1E3A8A` / `#93C5FD` | Chip/tag cần độ tương phản cao |
| **Success** | `--status-success` | `#4ADE80` | Trạng thái gửi thành công |
| **Warning** | `--status-warning` | `#FBBF24` | Trạng thái cảnh báo chưa cấu hình backend |
| **Danger** | `--status-danger` | `#F87171` | Lỗi validation / gửi thất bại |

### 2.2 Light Theme (`.light`)

| Nhóm | Token | Hex / Value | Mục đích |
|------|-------|-------------|----------|
| **Canvas** | `--bg-canvas` | `#F8FAFC` | Nền trang chính |
| **Section Alt** | `--bg-subtle` | `#F1F5F9` | Nền band xen kẽ |
| **Surface** | `--bg-surface` | `#FFFFFF` | Mặt thẻ (Card) chính |
| **Surface Elevated** | `--bg-elevated` | `#FFFFFF` | Modal, popover, floating chips |
| **Glass Surface** | `--bg-glass` | `rgba(255, 255, 255, 0.86)` | Navbar khi cuộn |
| **Text Primary** | `--text-primary` | `#0F172A` | Tiêu đề, chữ nhấn mạnh |
| **Text Secondary** | `--text-secondary` | `#334155` | Nội dung đoạn văn |
| **Text Muted** | `--text-muted` | `#475569` | Metadata, caption |
| **Brand Primary** | `--accent-primary` | `#1D4ED8` | Nền nút CTA chính |
| **Brand Primary Hover** | `--accent-primary-hover` | `#1E40AF` | Hover nút CTA chính |
| **Accent Link / Glow** | `--accent-blue` | `#1D4ED8` | Link/icon xanh chính |
| **Accent Secondary** | `--accent-cyan` | `#0369A1` | Điểm nhấn phụ đạt chuẩn AA trên nền sáng |
| **Accent Soft (Support)** | `--accent-indigo` | `#4338CA` | Điểm nhấn phụ cho nhóm AI/ML |
| **Border Hairline** | `--border-subtle` | `#E2E8F0` | Viền phân cách card |
| **Border Interactive** | `--border-control` | `#64748B` | Viền input, button outline |
| **Border Active** | `--border-accent` | `rgba(29, 78, 216, 0.42)` | Viền thẻ khi hover/selected |
| **Focus Ring** | `--ring-focus` | `#1D4ED8` | Outline focus bàn phím |
| **Badge BG / Text** | `--badge-bg` / `--badge-text` | `#DBEAFE` / `#1E40AF` | Chip/tag nền sáng |
| **Success** | `--status-success` | `#15803D` | Gửi thành công |
| **Warning** | `--status-warning` | `#B45309` | Cảnh báo |
| **Danger** | `--status-danger` | `#B91C1C` | Lỗi |

### 2.3 Bảng kiểm chứng độ tương phản WCAG 2.1

| Cặp màu | Dark Mode | Light Mode | Chuẩn tối thiểu | Kết quả |
|---------|-----------|------------|-----------------|---------|
| Primary Text / Surface | **17.57:1** (`#F8FAFC`/`#0D1424`) | **17.06:1** (`#0F172A`/`#F8FAFC`) | ≥ 4.5:1 (AA) / 7:1 (AAA) | **PASS AAA** |
| Secondary Text / Surface | **12.38:1** (`#CBD5E1`/`#0D1424`) | **10.35:1** (`#334155`/`#FFFFFF`) | ≥ 4.5:1 (AA) | **PASS AAA** |
| Muted Text / Surface | **7.17:1** (`#94A3B8`/`#0D1424`) | **7.58:1** (`#475569`/`#FFFFFF`) | ≥ 4.5:1 (AA) | **PASS AAA** |
| CTA Text / Primary CTA BG | **5.17:1** (`#FFFFFF`/`#2563EB`) | **6.70:1** (`#FFFFFF`/`#1D4ED8`) | ≥ 4.5:1 (AA) | **PASS AA** |
| Accent Link / Surface | **7.23:1** (`#60A5FA`/`#0D1424`) | **6.70:1** (`#1D4ED8`/`#FFFFFF`) | ≥ 4.5:1 (AA) | **PASS AA** |
| Accent Cyan / Surface | **8.58:1** (`#38BDF8`/`#0D1424`) | **5.93:1** (`#0369A1`/`#FFFFFF`) | ≥ 4.5:1 (AA) | **PASS AA** |
| Badge Text / Badge BG | **5.74:1** (`#93C5FD`/`#1E3A8A`) | **7.15:1** (`#1E40AF`/`#DBEAFE`) | ≥ 4.5:1 (AA) | **PASS AA** |
| Interactive Control Border | **3.86:1** (`#64748B`/`#0D1424`) | **4.76:1** (`#64748B`/`#FFFFFF`) | ≥ 3.0:1 (WCAG 1.4.11) | **PASS** |
| Focus Ring / Surface | **8.58:1** (`#38BDF8`/`#0D1424`) | **6.70:1** (`#1D4ED8`/`#FFFFFF`) | ≥ 3.0:1 | **PASS** |
| Success / Warning / Danger | **10.55 / 11.01 / 6.64:1** | **5.02 / 5.02 / 6.47:1** | ≥ 4.5:1 (AA) | **PASS AA** |

> **Quy tắc cấm (Anti-pattern):** Không đặt chữ trắng `#FFFFFF` lên nền gradient sáng đi qua cyan (`#22D3EE` chỉ đạt `1.81:1`). Gradient chỉ dùng cho **viền accent, thanh nhấn nhỏ, text display kích thước lớn (`≥ 32px`), hoặc nền blur mờ**.

---

## 3. Typography & Font Pairing

### 3.1 Font Families
- **Display & Heading:** `'Be Vietnam Pro', system-ui, -apple-system, sans-serif` (subset: `latin`, `latin-ext`, `vietnamese`; weights: `500, 600, 700`).
- **Body & UI:** `'Be Vietnam Pro', system-ui, -apple-system, sans-serif` (weights: `400, 500, 600`). *(Dùng chung 1 họ sans-serif hiện đại giúp tối ưu dung lượng tải, tốc độ FCP và đảm bảo dấu tiếng Việt đồng bộ tuyệt đối.)*
- **Code / Eyebrow / Metadata:** `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace` (weights: `400, 500, 600`).

**Google Fonts Import:**
```html
<link
  href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
  rel="stylesheet"
/>
```

### 3.2 Thang kích thước chữ (Type Scale)

| Vai trò | Size (`clamp` / rem) | Weight | Line-height | Letter-spacing | Font |
|---------|----------------------|--------|-------------|----------------|------|
| **Hero Display (`h1`)** | `clamp(2.5rem, 5vw, 4rem)` | `700` | `1.08` | `-0.03em` | Display |
| **Section Title (`h2`)** | `clamp(1.85rem, 3.2vw, 2.6rem)` | `700` | `1.15` | `-0.025em` | Display |
| **Card Title (`h3`)** | `1.25rem` – `1.375rem` | `600`–`700` | `1.28` | `-0.015em` | Display |
| **Subheading / Role (`h4`)** | `1rem` – `1.125rem` | `600` | `1.4` | `-0.01em` | Body |
| **Body Large (Hero Lead)** | `1.0625rem` (17px) | `400` | `1.65` | `0` | Body |
| **Body Default** | `0.9375rem`–`1rem` (15–16px) | `400` | `1.65` | `0` | Body |
| **Body Compact (Card)** | `0.875rem` (14px) | `400` | `1.6` | `0` | Body |
| **Eyebrow / Section Tag** | `0.75rem` (12px) | `500` | `1.2` | `0.12em` (uppercase) | Mono |
| **Tech Chip / Code Badge** | `0.75rem` (12px) | `500` | `1.2` | `0.02em` | Mono |
| **Caption / Meta** | `0.75rem`–`0.8125rem` (12–13px) | `400`–`500` | `1.5` | `0` | Body / Mono |

**Giới hạn dòng đọc (Measure):** Đoạn văn dài luôn đặt `max-w-[65ch]`, tiêu đề dài dùng `text-balance` để tránh dòng đơn lẻ (orphan words).

---

## 4. Spacing, Container & Breakpoints

Hệ thống lưới theo nhịp **4px / 8px** (mọi padding/gap tuân thủ bội số của 4px):

| Token | Value | Ứng dụng |
|-------|-------|----------|
| `--space-xs` | `4px` (`gap-1`) | Khoảng cách icon–label siêu nhỏ |
| `--space-sm` | `8px` (`gap-2`) | Khoảng cách giữa các chip/badge |
| `--space-md` | `16px` (`gap-4`) | Khoảng cách giữa phần tử trong card, form fields |
| `--space-lg` | `24px` (`p-6`, `gap-6`) | Padding chuẩn của Card, gap giữa các Bento tiles |
| `--space-xl` | `32px` (`p-8`, `gap-8`) | Padding của Modal / Panel lớn, khoảng cách cột chính |
| `--space-section-sm` | `72px` (`py-[72px]`) | Padding dọc section trên Mobile |
| `--space-section-lg` | `104px` (`py-[104px]`) | Padding dọc section trên Desktop |

- **Container chuẩn:** `max-w-6xl` (`1152px`) cho hầu hết section; `max-w-4xl` (`896px`) cho Timeline tuyến tính (`Education`, `Experience`).
- **Horizontal Gutter:** `px-5` (mobile `< 640px`), `sm:px-8` (tablet/desktop).
- **Breakpoints:**
  - Mobile: `< 640px` (1 cột, touch target tối thiểu `44×44px`)
  - Tablet: `640px – 1023px` (2 cột Bento cân đối)
  - Desktop: `1024px – 1279px` (Bento 12-col đầy đủ, desktop nav)
  - Wide: `≥ 1280px` (tăng thoáng lề ngoài, giữ container `max-w-6xl`)
- **Zero Horizontal Overflow:** `overflow-x: clip` trên `html, body`; mọi phần tử glow nền tuyệt đối phải nằm trong wrapper `overflow-hidden`.

---

## 5. Quy hoạch Bento Grid theo từng Section

Thay thế cấu trúc lưới đồng nhất bằng Bento Grid có điểm nhấn rõ ràng:

| Section | Cấu trúc Desktop (`lg:grid-cols-12`) | Cấu trúc Tablet (`md:grid-cols-2`) | Mobile (`< 640px`) |
|---------|--------------------------------------|-------------------------------------|--------------------|
| **About Me** | Bento bất đối xứng: Illustration + Quick Facts (`col-span-5 row-span-2`), Intro (`col-span-7`), Personality (`col-span-4`), Career Goals (`col-span-3`) — hoặc 2 hàng cân bằng (`7+5`, `6+6`). | 2 cột đều, Illustration full-width trên cùng | 1 cột dọc |
| **Skills** | Bento 12-col: `AI & Machine Learning` (`col-span-7`), `Programming Languages` (`col-span-5`), `Web Development` (`col-span-5`), `Tools & Technologies` (`col-span-7`) — tạo nhịp so le cân đối thay vì 2×2 cứng. | 2 cột đều | 1 cột |
| **Projects** | Bento nổi bật: **PROJECT 01** (`col-span-12` ngang 2 cột nội dung/ảnh — featured showcase), **PROJECT 02** & **PROJECT 03** (`col-span-6` mỗi thẻ). Khi lọc còn 1 thẻ thì tự mở rộng gọn `max-w-3xl`. | Featured full-width + 2 thẻ cạnh nhau | 1 cột dọc |
| **Interests** | 7 mục xếp gọn trong **Bento 12-col** (hàng 1: `4 + 4 + 4`, hàng 2: `3 + 3 + 3 + 3`) — **không để 1 thẻ cuối kéo dài thô cứng**! | 2 cột (thẻ cuối `sm:col-span-2`) | 1 cột |
| **Achievements** | Empty state dạng Bento gọn gồm 1 banner trạng thái trung tâm + hàng 5 thẻ danh mục đồng kích thước (`grid-cols-2 sm:grid-cols-3 lg:grid-cols-5`). | Responsive 3 cột | 2 cột |
| **Contact** | 2 cột bất đối xứng (`5 : 7`): Thông tin & mạng xã hội (`col-span-5`) + Biểu mẫu (`col-span-7`). | 1 cột (thông tin trên, form dưới) | 1 cột |

---

## 6. Border Radius, Borders & Elevation (Shadows)

Chuẩn hóa đúng **4 mức bo góc** (chấm dứt trộn lẫn tùy tiện `lg` / `xl` / `2xl` / `3xl`):

| Token | Value | Dùng cho |
|-------|-------|----------|
| `--radius-sm` | `8px` (`rounded-lg`) | Tech chips, code tag, copy button, tooltip |
| `--radius-md` | `12px` (`rounded-xl`) | Buttons, Inputs, Icon containers, Nav toggle |
| `--radius-lg` | `20px` (`rounded-[20px]`) | Standard Cards, Bento tiles, Timeline cards |
| `--radius-xl` | `24px` (`rounded-3xl`) | Project Modal, Featured container |
| `--radius-pill` | `9999px` (`rounded-full`) | Avatar, Eyebrow badge, Active filter pill |

**Elevation & Shadows:**
- **Dark Mode:** Ưu tiên độ chênh màu nền (`#070B14` → `#0D1424` → `#131C31`) + viền mảnh `1px solid var(--border-subtle)` thay vì drop-shadow dày. Hover dùng `border-color: var(--border-accent)` + shadow mảnh `0 12px 32px -12px rgba(37, 99, 235, 0.25)`.
- **Light Mode:** Card dùng `0 1px 3px rgba(15, 23, 42, 0.06), 0 12px 28px -16px rgba(15, 23, 42, 0.12)` + viền `#E2E8F0`.
- **Modal Overlay Scrim:** Dark `rgba(2, 6, 23, 0.80)` + `backdrop-blur-md`; Light `rgba(15, 23, 42, 0.55)` + `backdrop-blur-sm`.

---

## 7. Quy định thiết kế Component

### 7.1 Navbar
- Chiều cao cố định `72px` (`--header-height: 72px`), `scroll-padding-top: 88px` (đảm bảo focus không bị che khuất — WCAG 2.2 AA *Focus Not Obscured*).
- Khi ở đầu trang (`scrollY <= 24`): nền trong suốt, border ẩn.
- Khi cuộn (`scrollY > 24`): nền `--bg-glass` + `backdrop-blur-xl` + viền dưới `1px solid var(--border-subtle)`.
- Desktop nav: đặt các mục trực tiếp cân đối (tối đa 7 mục ngắn: `Home`, `About`, `Education`, `Skills`, `Projects`, `Experience`, `Contact`), active indicator dạng gạch dưới mảnh hoặc pill mềm có `isolate` (tránh lỗi `-z-10`).
- Nút **Theme Toggle** và **Mobile Hamburger** kích thước tối thiểu `40×40px` desktop / `44×44px` mobile, luôn có `aria-label` và `focus-visible:ring-2`.
- Mobile Drawer: đóng được bằng phím `Escape`, click backdrop, hoặc chọn link; tự khóa scroll nền.

### 7.2 Buttons
- **Primary Button:** Nền phẳng `--accent-primary` (`#2563EB` dark / `#1D4ED8` light), chữ `#FFFFFF` (`5.17:1` / `6.70:1` AA), bo góc `12px`, padding `12px 24px`, `min-h-[44px]`. Hover đổi sang `--accent-primary-hover`, dịch chuyển cực nhẹ `-1px`. **Không dùng gradient cyan làm nền chữ trắng.**
- **Secondary / Outline Button:** Nền trong suốt hoặc `--bg-surface`, viền `1px solid var(--border-control)`, chữ `--text-primary`. Hover chuyển viền sang `--accent-cyan` và chữ `--accent-cyan`.
- **Ghost / Text Action:** Không nền, icon `ArrowUpRight` dịch chuyển `+2px` khi hover (`Chi tiết`, `Copy`).
- **Disabled / Placeholder State:** Không dùng nút giả clickable cho link `[TỰ ĐIỀN]`; dùng `<span>` viền đứt nét `border-dashed`, `cursor-default`, chú thích rõ.

### 7.3 Cards (Bento Tile, Skill Card, Project Card)
- Nền solid/translucent nhẹ `--bg-surface`, viền `1px solid var(--border-subtle)`, padding chuẩn `24px` (`p-6`).
- Cấu trúc dọc nhất quán bằng `flex flex-col h-full` và `space-y-*` / `gap-*` (không đặt margin lộn xộn trên từng con).
- **Project Card:**
  - Tỉ lệ ảnh `aspect-[16/10]` (thẻ featured ngang: `aspect-[16/10] lg:aspect-auto lg:h-full`).
  - Luôn giữ gradient overlay tối phía dưới ảnh **chỉ trong phạm vi vùng ảnh** để label trên ảnh đọc rõ ở cả Dark & Light Mode.
  - Không dùng `useState` cho 3D tilt (tránh re-render liên tục mỗi `mousemove`) — dùng Framer Motion `useMotionValue` + `useSpring` hoặc CSS micro-lift `translateY(-4px)`.
- **Skill Card:** Tuyệt đối **không hiển thị thanh phần trăm tự bịa**. Sử dụng icon đồng nhất Lucide (`strokeWidth={1.75}`) + chip kỹ năng gọn gàng, khoảng cách đều.

### 7.4 Project Detail Modal
- Bắt buộc có **Focus Trap** (Tab xoay vòng trong modal), lưu phần tử kích hoạt và **trả focus lại** khi đóng modal.
- Đóng được bằng nút `X`, phím `Escape`, click vùng scrim ngoài.
- Hỗ trợ cuộn mượt nội bộ trên màn hình nhỏ (`max-h-[90vh]`), hiển thị đầy đủ 10 mục đã thống nhất và không bịa số liệu trong `Results`.

### 7.5 Form Controls & Validation (`ContactForm`)
- Mọi input phải có `<label htmlFor>` gắn trực tiếp, `aria-invalid`, và `aria-describedby` trỏ tới dòng lỗi tương ứng.
- Viền mặc định: `--border-control` (`#64748B`, đạt `> 3.8:1`).
- Focus: border `--accent-cyan` + `ring-2 ring-[var(--ring-focus)]/40`.
- Lỗi: viền `--status-danger` + icon cảnh báo + message ngắn gọn, focus chuyển vào trường lỗi đầu tiên khi submit thất bại.
- Status banner dùng semantic tokens (`--status-success`, `--status-warning`, `--status-danger`) — **hiển thị rõ trên cả Dark lẫn Light Mode** (khắc phục lỗi `text-amber-300` chìm `1.34:1` trên nền sáng).

---

## 8. Quy định Animation & Motion (Framer Motion)

- **Nguyên tắc:** Chậm rãi, tinh tế, hỗ trợ phân cấp — **không gây mất tập trung**.
- **Shared Easing:** `EASE_OUT = [0.22, 1, 0.36, 1]`
- **Duration Tokens:**
  - Micro-interaction (hover/tap/toggle): `150ms – 220ms`
  - Modal / Drawer transition: `220ms – 300ms`
  - Section reveal (`whileInView`, `once: true`): `450ms – 550ms`, dịch chuyển tối đa `y: 16px`
  - Stagger giữa các Bento card: `50ms – 60ms`
- **Hạn chế hiệu ứng nền ở Hero:** Giảm từ **3 blob blur lớn + canvas particle + pulse ring + animated border + bounce arrow** xuống tối đa **2 lớp nhẹ** (subtle radial glow tĩnh/chậm + canvas particle mật độ thấp) để tiết kiệm GPU trên laptop/điện thoại và hướng mắt người xem vào tên & CTA.
- **Reduced Motion:** Bọc toàn app bằng `<MotionConfig reducedMotion="user">`; mọi hàm JS `scrollIntoView` phải kiểm tra `prefers-reduced-motion` (`behavior: reduced ? 'auto' : 'smooth'`).

---

## 9. Quy định Ngôn ngữ & Biểu tượng (Consistency)

1. **Icons:** Sử dụng duy nhất **Lucide React** (vector SVG), đồng nhất độ dày nét `strokeWidth={1.75}` và kích thước theo 3 token: `16px` (inline/chip), `18–20px` (button/navbar/social), `22–24px` (section/card icon). **Không dùng emoji thay icon cấu trúc.** Icon trang trí cạnh chữ luôn đặt `aria-hidden="true"`.
2. **Ngôn ngữ hiển thị:** Giữ nhất quán **nhãn điều hướng & thuật ngữ kỹ thuật bằng tiếng Anh** (`Home`, `About`, `Skills`, `Projects`, `Experience`, `Contact`, tên công nghệ, tên section phụ), và **nội dung mô tả/giải thích/button hành động bằng tiếng Việt tự nhiên** (tránh trộn nửa câu Việt nửa câu Anh trong cùng nút hoặc thông báo trạng thái như `"Copy"` → `"Sao chép"`, `"Send Message"` → `"Gửi tin nhắn"` hoặc thống nhất hoàn toàn theo lựa chọn ở Giai đoạn 2).
3. **Scroll & Anchors:** Toàn bộ link chuyển trang nội bộ cập nhật `aria-current="page"` / active state rõ ràng và không che khuất focus.

---

## 10. Lộ trình triển khai Giai đoạn 2 (sau khi duyệt Design System)

1. **[CRITICAL] Dọn xung đột Git & file thừa:** Giải quyết marker conflict `<<<<<<< HEAD` trong `d:\Profile\index.html` (giữ bản Vite/React), xác nhận lại việc lưu trữ bản vanilla cũ ở `d:\Profile\portfolio\` và dọn `script.js`/`styles.css` thừa ở root (nếu bạn đồng ý).
2. **Cập nhật Font & Tokens:** Đổi `Space Grotesk` → `Be Vietnam Pro` trong `index.html`, cập nhật hệ semantic tokens Dark/Light vào `src/styles/index.css`, thu gọn glassmorphism.
3. **Nâng cấp Bento Grid & Contrast:** Áp dụng bố cục Bento cho `About`, `Skills`, `Projects`, `Interests`; sửa toàn bộ nút CTA đạt WCAG AA (`≥ 4.5:1`) và status/badge tokens cho Light Mode.
4. **Sửa UX / Accessibility & Hiệu năng:** Thêm focus trap + restore focus cho `ProjectModal`, `aria-invalid`/`aria-describedby` cho `ContactForm`, thông báo lỗi fallback khi copy email thất bại, `role="tabpanel"` cho `Projects`, thay `useState` 3D tilt bằng Framer Motion `useMotionValue`, tối ưu hiệu ứng nền Hero và tôn trọng `prefers-reduced-motion` trong `scrollIntoView`.
5. **Kiểm tra Build & Responsive:** Chạy `npm run build` (`tsc -b && vite build`) và rà soát layout trên các mốc `375px`, `768px`, `1024px`, `1440px` cho cả Dark & Light Mode.
