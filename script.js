// ======================================
// HÀM BẢO MẬT HIỂN THỊ HTML BBB11
// ======================================

window.escapeHTML = function(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(char) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[char];
    });
};

function escapeHTML(value) {
    return window.escapeHTML(value);
}

"use strict";

// ======================================
// BBB11 - ĐẠI ĐỘI 11
// HỆ THỐNG QUẢN LÝ
// ======================================

console.log("BB11: JavaScript đã tải!");

// ======================================
// 1. HÀM LƯU VÀ ĐỌC DỮ LIỆU
// ======================================

function docDuLieu(key) {
    try {
        const data = JSON.parse(
            localStorage.getItem(key) || "[]"
        );

        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error("Lỗi đọc dữ liệu:", error);
        return [];
    }
}

function luuDuLieu(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// ======================================
// 2. THÔNG TIN NGƯỜI DÙNG
// ======================================

function capNhatThongTinNguoiDung() {
    let user = null;

    try {
        user = JSON.parse(
            sessionStorage.getItem("bbb11_login") || "null"
        );
    } catch (error) {
        console.error(error);
    }

    const ten = user?.ten || "KHÁCH TRUY CẬP";

    const userName = document.getElementById("userName");
    const welcomeName = document.getElementById("welcomeName");

    if (userName) userName.textContent = ten;
    if (welcomeName) welcomeName.textContent = ten;
}

// ======================================
// 3. TRANG CHỦ
// ======================================

function showHome() {
    document.getElementById("homePage")
        ?.classList.remove("hidden");

    document.getElementById("functionPage")
        ?.classList.add("hidden");

    capNhatThongTinNguoiDung();
}

// ======================================
// 4. ĐIỀU HƯỚNG CÁC CHỨC NĂNG
// ======================================
// DANH SÁCH TÀI LIỆU BBB11
const TAI_LIEU_BBB11 = {
    thanhvien: [
        {
            ten: "Tài liệu thành viên BBB11",
            url: "https://docs.google.com/document/d/1hODKga-xGZ4DsuPKNLAVGPylQTo98Jud/edit"
        }
    ],

    taikhoan: [
        {
            ten: "Tài liệu tài khoản BBB11",
            url: "https://docs.google.com/document/d/1UoJS9Lnhvv3bLOJA73sqGqKsRPiKlnsS/edit"
        }
    ]
};
function showPage(page) {

/* XEM ẢNH PHÓNG TO VÀ CHUYỂN ẢNH BBB11 */
let tdvAnhDangXem = [];
let tdvViTriAnh = 0;

function tdvTaoKhungXemAnh() {
    const root = document.getElementById("bbb11TinDonVi");
    if (!root || root.querySelector(".tdv-lightbox")) return;

    root.insertAdjacentHTML("beforeend", `
        <div class="tdv-lightbox" hidden
             role="dialog" aria-modal="true"
             aria-label="Xem ảnh Tin đơn vị">
            <button type="button"
                    class="tdv-lb-btn tdv-lb-close"
                    data-lb="close"
                    aria-label="Đóng">×</button>

            <button type="button"
                    class="tdv-lb-btn tdv-lb-prev"
                    data-lb="prev"
                    aria-label="Ảnh trước">‹</button>

            <img class="tdv-lb-image" src="" alt="Ảnh đơn vị">

            <button type="button"
                    class="tdv-lb-btn tdv-lb-next"
                    data-lb="next"
                    aria-label="Ảnh tiếp theo">›</button>

            <div class="tdv-lb-count"></div>
        </div>
    `);
}


    // Mở trang Tin đơn vị
    if (page === "tin-don-vi") {
        window.tinDonViPage();
        return;
    }

    // KIỂM TRA QUYỀN
    if (!bbb11CurrentUser || !bbb11CurrentRole) {
        alert("Vui lòng đăng nhập trước!");
        return;
    }

    if (
        ADMIN_PAGES.includes(page) &&
      bbb11CurrentRole !== "admin"
    ) {
        alert("Bạn không có quyền truy cập chức năng quản trị!");
        return;
    }

   
const home = document.getElementById("homePage");
const functionPage = document.getElementById("functionPage");
const content = document.getElementById("pageContent");

if (!home || !functionPage || !content) {
    alert("Không tìm thấy khu vực hiển thị!");
    return;
}



/* =========================================================
   BBB11 - TRANG TRUYỀN THỐNG ĐƠN VỊ
   Phiên bản hoàn chỉnh: giao diện + nội dung + video
   Không thay thế showPage() và không ảnh hưởng trang khác
========================================================= */

window.traditionPage = function () {
    return `
    <style>
    /* ===== KHUNG CHÍNH ===== */
    .tt-page {
        --tt-green: #10452f;
        --tt-deep: #06291c;
        --tt-light: #176344;
        --tt-gold: #ffda70;
        --tt-gold-dark: #d6a62c;
        --tt-white: #fff;
        --tt-muted: #d9e9df;

        width: 100%;
        max-width: 1600px;
        margin: 0 auto;
        padding: clamp(10px, 2vw, 26px);
        box-sizing: border-box;
        overflow: hidden;
        color: #f6f8f4;
        background:
            radial-gradient(ellipse at 10% 0%, #1a6446 0%, transparent 35%),
            linear-gradient(145deg, #092f21, #03180f);
        border: 1px solid #cda83e;
        border-radius: 22px;
        font-family: "Segoe UI", Arial, sans-serif;
        line-height: 1.7;
    }

    .tt-page *,
    .tt-page *::before,
    .tt-page *::after {
        box-sizing: border-box;
    }

    .tt-page button,
    .tt-page input {
        font: inherit;
    }

    .tt-page img {
        display: block;
        max-width: 100%;
    }

    .tt-page button:focus-visible,
    .tt-page a:focus-visible {
        outline: 3px solid #fff0a3;
        outline-offset: 3px;
    }

    /* ===== BANNER ===== */
    .tt-page .tt-hero {
        position: relative;
        isolation: isolate;
        min-height: 290px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 30px 20px;
        overflow: hidden;
        text-align: center;
        border: 1px solid #f5d36c;
        border-bottom: 5px solid #e7b83e;
        border-radius: 20px;
        background:
            linear-gradient(110deg, rgba(2, 35, 21, .94),
                rgba(5, 61, 35, .72), rgba(2, 29, 18, .92)),
            url("https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/admin@gmali.com/truyen-thong-banner.png")
            center 45% / cover no-repeat;
        box-shadow: 0 15px 36px #0004;
    }

    .tt-page .tt-hero::before {
        content: "★";
        position: absolute;
        z-index: -1;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: #ffdc7018;
        font-size: clamp(170px, 30vw, 330px);
        line-height: 1;
        pointer-events: none;
    }

    .tt-page .tt-hero-badge {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        padding: 7px 16px;
        color: #ffdf83;
        background: #073a27d9;
        border: 1px solid #e9c354;
        border-radius: 50px;
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 1.5px;
    }

    .tt-page .tt-hero h1 {
        margin: 20px 0 12px;
        color: #ffdf78;
        font-family: Georgia, "Times New Roman", serif;
        font-size: clamp(27px, 4vw, 46px);
        font-weight: 900;
        line-height: 1.3;
        text-shadow: 0 3px 15px #0008;
        overflow-wrap: anywhere;
    }

    .tt-page .tt-hero p {
        max-width: 720px;
        margin: 0;
        color: #fff8e6;
        font-size: clamp(13px, 1.5vw, 16px);
        font-weight: 600;
        line-height: 1.8;
    }

    .tt-page .tt-hero-line {
        width: 90px;
        height: 4px;
        margin-top: 21px;
        background: linear-gradient(90deg, transparent, #ffdc70, transparent);
        border-radius: 5px;
    }

    /* ===== TIÊU ĐỀ CÁC KHU VỰC ===== */
    .tt-page .tt-heading {
        display: flex;
        align-items: center;
        gap: 12px;
        margin: 0 0 22px;
        padding: 0 0 14px;
        color: #ffdc70;
        border-bottom: 1px solid #e6c65a50;
        font-size: clamp(19px, 2vw, 25px);
        font-weight: 850;
        line-height: 1.5;
        overflow-wrap: anywhere;
    }

    .tt-page .tt-heading-icon {
        flex: 0 0 42px;
        width: 42px;
        height: 42px;
        display: grid;
        place-items: center;
        color: #193b25;
        background: linear-gradient(135deg, #fff0a5, #e5b83d);
        border-radius: 13px;
        font-size: 19px;
        box-shadow: 0 5px 13px #0002;
    }

    /* ===== BỐ CỤC TRÊN ===== */
    .tt-page .tt-top-grid {
        display: grid;
        grid-template-columns: minmax(0, 2.2fr) minmax(250px, .85fr);
        align-items: stretch;
        gap: 20px;
        margin-top: 24px;
    }

    .tt-page .tt-panel {
        min-width: 0;
        padding: clamp(16px, 2vw, 25px);
        background: linear-gradient(145deg, #0d4a31, #062b1e);
        border: 1px solid #cba943;
        border-radius: 19px;
        box-shadow: 0 9px 26px #0002;
    }

    /* ===== BA THẺ TRUYỀN THỐNG ===== */
    .tt-page .tt-cards {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 15px;
        align-items: stretch;
    }

    .tt-page .tt-card {
        display: flex;
        flex-direction: column;
        min-width: 0;
        overflow: hidden;
        background: linear-gradient(160deg, #0c402c, #05291c);
        border: 1px solid #b7c8ae;
        border-radius: 17px;
        box-shadow: 0 5px 18px #0002;
        transition: transform .25s ease, box-shadow .25s ease,
            border-color .25s ease;
    }

    .tt-page .tt-card:hover {
        transform: translateY(-5px);
        border-color: #ffdc70;
        box-shadow: 0 15px 28px #0004;
    }

    .tt-page .tt-card-picture {
        position: relative;
        height: 175px;
        overflow: hidden;
        background: #123e2b;
    }

    .tt-page .tt-card-picture img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        transition: transform .4s ease;
    }

    .tt-page .tt-card:hover .tt-card-picture img {
        transform: scale(1.045);
    }

    .tt-page .tt-card-number {
        position: absolute;
        top: 10px;
        left: 10px;
        display: grid;
        place-items: center;
        width: 34px;
        height: 34px;
        color: #143421;
        background: linear-gradient(135deg, #fff0a3, #e6b43b);
        border: 2px solid #fff2bd;
        border-radius: 50%;
        font-size: 14px;
        font-weight: 900;
    }

    .tt-page .tt-card-body {
        display: flex;
        flex: 1;
        flex-direction: column;
        align-items: stretch;
        min-width: 0;
        padding: 17px;
    }

    .tt-page .tt-card h3 {
        margin: 0 0 10px;
        color: #ffda70;
        font-size: 17px;
        font-weight: 850;
        line-height: 1.5;
        overflow-wrap: anywhere;
    }

    .tt-page .tt-card p {
        flex: 1;
        margin: 0 0 17px;
        color: #f0f6f0;
        font-size: 14px;
        line-height: 1.8;
        overflow-wrap: anywhere;
    }

    .tt-page .tt-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        align-self: flex-start;
        gap: 9px;
        max-width: 100%;
        margin-top: auto;
        padding: 10px 16px;
        color: #263619;
        background: linear-gradient(135deg, #ffe99b, #eab32f);
        border: 1px solid #fff0a5;
        border-radius: 50px;
        font-size: 14px;
        font-weight: 850;
        cursor: pointer;
        transition: transform .2s ease, filter .2s ease;
    }

    .tt-page .tt-btn:hover {
        transform: translateY(-2px);
        filter: brightness(1.08);
    }

    /* ===== CHI TIẾT TRUYỀN THỐNG ===== */
    .tt-page .tt-detail {
        margin-top: 20px;
        padding: 22px;
        color: #f4f7f1;
        background: linear-gradient(135deg, #031d13, #0a3925);
        border: 1px solid #d9b64b;
        border-radius: 16px;
        line-height: 1.85;
        overflow-wrap: anywhere;
    }

    .tt-page .tt-detail[hidden] {
        display: none !important;
    }

    .tt-page .tt-detail h3 {
        margin: 0 0 13px;
        color: #ffdc70;
        font-size: 21px;
        line-height: 1.5;
    }

    .tt-page .tt-detail p {
        margin: 0 0 12px;
        color: #f2f5ed;
        font-size: 15px;
        line-height: 1.9;
        white-space: normal;
        word-spacing: normal;
        letter-spacing: normal;
        text-align: left;
    }

    .tt-page .tt-detail .tt-detail-note {
        margin-top: 15px;
        padding: 12px 15px;
        color: #ffebaf;
        background: #ffdc7010;
        border-left: 4px solid #e7bd4f;
        border-radius: 5px;
        font-size: 13px;
    }

    /* ===== KHUNG ẢNH BÁC HỒ VÀ TRÍCH DẪN ===== */
    .tt-page .tt-quote {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        min-width: 0;
        padding: 20px;
        background:
            radial-gradient(ellipse at 50% 35%, #17573a, transparent 70%),
            linear-gradient(145deg, #0b422c, #031c12);
    }

    .tt-page .tt-bac-frame {
        width: 100%;
        height: 265px;
        overflow: hidden;
        background: #16452c;
        border: 2px solid #e6c45d;
        border-radius: 15px;
        box-shadow: 0 8px 20px #0003;
    }

    .tt-page .tt-bac-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center top;
    }

    .tt-page .tt-quote-mark {
        margin-top: 16px;
        color: #ffdc70;
        font-family: Georgia, serif;
        font-size: 65px;
        font-weight: 900;
        line-height: 1;
    }

    .tt-page .tt-quote blockquote {
        margin: 0 0 18px;
        padding: 0;
        color: #fff2c6;
        font-family: Georgia, "Times New Roman", serif;
        font-size: 18px;
        font-weight: 700;
        font-style: italic;
        line-height: 1.85;
        text-align: left;
        text-align-last: left;
        white-space: normal;
        word-break: normal;
        overflow-wrap: anywhere;
        word-spacing: normal;
        letter-spacing: normal;
    }

    .tt-page .tt-quote-caption {
        margin: auto 0 0;
        padding-top: 15px;
        color: #ffdc70;
        text-align: center;
        font-size: 14px;
        font-weight: 850;
        letter-spacing: 1px;
    }

    /* ===== KHU VỰC VIDEO ===== */
    .tt-page .tt-video-section {
        margin-top: 24px;
    }

    .tt-page .tt-video-grid {
        display: grid;
        grid-template-columns: minmax(0, 1.7fr) minmax(270px, .9fr);
        gap: 18px;
        align-items: start;
    }

    .tt-page .tt-video-main {
        min-width: 0;
    }

    .tt-page .tt-player {
        position: relative;
        width: 100%;
        aspect-ratio: 16 / 9;
        overflow: hidden;
        background: #020906;
        border: 1px solid #d8b64a;
        border-radius: 15px;
    }

    .tt-page .tt-player iframe {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        border: 0;
    }

    .tt-page .tt-placeholder {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
        padding: 20px;
        color: #ffdf80;
        background:
            radial-gradient(circle at center, #145b39, #02140b);
        text-align: center;
    }

    .tt-page .tt-placeholder i {
        font-size: 54px;
    }

    .tt-page .tt-placeholder p {
        margin: 0;
        color: #fff2cb;
        line-height: 1.8;
    }

    .tt-page .tt-video-info {
        padding-top: 14px;
    }

    .tt-page .tt-video-info h3 {
        margin: 0 0 8px;
        color: #ffdc70;
        font-size: 19px;
        line-height: 1.5;
    }

    .tt-page .tt-video-info p {
        margin: 0;
        color: #e8f0e8;
        font-size: 14px;
        line-height: 1.8;
    }

    .tt-page .tt-playlist-title {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 16px;
        color: #27391c;
        background: linear-gradient(135deg, #fff0a0, #e3ad30);
        border-radius: 13px 13px 0 0;
        font-size: 15px;
        font-weight: 900;
    }

    .tt-page .tt-playlist {
        display: grid;
        gap: 10px;
        padding: 12px;
    }

    .tt-page .tt-video-item {
        display: grid;
        grid-template-columns: 57px minmax(0, 1fr);
        align-items: center;
        gap: 12px;
        width: 100%;
        min-width: 0;
        padding: 10px;
        color: #f8f4e7;
        background: #ffffff08;
        border: 1px solid #dfbd564b;
        border-radius: 12px;
        text-align: left;
        cursor: pointer;
        transition: background .2s ease, border-color .2s ease;
    }

    .tt-page .tt-video-item:hover,
    .tt-page .tt-video-item.active {
        background: #ffdc7015;
        border-color: #ffdc70;
    }

    .tt-page .tt-video-icon {
        display: grid;
        place-items: center;
        width: 57px;
        height: 57px;
        color: #ffdc70;
        background: #145238;
        border-radius: 9px;
        font-size: 22px;
    }

    .tt-page .tt-video-item strong {
        display: block;
        color: #fff0b7;
        font-size: 13px;
        line-height: 1.6;
        overflow-wrap: anywhere;
    }

    .tt-page .tt-video-item small {
        display: block;
        margin-top: 4px;
        color: #dce8dc;
        font-size: 11px;
        line-height: 1.5;
    }

    /* ===== CHÂN TRANG ===== */
    .tt-page .tt-footer {
        margin-top: 24px;
        padding: 21px 16px;
        color: #4c3510;
        background: linear-gradient(100deg, #d5a431, #fff0a0, #d5a431);
        border: 1px solid #fff0a0;
        border-radius: 14px;
        text-align: center;
        font-size: clamp(13px, 1.5vw, 16px);
        font-weight: 900;
        line-height: 1.9;
        letter-spacing: .3px;
    }

    /* ===== TABLET ===== */
    @media (max-width: 1000px) {
        .tt-page .tt-top-grid {
            grid-template-columns: minmax(0, 1fr);
        }

        .tt-page .tt-quote {
            display: grid;
            grid-template-columns: minmax(180px, .8fr) minmax(0, 1.2fr);
            gap: 16px;
            align-items: center;
        }

        .tt-page .tt-bac-frame {
            grid-row: span 3;
            height: 270px;
        }

        .tt-page .tt-quote-mark {
            margin-top: 0;
        }

        .tt-page .tt-quote-caption {
            margin-top: 0;
        }

        .tt-page .tt-video-grid {
            grid-template-columns: minmax(0, 1fr);
        }
    }

    @media (max-width: 700px) {
        .tt-page {
            padding: 10px;
            border-radius: 14px;
        }

        .tt-page .tt-hero {
            min-height: 230px;
            padding: 25px 14px;
            border-radius: 15px;
        }

        .tt-page .tt-hero h1 {
            font-size: 27px;
        }

        .tt-page .tt-hero-badge {
            font-size: 10px;
            letter-spacing: .8px;
        }

        .tt-page .tt-panel {
            padding: 14px;
            border-radius: 15px;
        }

        .tt-page .tt-cards {
            grid-template-columns: minmax(0, 1fr);
            gap: 13px;
        }

        .tt-page .tt-card {
            display: grid;
            grid-template-columns: minmax(105px, .75fr) minmax(0, 1.25fr);
        }

        .tt-page .tt-card-picture {
            height: 100%;
            min-height: 170px;
        }

        .tt-page .tt-card-body {
            padding: 13px;
        }

        .tt-page .tt-card h3 {
            font-size: 16px;
        }

        .tt-page .tt-card p {
            font-size: 13px;
        }

        .tt-page .tt-btn {
            padding: 9px 12px;
            font-size: 12px;
        }

        .tt-page .tt-quote {
            display: flex;
        }

        .tt-page .tt-bac-frame {
            height: 300px;
        }

        .tt-page .tt-quote-mark {
            margin-top: 12px;
        }

        .tt-page .tt-quote blockquote {
            font-size: 17px;
        }

        .tt-page .tt-heading {
            font-size: 18px;
        }

        .tt-page .tt-heading-icon {
            flex-basis: 36px;
            width: 36px;
            height: 36px;
        }

        .tt-page .tt-detail {
            padding: 16px;
        }
    }

    @media (max-width: 390px) {
        .tt-page .tt-card {
            grid-template-columns: minmax(90px, .7fr) minmax(0, 1.3fr);
        }

        .tt-page .tt-card-picture {
            min-height: 185px;
        }

        .tt-page .tt-card-body {
            padding: 10px;
        }

        .tt-page .tt-card h3 {
            font-size: 14px;
        }

        .tt-page .tt-card p {
            font-size: 12px;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .tt-page *,
        .tt-page *::before,
        .tt-page *::after {
            transition: none !important;
            animation: none !important;
        }
    }
    </style>

    <div class="tt-page">

        <!-- BANNER CHÍNH -->
        <header class="tt-hero">
            <div class="tt-hero-badge">
                <i class="fa-solid fa-star"></i>
                <span>GIÁO DỤC TRUYỀN THỐNG</span>
            </div>

            <h1>TRUYỀN THỐNG SƯ ĐOÀN</h1>

            <p>
                GIỮ VỮNG TRUYỀN THỐNG · PHÁT HUY PHẨM CHẤT BỘ ĐỘI
            </p>

            <div class="tt-hero-line"></div>
        </header>

        <!-- GIỚI THIỆU BA CẤP ĐƠN VỊ -->
        <div class="tt-top-grid">

            <section class="tt-panel">

                <h2 class="tt-heading">
                    <span class="tt-heading-icon">
                        <i class="fa-solid fa-book-open"></i>
                    </span>
                    <span>TÌM HIỂU TRUYỀN THỐNG</span>
                </h2>

                <div class="tt-cards">

                    <!-- SƯ ĐOÀN -->
                    <article class="tt-card">
                        <div class="tt-card-picture">
                            <img
                                src="https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/admin@gmali.com/truyen-thong-su%20doan.png"
                                alt="Truyền thống Sư đoàn"
                                loading="lazy"
                            >
                            <span class="tt-card-number">01</span>
                        </div>

                        <div class="tt-card-body">
                            <h3>Truyền thống Sư đoàn</h3>
                            <p>
                                Tìm hiểu lịch sử hình thành, những dấu mốc
                                và thành tích của Sư đoàn.
                            </p>

                            <button type="button" class="tt-btn"
                                onclick="window.bbb11ShowTraditionDetail('division')">
                                Tìm hiểu
                                <i class="fa-solid fa-arrow-right"></i>
                            </button>
                        </div>
                    </article>

                    <!-- TRUNG ĐOÀN -->
                    <article class="tt-card">
                        <div class="tt-card-picture">
                            <img
                                src="https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/admin@gmali.com/bac-ho%205.png"
                                alt="Hình ảnh truyền thống Trung đoàn"
                                loading="lazy"
                            >
                            <span class="tt-card-number">02</span>
                        </div>

                        <div class="tt-card-body">
                            <h3>Truyền thống Trung đoàn</h3>
                            <p>
                                Tìm hiểu quá trình xây dựng, trưởng thành
                                và hoạt động của Trung đoàn.
                            </p>

                            <button type="button" class="tt-btn"
                                onclick="window.bbb11ShowTraditionDetail('regiment')">
                                Tìm hiểu
                                <i class="fa-solid fa-arrow-right"></i>
                            </button>
                        </div>
                    </article>

                    <!-- ĐẠI ĐỘI 11 -->
                    <article class="tt-card">
                        <div class="tt-card-picture">
                            <img
                                src="https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/admin@gmali.com/truyen-thong-dai-%20doi.png"
                                alt="Truyền thống Đại đội 11"
                                loading="lazy"
                            >
                            <span class="tt-card-number">03</span>
                        </div>

                        <div class="tt-card-body">
                            <h3>Truyền thống Đại đội 11</h3>
                            <p>
                                Phát huy tinh thần đoàn kết, kỷ luật,
                                trách nhiệm và hoàn thành nhiệm vụ.
                            </p>

                            <button type="button" class="tt-btn"
                                onclick="window.bbb11ShowTraditionDetail('company')">
                                Tìm hiểu
                                <i class="fa-solid fa-arrow-right"></i>
                            </button>
                        </div>
                    </article>

                </div>

                <!-- NỘI DUNG CHI TIẾT -->
                <div id="bbb11TraditionDetail"
                     class="tt-detail"
                     hidden
                     aria-live="polite">
                </div>

            </section>

            <!-- ẢNH BÁC HỒ VÀ LỜI NHẮN -->
            <aside class="tt-panel tt-quote">

                <div class="tt-bac-frame">
                    <img
                        src="https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/admin@gmali.com/bac-ho%205.png"
                        alt="Hình ảnh Chủ tịch Hồ Chí Minh"
                        class="tt-bac-img"
                        loading="lazy"
                    >
                </div>

                <div class="tt-quote-mark">“</div>

                <blockquote>
                    Phát huy truyền thống, đoàn kết, kỷ luật,
                    ra sức học tập, rèn luyện và hoàn thành tốt
                    mọi nhiệm vụ.
                </blockquote>

                <div class="tt-quote-caption">
                    ★ ĐOÀN KẾT · KỶ LUẬT · QUYẾT TÂM ★
                </div>

            </aside>

        </div>

        <!-- THƯ VIỆN VIDEO -->
        <section class="tt-panel tt-video-section">

            <h2 class="tt-heading">
                <span class="tt-heading-icon">
                    <i class="fa-solid fa-circle-play"></i>
                </span>
                <span>GÓC VIDEO LỊCH SỬ VÀ TRUYỀN THỐNG</span>
            </h2>

            <div class="tt-video-grid">

                <div class="tt-video-main">

                    <div class="tt-player">

                        <div id="bbb11TraditionPlaceholder"
                             class="tt-placeholder">
                            <i class="fa-solid fa-circle-play"></i>
                            <p>Chọn một chủ đề bên phải để xem video tại đây.</p>
                        </div>

                        <iframe
                            id="bbb11TraditionPlayer"
                            src="about:blank"
                            title="Video lịch sử và truyền thống"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerpolicy="strict-origin-when-cross-origin"
                            allowfullscreen
                            style="display:none">
                        </iframe>

                    </div>

                    <div class="tt-video-info">
                        <h3 id="bbb11TraditionVideoTitle">
                            CHỌN VIDEO ĐỂ BẮT ĐẦU
                        </h3>

                        <p id="bbb11TraditionVideoDescription">
                            Các video giúp tìm hiểu lịch sử và truyền thống.
                        </p>
                    </div>

                </div>

                <aside class="tt-panel" style="padding:0;">

                    <div class="tt-playlist-title">
                        <i class="fa-solid fa-list"></i>
                        DANH SÁCH VIDEO
                    </div>

                    <div class="tt-playlist">

                        <button type="button" class="tt-video-item"
                            onclick="window.bbb11PlayTraditionVideo('history',this)">
                            <span class="tt-video-icon">
                                <i class="fa-solid fa-flag"></i>
                            </span>
                            <span>
                                <strong>Lịch sử cách mạng Việt Nam</strong>
                                <small>Các dấu mốc lịch sử</small>
                            </span>
                        </button>

                        <button type="button" class="tt-video-item"
                            onclick="window.bbb11PlayTraditionVideo('hochiminh',this)">
                            <span class="tt-video-icon">
                                <i class="fa-solid fa-user"></i>
                            </span>
                            <span>
                                <strong>Chủ tịch Hồ Chí Minh</strong>
                                <small>Cuộc đời và sự nghiệp</small>
                            </span>
                        </button>

                        <button type="button" class="tt-video-item"
                            onclick="window.bbb11PlayTraditionVideo('dienbien',this)">
                            <span class="tt-video-icon">
                                <i class="fa-solid fa-medal"></i>
                            </span>
                            <span>
                                <strong>Chiến thắng Điện Biên Phủ</strong>
                                <small>Bản hùng ca lịch sử</small>
                            </span>
                        </button>

                        <button type="button" class="tt-video-item"
                            onclick="window.bbb11PlayTraditionVideo('army',this)">
                            <span class="tt-video-icon">
                                <i class="fa-solid fa-shield-halved"></i>
                            </span>
                            <span>
                                <strong>Quân đội nhân dân Việt Nam</strong>
                                <small>Xây dựng và trưởng thành</small>
                            </span>
                        </button>

                    </div>
                </aside>

            </div>
        </section>

        <!-- CHÂN TRANG -->
        <footer class="tt-footer">
            ★ PHÁT HUY TRUYỀN THỐNG ★<br>
            RÈN LUYỆN BẢN LĨNH – XÂY DỰNG ĐƠN VỊ VỮNG MẠNH
        </footer>

    </div>
    `;
};


/* =========================================================
   NỘI DUNG CHI TIẾT TRUYỀN THỐNG
   Bổ sung dữ kiện lịch sử đã được đơn vị xác nhận khi có.
========================================================= */


/* =====================================================
   BBB11 - HIỂN THỊ TRUYỀN THỐNG TRỰC TIẾP TRÊN TRANG
   Không thay thế showPage()
===================================================== */

window.bbb11ShowTraditionDetail = function(type) {
    const box = document.getElementById("bbb11TraditionDetail");

    if (!box) {
        alert("Không tìm thấy khu vực hiển thị nội dung!");
        return;
    }

    const videos = {
        division: {
            title: "TRUYỀN THỐNG SƯ ĐOÀN",
            description: "Tìm hiểu lịch sử hình thành, các dấu mốc và thành tích của Sư đoàn.",
            video: "fbDkO4WYn8A",
            videoTitle: "Lịch sử cách mạng Việt Nam"
        },
       regiment: {
            title: "TRUYỀN THỐNG TRUNG ĐOÀN",
            description: "Tìm hiểu quá trình xây dựng, trưởng thành và hoạt động của Trung đoàn.",
            video: "3JLDsWAme2E",
            videoTitle: "Chủ tịch Hồ Chí Minh"
        },
        company: {
            title: "TRUYỀN THỐNG ĐẠI ĐỘI 11",
            description: "Phát huy tinh thần đoàn kết, kỷ luật, trách nhiệm và hoàn thành nhiệm vụ.",
            video: "WOtMPBy6Gb0",
            videoTitle: "Quân đội nhân dân Việt Nam"
        }


    

    };


   

    const item = videos[type];

    if (!item) {
        alert("Không tìm thấy nội dung truyền thống!");
        return;
    }

    const pdfUrl = "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/truyen-thong-su-doan.pdf";

    const fbUrl = "https://www.facebook.com/trungdoanbobinh1";
    const fbVideoUrl = "https://www.facebook.com/reel/1829016894945257";

    box.hidden = false;
    box.style.display = "block";

    box.innerHTML = `
        <div class="tt-detail-live">
            <div class="tt-live-heading">
                <span class="tt-live-icon">★</span>
                <div>
                    <h2>${item.title}</h2>
                    <p>${item.description}</p>
                </div>
            </div>

            <div class="tt-live-actions">
                <button type="button" class="tt-live-btn"
                    onclick="document.getElementById('ttLivePdf').scrollIntoView({behavior:'smooth',block:'start'})">
                    <i class="fa-solid fa-file-pdf"></i>
                    Xem tài liệu PDF
                </button>

                <button type="button" class="tt-live-btn tt-live-btn-red"
                    onclick="document.getElementById('ttLiveVideo').scrollIntoView({behavior:'smooth',block:'start'})">
                    <i class="fa-solid fa-circle-play"></i>
                    Xem video
                </button>
            </div>

            <section class="tt-live-block" id="ttLiveVideo">
                <h3><i class="fa-solid fa-film"></i> VIDEO TRUYỀN THỐNG</h3>
                <p>${item.videoTitle}</p>

                <div class="tt-live-player">
                    <iframe
                        src="https://www.youtube-nocookie.com/embed/${item.video}?rel=0"
                        title="${item.videoTitle}"
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowfullscreen>
                    </iframe>
                </div>
            </section>

            <section class="tt-live-block" id="ttLivePdf">
                <h3><i class="fa-solid fa-book"></i> TÀI LIỆU TRUYỀN THỐNG SƯ ĐOÀN</h3>
                <p>Bài thi tìm hiểu 60 năm truyền thống Sư đoàn.</p>

                <div class="tt-live-player tt-live-pdf">
                    <iframe
                        src="${pdfUrl}"
                        title="Tài liệu 60 năm truyền thống Sư đoàn"
                        loading="lazy">
                    </iframe>
                </div>

                <a class="tt-live-link"
                   href="${pdfUrl}"
                   target="_blank"
                   rel="noopener noreferrer">
                    <i class="fa-solid fa-up-right-from-square"></i>
                    Mở PDF riêng nếu không xem được trong trang
                </a>
            </section>

            <section class="tt-live-block">
                <h3><i class="fa-brands fa-facebook"></i> TIN TỨC VÀ HOẠT ĐỘNG ĐƠN VỊ</h3>

                <a class="tt-live-link"
                   href="${fbUrl}"
                   target="_blank"
                   rel="noopener noreferrer">
                    <i class="fa-brands fa-facebook"></i>
                    Mở trang Facebook Trung đoàn
                </a>

                <div class="tt-live-player tt-live-facebook">
                    <iframe
                        src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(fbVideoUrl)}&show_text=false"
                        title="Video hoạt động đơn vị"
                        loading="lazy"
                        allowfullscreen>
                    </iframe>
                </div>

                <a class="tt-live-link"
                   href="${fbVideoUrl}"
                   target="_blank"
                   rel="noopener noreferrer">
                    Xem video trực tiếp trên Facebook nếu khung nhúng không hoạt động
                </a>
            </section>

            <button type="button" class="tt-live-close"
                onclick="document.getElementById('bbb11TraditionDetail').style.display='none'">
                <i class="fa-solid fa-xmark"></i>
                Đóng nội dung
            </button>
        </div>
    `;

    box.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
};



/* =========================================================
   DANH SÁCH VIDEO
   Giữ các ID video bạn đã cung cấp.
========================================================= */

window.bbb11TraditionVideos = {
    history: {
        id: "2gtZpukMrn0",
        title: "LỊCH SỬ CÁCH MẠNG VIỆT NAM",
        description: "Tìm hiểu các dấu mốc lịch sử quan trọng."
    },

    hochiminh: {
        id: "cxKnRdHQIm4",
        title: "CHỦ TỊCH HỒ CHÍ MINH",
        description: "Tìm hiểu cuộc đời và sự nghiệp của Bác Hồ."
    },

    dienbien: {
        id: "p6GGTkHS8wQ",
        title: "CHIẾN THẮNG ĐIỆN BIÊN PHỦ",
        description: "Tìm hiểu chiến thắng lịch sử Điện Biên Phủ."
    },

    army: {
        id: "iNiXDtewkrI",
        title: "QUÂN ĐỘI NHÂN DÂN VIỆT NAM",
        description: "Tìm hiểu quá trình xây dựng và trưởng thành của Quân đội."
    }
};


/* =========================================================
   PHÁT VIDEO TRONG TRANG
========================================================= */

window.bbb11PlayTraditionVideo = function (key, button) {
    const video = window.bbb11TraditionVideos[key];

    const player = document.getElementById("bbb11TraditionPlayer");
    const placeholder = document.getElementById("bbb11TraditionPlaceholder");
    const title = document.getElementById("bbb11TraditionVideoTitle");
    const description = document.getElementById("bbb11TraditionVideoDescription");

    if (!video || !player || !placeholder || !title || !description) {
        alert("Không tìm thấy trình phát video. Vui lòng mở lại trang truyền thống.");
        return;
    }

    if (!/^[a-zA-Z0-9_-]{11}$/.test(video.id)) {
        alert("ID video không hợp lệ.");
        return;
    }

    player.src =
        "https://www.youtube-nocookie.com/embed/" +
        encodeURIComponent(video.id) +
        "?autoplay=1&rel=0";

    player.style.display = "block";
    placeholder.style.display = "none";

    title.textContent = video.title;
    description.textContent = video.description;

    const page = player.closest(".tt-page");

    if (page) {
        page.querySelectorAll(".tt-video-item").forEach(function (item) {
            item.classList.remove("active");
        });
    }

    if (button) {
        button.classList.add("active");
    }
};

// DANH SÁCH CÁC TRANG


const pages = {
    admin: adminPage,
    members: membersPage,
    accounts: accountsPage,
    attendance: attendancePage,
    activities: activitiesPage,
    education: () => window.educationPage(),
    reports: reportsPage,
    binhdanhocvuso: window.binhDanHocVuSoPage,
    gallery: galleryPage,
    manual: manualPage,

    // TRANG TRUYỀN THỐNG
    tradition: () => window.traditionPage(),

    resolution: resolutionPage,
    news: newsPage,
    music: () => window.musicPage(),
    quiz: quizPage,
    minigame: window.miniGamePage,
    bac: bacPage,
    question: questionPage,
    score: scorePage,
    ranking: rankingPage
};




/* ===== TRANG CHỦ TẾT ĐẠI ĐỘI 11 ===== */
pages.tet = function () {
    return `
        <div class="tet-home-container">

            <div class="tet-image-frame">

                <img
                    src="https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/admin@gmali.com/login-bg%205.png"
                    alt="Chúc mừng năm mới Đại đội 11"
                >

                <!-- LỚP HIỆU ỨNG ÁNH SÁNG -->
                <canvas
                    id="tetEffectsCanvas"
                    aria-hidden="true"
                ></canvas>

                <div class="tet-light-frame"></div>

                <!-- ĐÈN LỒNG TRANG TRÍ -->
                <div class="tet-lantern tet-lantern-left" aria-hidden="true">
                    <span class="tet-lantern-string"></span>
                    <span class="tet-lantern-body">✦</span>
                    <span class="tet-lantern-tassel"></span>
                </div>

                <div class="tet-lantern tet-lantern-right" aria-hidden="true">
                    <span class="tet-lantern-string"></span>
                    <span class="tet-lantern-body">✦</span>
                    <span class="tet-lantern-tassel"></span>
                </div>

                <!-- TIÊU ĐỀ TRANG TRÍ -->
                <div class="tet-floating-title">
                    <span class="tet-eyebrow">✦ MỪNG ĐẢNG - MỪNG XUÂN ✦</span>
                    <strong>ĐẠI ĐỘI BỘ BINH 11</strong>
                    <small>XUÂN MỚI · KHÍ THẾ MỚI · QUYẾT TÂM MỚI</small>
                </div>

                <div class="tet-corner-label">
                    ★ XUÂN ĐOÀN KẾT ★
                </div>

            </div>

            <!-- LỜI CHÚC NẰM DƯỚI ẢNH -->
            <section class="tet-message-bottom">

                <div class="tet-ornament">✦ ❖ ✦ ❖ ✦</div>

                <p class="tet-kicker">CHÀO MỪNG NĂM MỚI</p>

                <h1 class="tet-shimmer">ĐẠI ĐỘI BỘ BINH 11</h1>

                <p class="tet-subtitle">
                    VỮNG NIỀM TIN - SẮT Ý CHÍ - BỀN QUYẾT TÂM
                </p>

                <div class="tet-ribbon">
                    <span>★</span>
                    <strong>
                        ĐOÀN KẾT - KỶ LUẬT - TRÁCH NHIỆM - QUYẾT THẮNG
                    </strong>
                    <span>★</span>
                </div>

                <div class="tet-divider-bottom">
                    <span>✦</span>
                </div>

                <p>
                    Phát huy truyền thống, xây dựng đơn vị vững mạnh toàn diện
                </p>

                <p>
                    Mừng Đảng - Mừng Xuân - Quyết tâm hoàn thành xuất sắc mọi nhiệm vụ
                </p>

                <h3>CHÚC CÁN BỘ, CHIẾN SĨ ĐẠI ĐỘI 11</h3>

                <p class="tet-wish-bottom">
                    SỨC KHỎE - HẠNH PHÚC - BÌNH AN - THẮNG LỢI
                </p>

                <div class="tet-ornament tet-ornament-bottom">
                    🌸 ✨ 🌼 ✨ 🌸
                </div>

            </section>
        </div>
    `;
};



// ======================================
// KIỂM TRA VÀ HIỂN THỊ TRANG
// ======================================

if (typeof pages[page] !== "function") {
    content.innerHTML = `
        <div class="page-box">
            <h2>Chức năng chưa được xây dựng.</h2>
        </div>
    `;
} else {
    try {
        // TẠO GIAO DIỆN TRANG - CHỈ TẠO MỘT LẦN
        content.innerHTML = pages[page]();

        // ======================================
        // HIỆU ỨNG TRANG TẾT
        // ======================================

        if (page === "tet") {
            requestAnimationFrame(() => {
                if (typeof window.initTetEffects === "function") {
                    window.initTetEffects();
                }
            });
        } else {
            if (typeof window.__tetEffectsCleanup === "function") {
                window.__tetEffectsCleanup();
            }
        }

        // ======================================
        // TRANG THÀNH VIÊN
        // ======================================

        if (page === "members") {
            if (typeof window.hienThiLinkTaiLieuBBB11 === "function") {
                window.hienThiLinkTaiLieuBBB11(
                    "thanhvien",
                    "taiLieuThanhVien"
                );
            } else {
                console.error(
                    "BBB11: Chưa có hàm hiển thị tài liệu thành viên."
                );
            }
        }

        // ======================================
        // TRANG QUẢN LÝ TÀI KHOẢN
        // ======================================

        if (page === "accounts") {
            if (typeof window.hienThiLinkTaiLieuBBB11 === "function") {
                window.hienThiLinkTaiLieuBBB11(
                    "taikhoan",
                    "taiLieuTaiKhoan"
                );
            } else {
                console.error(
                    "BBB11: Chưa có hàm hiển thị tài liệu tài khoản."
                );

                const taiLieu = document.getElementById(
                    "taiLieuTaiKhoan"
                );

                if (taiLieu) {
                    taiLieu.innerHTML =
                        "<p>Chức năng tài liệu đang được cập nhật.</p>";
                }
            }
        }

        // ======================================
        // TRANG TẠO CÂU HỎI AI
        // ======================================

        if (page === "aiGenerator") {
            content.innerHTML = window.aiGeneratorPage();
        }

        // ======================================
        // THƯ VIỆN ẢNH
        // ======================================

        if (
            page === "gallery" &&
            typeof window.loadGallery === "function"
        ) {
            window.loadGallery();
        }
        // ==========================================
// TRANG QUẢN LÝ ĐIỂM DANH
// ==========================================
if (page === "attendance") {
    if (typeof window.hienThiDiemDanh === "function") {
        window.hienThiDiemDanh();
    } else {
        console.error(
            "Chưa tìm thấy hàm hienThiDiemDanh(). Kiểm tra attendance.js."
        );

        const container = document.getElementById("pageContent");

        if (container) {
            container.innerHTML = `
                <div style="padding:20px;color:#b91c1c">
                    <h3>Chưa tải được chức năng điểm danh</h3>
                    <p>Vui lòng kiểm tra file attendance.js và thứ tự nạp script.</p>
                </div>
            `;
        }
    }

    return;
}

        // ======================================
        // TRANG QUẢN TRỊ
        // ======================================

        if (
            page === "admin" &&
            typeof capNhatBangDieuKhien === "function"
        ) {
            capNhatBangDieuKhien();
        }

        // ======================================
        // TRANG BÁO CÁO
        // ======================================

        if (page === "reports") {
            const input = document.getElementById("reportMonth");

            if (input) {
                input.value = new Date().toISOString().slice(0, 7);
            }

            if (typeof capNhatBaoCao === "function") {
                capNhatBaoCao();
            }
        }

        // ======================================
        // TRANG NGHỊ QUYẾT
        // ======================================

        if (page === "resolution") {
            if (
                typeof window.hienThiCanhBaoNghiQuyet === "function"
            ) {
                // Hiển thị cảnh báo trước
                window.hienThiCanhBaoNghiQuyet();
            } else {
                console.error(
                    "BBB11: Chưa tải được hàm cảnh báo nghị quyết."
                );
            }
        }

        // ======================================
        // TRANG TÀI KHOẢN
        // Không tự tải danh sách.
        // Người dùng nhấn nút để tải.
        // ======================================

        // ======================================
        // TRANG ĐIỂM DANH
        // ======================================

        if (
            page === "attendance" &&
            typeof xuLyTrang === "function"
        ) {
            xuLyTrang("attendance");
        }

        // ======================================
        // TRANG HOẠT ĐỘNG
        // ======================================

        if (
            page === "activities" &&
            typeof hienThiHoatDong === "function"
        ) {
            hienThiHoatDong();
        }

        // ======================================
        // TRANG ĐIỂM THI ĐUA
        // ======================================

        if (
            page === "score" &&
            typeof hienThiDiemThiDua === "function"
        ) {
            hienThiDiemThiDua();
        }

        // ======================================
        // TRANG XẾP HẠNG
        // ======================================

        if (page === "ranking") {
            if (typeof hienThiNganHangQuiz === "function") {
                hienThiNganHangQuiz();
            }

            if (typeof hienThiLichSuQuiz === "function") {
                hienThiLichSuQuiz();
            }

            if (typeof hienThiBangXepHang === "function") {
                hienThiBangXepHang();
            }
        }

        // ======================================
        // TRANG CÂU HỎI
        // ======================================

        if (
            page === "question" &&
            typeof xuLyTrang === "function"
        ) {
            xuLyTrang("question");
        }

    } catch (error) {
        console.error("Lỗi tải trang:", error);

        content.innerHTML = `
            <div class="page-box">
                <h2>Lỗi tải chức năng</h2>
                <p>${escapeHTML(error.message)}</p>
            </div>
        `;
    }
}

// ======================================
// HIỂN THỊ GIAO DIỆN
// ======================================

home.classList.add("hidden");
functionPage.classList.remove("hidden");
}

// Công khai hàm điều hướng cho các nút onclick trong HTML và module khác.
window.showPage = showPage;
window.showHome = showHome;
// ======================================
// 8. CÁC TRANG CHỨC NĂNG CƠ BẢN
// ======================================

function taoTrang(tieuDe, moTa) {
    return `
        <div class="page-box">
            <h2>${tieuDe}</h2>
            <p>${moTa}</p>
        </div>
    `;
}


function adminPage() {
    const ngay = new Date().toLocaleDateString("vi-VN", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });

    return `
        <div class="page-box admin-hub">

            <!-- BANNER ĐƠN VỊ -->
            <section class="bbb-hero">
                <div class="bbb-hero-glow"></div>

                <div class="bbb-hero-top">
                    <div class="bbb-emblem">
                        <i class="fa-solid fa-shield-halved"></i>
                    </div>

                    <div class="bbb-status">
                        <span class="bbb-live-dot"></span>
                        HỆ THỐNG ĐANG HOẠT ĐỘNG
                    </div>
                </div>

                <div class="bbb-hero-content">
                    <p class="bbb-eyebrow">
                        HỆ THỐNG QUẢN LÝ ĐẠI ĐỘI
                    </p>

                    <h1 class="bbb-animated-title">
                        TIỂU ĐOÀN 3
                    </h1>

                    <h2 class="bbb-unit-name">
                        ĐẠI ĐỘI 11
                    </h2>

                    <div class="bbb-gold-line"></div>

                    <p class="bbb-hero-subtitle">
                        KỶ LUẬT · TRÁCH NHIỆM · ĐOÀN KẾT · TIẾN BỘ
                    </p>

                    <p class="bbb-hero-date">
                        <i class="fa-regular fa-calendar-days"></i>
                        ${ngay}
                    </p>
                </div>

                <div class="bbb-hero-decoration">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                </div>
            </section>

            <!-- DÒNG CHỮ CHUYỂN ĐỘNG -->
            <div class="bbb-marquee">
                <div class="bbb-marquee-track">
                    <span>
                        <i class="fa-solid fa-star"></i>
                        CHỦ ĐỘNG HỌC TẬP
                    </span>
                    <span>
                        <i class="fa-solid fa-shield-halved"></i>
                        RÈN LUYỆN KỶ LUẬT
                    </span>
                    <span>
                        <i class="fa-solid fa-trophy"></i>
                        THI ĐUA QUYẾT THẮNG
                    </span>
                    <span>
                        <i class="fa-solid fa-flag"></i>
                        XÂY DỰNG ĐƠN VỊ VỮNG MẠNH
                    </span>

                    <span>
                        <i class="fa-solid fa-star"></i>
                        CHỦ ĐỘNG HỌC TẬP
                    </span>
                    <span>
                        <i class="fa-solid fa-shield-halved"></i>
                        RÈN LUYỆN KỶ LUẬT
                    </span>
                    <span>
                        <i class="fa-solid fa-trophy"></i>
                        THI ĐUA QUYẾT THẮNG
                    </span>
                    <span>
                        <i class="fa-solid fa-flag"></i>
                        XÂY DỰNG ĐƠN VỊ VỮNG MẠNH
                    </span>
                </div>
            </div>

            <!-- THÔNG TIN ĐƠN VỊ -->
            <section class="bbb-unit-section">
                <div class="bbb-section-heading">
                    <div>
                        <span class="bbb-section-kicker">
                            UNIT OVERVIEW
                        </span>
                        <h2>THÔNG TIN ĐƠN VỊ</h2>
                    </div>

                    <i class="fa-solid fa-building-shield"></i>
                </div>

                <div class="bbb-unit-grid">

                    <div class="bbb-unit-card">
                        <div class="bbb-unit-icon">
                            <i class="fa-solid fa-people-group"></i>
                        </div>
                        <div>
                            <span>ĐƠN VỊ</span>
                            <h3>ĐẠI ĐỘI 11</h3>
                            <p>Trực thuộc Tiểu đoàn 3</p>
                        </div>
                    </div>

                    <div class="bbb-unit-card">
                        <div class="bbb-unit-icon">
                            <i class="fa-solid fa-book-open-reader"></i>
                        </div>
                        <div>
                            <span>TRỌNG TÂM</span>
                            <h3>HỌC TẬP</h3>
                            <p>Rèn luyện, kỷ luật và sẵn sàng nhận nhiệm vụ</p>
                        </div>
                    </div>

                    <div class="bbb-unit-card">
                        <div class="bbb-unit-icon">
                            <i class="fa-solid fa-medal"></i>
                        </div>
                        <div>
                            <span>PHONG TRÀO</span>
                            <h3>THI ĐUA</h3>
                            <p>Phấn đấu hoàn thành nhiệm vụ</p>
                        </div>
                    </div>

                    <div class="bbb-unit-card">
                        <div class="bbb-unit-icon">
                            <i class="fa-solid fa-laptop-code"></i>
                        </div>
                        <div>
                            <span>NỀN TẢNG</span>
                            <h3>HỌC TẬP</h3>
                            <p>Quản lý và học tập trực tuyến</p>
                        </div>
                    </div>

                    
                </div>
            </section>

            <!-- 9 Ô CHỨC NĂNG -->
            <section class="bbb-functions-section">
                <div class="bbb-section-heading">
                    <div>
                        <span class="bbb-section-kicker">
                            DIGITAL COMMAND CENTER
                        </span>
                        <h2>TRUNG TÂM CHỨC NĂNG</h2>
                        <p>Chọn chức năng để bắt đầu sử dụng hệ thống</p>
                    </div>

                    <i class="fa-solid fa-table-cells-large"></i>
                </div>

                <div class="admin-hub-grid">

                
                    <button type="button"
                        class="admin-hub-card hub-orange"
                        onclick="showPage('resolution')">
                        <i class="fa-solid fa-book-open"></i>
                        <h3>HỌC TẬP NGHỊ QUYẾT</h3>
                        <p>Văn kiện và tài liệu</p>
                        <span class="hub-open">KHÁM PHÁ
                            <i class="fa-solid fa-arrow-right"></i>
                        </span>
                    </button>

                    <button type="button"
                        class="admin-hub-card hub-purple"
                        onclick="showPage('news')">
                        <i class="fa-solid fa-newspaper"></i>
                        <h3>ĐỌC BÁO VÀ NGHE TIN</h3>
                        <p>Thời sự - Tin tức</p>
                        <span class="hub-open">KHÁM PHÁ
                            <i class="fa-solid fa-arrow-right"></i>
                        </span>
                    </button>

                    <button type="button"
                        class="admin-hub-card hub-green"
                        onclick="showPage('music')">
                        <i class="fa-solid fa-music"></i>
                        <h3>KHO TÀNG ÂM NHẠC</h3>
                        <p>Bài hát truyền thống</p>
                        <span class="hub-open">KHÁM PHÁ
                            <i class="fa-solid fa-arrow-right"></i>
                        </span>
                    </button>

                    <button type="button"
                        class="admin-hub-card hub-blue"
                        onclick="showPage('quiz')">
                        <i class="fa-solid fa-clipboard-check"></i>
                        <h3>ĐẤU TRƯỜNG TRI THỨC</h3>
                        <p>Thử thách kiến thức, chinh phục cấp độ</p>
                        <span class="hub-open">THAM GIA
                            <i class="fa-solid fa-arrow-right"></i>
                        </span>
                    </button>

                    <button type="button"
                        class="admin-hub-card hub-crimson"
                        onclick="showPage('bac')">
                        <i class="fa-solid fa-sun"></i>
                        <h3>LỜI BÁC HỒ DẠY</h3>
                        <p>Học tập và làm theo</p>
                        <span class="hub-open">KHÁM PHÁ
                            <i class="fa-solid fa-arrow-right"></i>
                        </span>
                    </button>
                </div>
            </section>

            <!-- CHÂN TRANG -->
            <footer class="bbb-modern-footer">
                <div class="bbb-footer-symbol">
                    <i class="fa-solid fa-shield-halved"></i>
                </div>
                <div>
                    <strong>ĐẠI ĐỘI 11 DIGITAL</strong>
                    <p>ĐOÀN KẾT - KỶ LUẬT - TRÁCH NHIỆM - TIẾN BỘ</p>
                </div>
            </footer>

        </div>
    `;
}


// CẬP NHẬT THỐNG KÊ QUẢN TRỊ
function capNhatBangDieuKhien() {

    const members = docDuLieu("bbb11_thanhvien");
    const attendance = docDuLieu("bbb11_attendance");
    const activities = docDuLieu("bbb11_activities");
    const music = docDuLieu("bbb11_music");
    const questions = docDuLieu("bbb11_questions");
    const scores = docDuLieu("bbb11_scores");

    const today = new Date().toLocaleDateString("en-CA");

    const todayAttendance = attendance.filter(
        item => item.date === today
    );

    const present = todayAttendance.filter(
        item => item.status === "present"
    ).length;

    const setValue = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };

    setValue("adminMembers", members.length);
    setValue("adminPresent", present);
    setValue("adminActivities", activities.length);
    setValue("adminMusic", music.length);
    setValue("adminQuestions", questions.length);
    setValue("adminScores", scores.length);

    setValue(
        "adminDate",
        "Ngày cập nhật: " + new Date().toLocaleDateString("vi-VN")
    );
}





function accountsPage() {
    return `
        <div class="page-box">
            <h2>QUẢN LÝ TÀI KHOẢN ĐẠI ĐỘI 11</h2>

            <p>Danh sách tài khoản thành viên Đại đội 11.</p>
            <h3>📚 TÀI LIỆU TÀI KHOẢN</h3>
<div id="taiLieuTaiKhoan">
    Đang tải danh sách tài liệu...
</div>

            <button class="action-button"
                onclick="hienThiTaiKhoan()">
                TẢI DANH SÁCH TÀI KHOẢN
            </button>

            <div id="danhSachTaiKhoan">
                <p>Nhấn nút để tải danh sách.</p>
            </div>
        </div>
    `;
}

function membersPage() {
    return `
        <div class="page-box">
            <h2>DANH SÁCH THÀNH VIÊN BBB11</h2>
            <h3>📚 TÀI LIỆU THÀNH VIÊN</h3>
<div id="taiLieuThanhVien">
    Đang tải danh sách tài liệu...
</div>

            <p>Quản lý quân số thành viên Đại đội 11.</p>

            <button class="action-button"
                onclick="hienThiThanhVien()">
                TẢI DANH SÁCH THÀNH VIÊN
            </button>

            <div id="danhSachThanhVien">
                <p>Nhấn nút để tải danh sách.</p>
            </div>
        </div>
    `;
}





/* ==========================================
   BBB11 - THỰC HÀNH CÔNG NGHỆ SỐ
   Giữ tên attendancePage để tương thích menu cũ
========================================== */

const bbb11DigitalLessons = [
    {
        id: "internet",
        icon: "fa-globe",
        title: "Khai thác Internet",
        level: "Cơ bản",
        duration: "10 phút",
        description: "Thực hành tìm kiếm và đánh giá thông tin trên mạng.",
        steps: [
            "Mở trình duyệt web trên máy tính hoặc điện thoại.",
            "Tìm kiếm một thông tin bằng từ khóa cụ thể.",
            "Đối chiếu thông tin với ít nhất hai nguồn đáng tin cậy.",
            "Kiểm tra ngày đăng, tác giả và nguồn xuất bản."
        ],
        question: "Khi tìm thấy một thông tin quan trọng trên mạng, bạn nên làm gì?",
        options: [
            "Chia sẻ ngay cho mọi người",
            "Kiểm tra nguồn và đối chiếu thông tin",
            "Tin ngay nếu tiêu đề hấp dẫn"
        ],
        answer: 1,
        explanation: "Cần kiểm tra nguồn, thời điểm đăng và đối chiếu thông tin trước khi sử dụng."
    },
    {
        id: "security",
        icon: "fa-shield-halved",
        title: "An toàn thông tin",
        level: "Quan trọng",
        duration: "10 phút",
        description: "Nhận biết lừa đảo, bảo vệ tài khoản và dữ liệu cá nhân.",
        steps: [
            "Kiểm tra địa chỉ người gửi và đường link đáng ngờ.",
            "Sử dụng mật khẩu dài, riêng biệt cho từng tài khoản.",
            "Bật xác thực hai yếu tố khi có thể.",
            "Không cung cấp mật khẩu hoặc mã OTP cho người khác.",
            "Báo cáo đường link đáng ngờ theo quy định của đơn vị."
        ],
        question: "Một người lạ yêu cầu bạn gửi mã OTP để xác minh tài khoản. Bạn nên làm gì?",
        options: [
            "Gửi ngay để tránh bị khóa tài khoản",
            "Chỉ gửi nếu người đó biết họ tên mình",
            "Không cung cấp mã và xác minh qua kênh chính thức"
        ],
        answer: 2,
        explanation: "Không chia sẻ mã OTP. Hãy xác minh yêu cầu qua kênh chính thức."
    },
    {
        id: "office",
        icon: "fa-file-lines",
        title: "Soạn thảo và bảng tính",
        level: "Thực hành",
        duration: "15 phút",
        description: "Rèn luyện kỹ năng tạo văn bản, bảng tính và báo cáo.",
        steps: [
            "Mở một công cụ soạn thảo văn bản.",
            "Tạo văn bản có tiêu đề, nội dung và định dạng rõ ràng.",
            "Tạo bảng tính gồm các cột STT, Họ tên và Kết quả.",
            "Thử sử dụng công thức SUM để tính tổng.",
            "Lưu tệp vào đúng vị trí và đặt tên dễ nhận biết."
        ],
        question: "Trong bảng tính, hàm SUM dùng để làm gì?",
        options: [
            "Tính tổng các giá trị",
            "Chèn hình ảnh",
            "Thay đổi kiểu chữ"
        ],
        answer: 0,
        explanation: "SUM là hàm tính tổng các số trong vùng dữ liệu được chọn."
    },
    {
        id: "ai",
        icon: "fa-robot",
        title: "Ứng dụng AI hiệu quả",
        level: "Nâng cao",
        duration: "15 phút",
        description: "Thực hành đặt câu lệnh rõ ràng và kiểm chứng kết quả AI.",
        steps: [
            "Xác định mục tiêu cần giải quyết.",
            "Viết yêu cầu rõ ràng, nêu bối cảnh và định dạng mong muốn.",
            "Đọc lại câu trả lời và kiểm tra các dữ kiện quan trọng.",
            "Không nhập tài liệu mật hoặc dữ liệu cá nhân nhạy cảm.",
            "Chỉnh sửa kết quả và chịu trách nhiệm về nội dung sử dụng."
        ],
        question: "Khi AI đưa ra một thông tin quan trọng, bạn nên làm gì?",
        options: [
            "Sử dụng ngay mà không cần kiểm tra",
            "Kiểm chứng thông tin bằng nguồn đáng tin cậy",
            "Cung cấp toàn bộ tài liệu mật để AI trả lời tốt hơn"
        ],
        answer: 1,
        explanation: "AI có thể trả lời sai. Cần kiểm chứng thông tin và bảo vệ dữ liệu."
    }
];

function bbb11DigitalReadProgress() {
    try {
        const data = JSON.parse(
            localStorage.getItem("bbb11_digital_progress") || "[]"
        );

        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

function bbb11DigitalSaveProgress(id) {
    const completed = bbb11DigitalReadProgress();

    if (!completed.includes(id)) {
        completed.push(id);

        localStorage.setItem(
            "bbb11_digital_progress",
            JSON.stringify(completed)
        );
    }
}


/* ===========================================
   BBB11 DIGITAL LAB - PHÒNG THỰC HÀNH SỐ
   Chạy trên GitHub Pages, không cần backend
=========================================== */

function bbb11LabRead(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch {
        return fallback;
    }
}

function bbb11LabSave(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function bbb11LabEscape(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function bbb11LabStats() {
    return bbb11LabRead("bbb11_lab_stats", {
        xp: 0,
        completed: [],
        scores: {}
    });
}

function bbb11LabAward(id, points) {
    const stats = bbb11LabStats();

    if (!stats.completed.includes(id)) {
        stats.completed.push(id);
        stats.xp += points;
    }

    bbb11LabSave("bbb11_lab_stats", stats);
}

function attendancePage() {
    const stats = bbb11LabStats();

    const tasks = [
        ["document", "fa-file-lines", "Xưởng văn bản",
            "Tạo văn bản và xem trước báo cáo", 20],
        ["data", "fa-table-cells", "Phòng dữ liệu",
            "Nhập dữ liệu, tính toán và thống kê", 30],
        ["cyber", "fa-shield-halved", "Phòng an ninh mạng",
            "Xử lý tình huống lừa đảo mô phỏng", 20],
        ["prompt", "fa-robot", "Xưởng sáng tạo AI",
            "Tạo câu lệnh AI có cấu trúc", 20],
        ["quiz", "fa-brain", "Thử thách kỹ năng số",
            "Kiểm tra kiến thức tổng hợp", 10]
    ];

    const percent = Math.round(
        stats.completed.length / tasks.length * 100
    );

    return `
    <style>
        .lab-shell {
            color: var(--text-color, #e8eefc);
            font-family: Arial, sans-serif;
            padding: 12px 0 28px;
        }
        .lab-hero {
            background: linear-gradient(120deg,#101a38,#173e70,#164e63);
            border: 1px solid #345b85;
            border-radius: 20px;
            padding: 26px;
            color: white;
            margin-bottom: 20px;
        }
        .lab-eyebrow {
            color: #67e8f9;
            letter-spacing: 2px;
            font-size: 12px;
            font-weight: bold;
        }
        .lab-hero h2 { font-size: 27px; margin: 12px 0; }
        .lab-hero p { line-height: 1.7; }
        .lab-progress {
            height: 9px;
            background: #334155;
            border-radius: 20px;
            overflow: hidden;
            margin: 12px 0;
        }
        .lab-progress span {
            display: block;
            height: 100%;
            background: linear-gradient(90deg,#22d3ee,#818cf8);
            border-radius: 20px;
        }
        .lab-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit,minmax(210px,1fr));
            gap: 14px;
            margin: 16px 0 24px;
        }
        .lab-card {
            border: 1px solid #334155;
            background: var(--card-bg, #172033);
            border-radius: 15px;
            padding: 18px;
            min-width: 0;
        }
        .lab-card h3 { margin: 12px 0 8px; }
        .lab-icon {
            width: 44px;
            height: 44px;
            border-radius: 12px;
            display: grid;
            place-items: center;
            background: #173e70;
            color: #67e8f9;
            font-size: 21px;
        }
        .lab-muted { opacity: .75; line-height: 1.65; }
        .lab-button {
            background: #0e7490;
            color: white;
            border: 0;
            padding: 11px 15px;
            border-radius: 9px;
            cursor: pointer;
            margin: 5px 5px 5px 0;
            font-weight: 600;
        }
        .lab-button:hover { filter: brightness(1.2); }
        .lab-button.secondary { background: #334155; }
        .lab-input, .lab-area, .lab-select {
            display: block;
            width: 100%;
            box-sizing: border-box;
            background: var(--input-bg, #0f172a);
            color: var(--text-color, #f1f5f9);
            border: 1px solid #475569;
            border-radius: 9px;
            padding: 11px;
            margin: 8px 0 14px;
        }
        .lab-area { min-height: 110px; resize: vertical; }
        .lab-output {
            background: #0b1220;
            color: #dbeafe;
            border: 1px solid #334155;
            padding: 16px;
            border-radius: 12px;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
            line-height: 1.7;
            min-height: 65px;
        }
        .lab-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin: 18px 0;
        }
        .lab-section { margin-top: 20px; }
        .lab-table { width: 100%; border-collapse: collapse; }
        .lab-table th, .lab-table td {
            border-bottom: 1px solid #475569;
            padding: 9px;
            text-align: left;
        }
        .lab-table input { min-width: 65px; width: 90%; }
        .lab-choice {
            display: block;
            padding: 12px;
            border: 1px solid #475569;
            border-radius: 10px;
            margin: 9px 0;
            cursor: pointer;
        }
        .lab-choice input { margin-right: 8px; }
        .lab-badge {
            display: inline-block;
            background: #164e63;
            color: #a5f3fc;
            padding: 5px 9px;
            border-radius: 20px;
            font-size: 12px;
        }
        @media(max-width:600px) {
            .lab-hero { padding: 19px; }
            .lab-hero h2 { font-size: 22px; }
            .lab-card { padding: 14px; }
        }
    </style>

    <div class="lab-shell">
        <div class="lab-hero">
            <div class="lab-eyebrow">BBB11 • DIGITAL SKILLS CENTER</div>
            <h2>PHÒNG THỰC HÀNH CÔNG NGHỆ SỐ</h2>
            <p>
                Học bằng trải nghiệm. Làm sản phẩm thực tế.
                Rèn kỹ năng số trong môi trường mô phỏng an toàn.
            </p>
            <span class="lab-badge">DIGITAL LAB 1.0</span>

            <div style="margin-top:22px">
                <strong>TIẾN ĐỘ RÈN LUYỆN: ${percent}%</strong>
                <div class="lab-progress">
                    <span style="width:${percent}%"></span>
                </div>
                <p>⭐ ${stats.xp} điểm kỹ năng
                    · ${stats.completed.length}/${tasks.length} nhiệm vụ hoàn thành</p>
            </div>

            <button class="lab-button"
                onclick="bbb11LabOpen('document')">
                <i class="fa-solid fa-rocket"></i>
                BẮT ĐẦU THỰC HÀNH
            </button>
        </div>

        <div class="lab-grid">
            <div class="lab-card">
                <div class="lab-icon"><i class="fa-solid fa-bolt"></i></div>
                <h3>${stats.xp} XP</h3>
                <p class="lab-muted">Điểm kinh nghiệm tích lũy</p>
            </div>
            <div class="lab-card">
                <div class="lab-icon"><i class="fa-solid fa-medal"></i></div>
                <h3>${stats.completed.length} / ${tasks.length}</h3>
                <p class="lab-muted">Nhiệm vụ đã hoàn thành</p>
            </div>
            <div class="lab-card">
                <div class="lab-icon"><i class="fa-solid fa-layer-group"></i></div>
                <h3>${percent >= 100 ? "Chuyên gia số" :
                    percent >= 60 ? "Thành thạo" :
                    percent >= 20 ? "Đang tiến bộ" : "Tân binh số"}</h3>
                <p class="lab-muted">Cấp độ kỹ năng hiện tại</p>
            </div>
        </div>

        <h3><i class="fa-solid fa-graduation-cap"></i>
            CHỌN PHÒNG THỰC HÀNH</h3>

        <div class="lab-grid">
            ${tasks.map(task => `
                <div class="lab-card">
                    <div class="lab-icon">
                        <i class="fa-solid ${task[1]}"></i>
                    </div>
                    <h3>${task[2]}</h3>
                    <p class="lab-muted">${task[3]}</p>
                    <p>${stats.completed.includes(task[0])
                        ? "✅ Đã hoàn thành"
                        : "🟦 Chưa hoàn thành"}</p>
                    <button class="lab-button"
                        onclick="bbb11LabOpen('${task[0]}')">
                        ${stats.completed.includes(task[0])
                            ? "LÀM LẠI"
                            : "VÀO THỰC HÀNH"}
                    </button>
                </div>
            `).join("")}
        </div>

        <div id="bbb11LabWorkspace" class="lab-section"></div>

        <div class="lab-card lab-section">
            <h3><i class="fa-solid fa-list-check"></i>
                NHIỆM VỤ CỦA BẠN</h3>
            ${tasks.map(task => `
                <p>${stats.completed.includes(task[0]) ? "✅" : "⬜"}
                    ${task[2]} — ${task[4]} điểm</p>
            `).join("")}
            <p class="lab-muted">
                Tiến độ đang được lưu trên trình duyệt của thiết bị này.
            </p>
        </div>
    </div>`;
}

function bbb11LabOpen(id) {
    const workspace = document.getElementById("bbb11LabWorkspace");
    if (!workspace) return;

    const views = {
        document: bbb11LabDocumentView,
        data: bbb11LabDataView,
        cyber: bbb11LabCyberView,
        prompt: bbb11LabPromptView,
        quiz: bbb11LabQuizView
    };

    if (!views[id]) return;

    workspace.innerHTML = views[id]();
    workspace.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* PHÒNG 1: TẠO VĂN BẢN VÀ BÁO CÁO */

function bbb11LabDocumentView() {
    return `
    <div class="lab-card">
        <span class="lab-badge">THỰC HÀNH 01</span>
        <h3>📝 XƯỞNG TẠO BÁO CÁO</h3>
        <p class="lab-muted">
            Nhập nội dung, tạo báo cáo và xem trước sản phẩm ngay bên dưới.
        </p>

        <label>Tiêu đề báo cáo</label>
        <input class="lab-input" id="labDocTitle"
            placeholder="Ví dụ: Báo cáo kết quả học tập">

        <label>Người thực hiện</label>
        <input class="lab-input" id="labDocAuthor"
            placeholder="Nhập tên người thực hiện">

        <label>Nội dung báo cáo</label>
        <textarea class="lab-area" id="labDocBody"
            placeholder="Nhập mục tiêu, kết quả, nhận xét và đề xuất..."></textarea>

        <button class="lab-button"
            onclick="bbb11LabPreviewDocument()">XEM TRƯỚC BÁO CÁO</button>
        <button class="lab-button secondary"
            onclick="bbb11LabDownloadDocument()">TẢI TỆP TXT</button>

        <h4>BẢN XEM TRƯỚC</h4>
        <div id="labDocPreview" class="lab-output">
            Báo cáo của bạn sẽ xuất hiện tại đây.
        </div>
    </div>`;
}

function bbb11LabPreviewDocument() {
    const title = document.getElementById("labDocTitle").value.trim();
    const author = document.getElementById("labDocAuthor").value.trim();
    const body = document.getElementById("labDocBody").value.trim();
    const preview = document.getElementById("labDocPreview");

    if (!title || !body) {
        alert("Hãy nhập tiêu đề và nội dung báo cáo.");
        return;
    }

    preview.textContent =
        title.toUpperCase() + "\n\n" +
        "Người thực hiện: " + (author || "Chưa điền") + "\n\n" +
        body;

    bbb11LabAward("document", 20);
}

function bbb11LabDownloadDocument() {
    const title = document.getElementById("labDocTitle").value.trim();
    const author = document.getElementById("labDocAuthor").value.trim();
    const body = document.getElementById("labDocBody").value.trim();

    if (!title || !body) {
        alert("Hãy nhập nội dung báo cáo trước khi tải.");
        return;
    }

    const blob = new Blob(
        [title + "\n\nNgười thực hiện: " + author + "\n\n" + body],
        { type: "text/plain;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "bao-cao-BBB11.txt";
    link.click();
    URL.revokeObjectURL(url);

    bbb11LabAward("document", 20);
}

/* PHÒNG 2: BẢNG TÍNH VÀ THỐNG KÊ */

function bbb11LabDataView() {
    return `
    <div class="lab-card">
        <span class="lab-badge">THỰC HÀNH 02</span>
        <h3>📊 PHÒNG DỮ LIỆU</h3>
        <p class="lab-muted">
            Thử nhập số liệu mẫu, chỉnh sửa giá trị và tính tổng.
            Đây là dữ liệu giả lập phục vụ học tập.
        </p>

        <div style="overflow-x:auto">
            <table class="lab-table">
                <thead>
                    <tr><th>Hạng mục</th><th>Số lượng</th><th>Đơn giá mẫu</th></tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Thiết bị A</td>
                        <td><input class="lab-input" type="number" min="0"
                            id="labQty1" value="3" oninput="bbb11LabCalculate()"></td>
                        <td><input class="lab-input" type="number" min="0"
                            id="labPrice1" value="100" oninput="bbb11LabCalculate()"></td>
                    </tr>
                    <tr>
                        <td>Thiết bị B</td>
                        <td><input class="lab-input" type="number" min="0"
                            id="labQty2" value="5" oninput="bbb11LabCalculate()"></td>
                        <td><input class="lab-input" type="number" min="0"
                            id="labPrice2" value="50" oninput="bbb11LabCalculate()"></td>
                    </tr>
                    <tr>
                        <td>Thiết bị C</td>
                        <td><input class="lab-input" type="number" min="0"
                            id="labQty3" value="2" oninput="bbb11LabCalculate()"></td>
                        <td><input class="lab-input" type="number" min="0"
                            id="labPrice3" value="200" oninput="bbb11LabCalculate()"></td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="lab-output" id="labDataResult">
            Tổng số lượng: 10
            Tổng giá trị: 950 đơn vị
        </div>

        <button class="lab-button"
            onclick="bbb11LabAward('data',30); alert('Đã ghi nhận hoàn thành bài thực hành!');">
            HOÀN THÀNH BÀI TẬP
        </button>
    </div>`;
}

function bbb11LabCalculate() {
    let quantityTotal = 0;
    let valueTotal = 0;

    for (let i = 1; i <= 3; i++) {
        const qty = Number(document.getElementById("labQty" + i).value);
        const price = Number(document.getElementById("labPrice" + i).value);

        if (!Number.isFinite(qty) || !Number.isFinite(price) ||
            qty < 0 || price < 0) {
            document.getElementById("labDataResult").textContent =
                "Vui lòng nhập số không âm hợp lệ.";
            return;
        }

        quantityTotal += qty;
        valueTotal += qty * price;
    }

    document.getElementById("labDataResult").textContent =
        "Tổng số lượng: " + quantityTotal +
        "\nTổng giá trị: " + valueTotal.toLocaleString("vi-VN") +
        " đơn vị";
}

/* PHÒNG 3: MÔ PHỎNG AN NINH MẠNG */

function bbb11LabCyberView() {
    return `
    <div class="lab-card">
        <span class="lab-badge">MÔ PHỎNG 03</span>
        <h3>🛡️ PHÁT HIỆN EMAIL ĐÁNG NGỜ</h3>
        <p class="lab-muted">
            Tình huống hoàn toàn giả lập. Không có email thật hoặc tài khoản
            thật được kết nối.
        </p>

        <div class="lab-output">
            NGƯỜI GỬI: bo-phan-ho-tro@example.invalid
            TIÊU ĐỀ: Tài khoản sẽ bị khóa trong 10 phút!
            
            NỘI DUNG:
            "Bạn phải xác minh ngay bằng đường link bên dưới
            và cung cấp mật khẩu cùng mã OTP để giữ tài khoản."
            
            DẤU HIỆU: Đe dọa khẩn cấp, yêu cầu mật khẩu và OTP.
        </div>

        <h4>BẠN SẼ XỬ LÝ THẾ NÀO?</h4>

        <label class="lab-choice">
            <input type="radio" name="labCyberChoice" value="0">
            Bấm link và nhập thông tin để giữ tài khoản.
        </label>

        <label class="lab-choice">
            <input type="radio" name="labCyberChoice" value="1">
            Không bấm link, không cung cấp thông tin và xác minh qua kênh chính thức.
        </label>

        <label class="lab-choice">
            <input type="radio" name="labCyberChoice" value="2">
            Chuyển tiếp email cho đồng đội để mọi người thử.
        </label>

        <button class="lab-button"
            onclick="bbb11LabCheckCyber()">KIỂM TRA QUYẾT ĐỊNH</button>

        <div id="labCyberResult"></div>
    </div>`;
}

function bbb11LabCheckCyber() {
    const choice = document.querySelector(
        'input[name="labCyberChoice"]:checked'
    );

    if (!choice) {
        alert("Hãy chọn cách xử lý.");
        return;
    }

    const correct = choice.value === "1";
    const result = document.getElementById("labCyberResult");

    result.textContent = correct
        ? "CHÍNH XÁC. Không sử dụng đường link đáng ngờ, không chia sẻ mật khẩu hoặc OTP. Hãy xác minh qua kênh chính thức và báo cáo theo quy định."
        : "CHƯA AN TOÀN. Hãy cảnh giác với lời đe dọa khẩn cấp và yêu cầu cung cấp mật khẩu hoặc OTP. Không mở link; xác minh độc lập qua kênh chính thức.";

    result.className = "lab-output";

    if (correct) bbb11LabAward("cyber", 20);
}

/* PHÒNG 4: XÂY DỰNG PROMPT AI */

function bbb11LabPromptView() {
    return `
    <div class="lab-card">
        <span class="lab-badge">SÁNG TẠO 04</span>
        <h3>🤖 XƯỞNG THIẾT KẾ PROMPT AI</h3>
        <p class="lab-muted">
            Xây dựng yêu cầu rõ ràng để dùng với công cụ AI mà bạn được phép sử dụng.
            Công cụ này tạo prompt, không tự gửi dữ liệu đến AI.
        </p>

        <label>Mục tiêu</label>
        <input id="labPromptGoal" class="lab-input"
            placeholder="Ví dụ: Soạn kế hoạch học tập">

        <label>Bối cảnh</label>
        <textarea id="labPromptContext" class="lab-area"
            placeholder="Mô tả tình huống, đối tượng và yêu cầu..."></textarea>

        <label>Định dạng kết quả</label>
        <select id="labPromptFormat" class="lab-select">
            <option>Bảng gồm các cột</option>
            <option>Danh sách từng bước</option>
            <option>Báo cáo có tiêu đề</option>
            <option>Bài thuyết trình</option>
        </select>

        <label>Yêu cầu bổ sung</label>
        <input id="labPromptRules" class="lab-input"
            placeholder="Ví dụ: Ngắn gọn, dễ hiểu, có ví dụ">

        <button class="lab-button" onclick="bbb11LabBuildPrompt()">
            TẠO PROMPT
        </button>
        <button class="lab-button secondary"
            onclick="bbb11LabCopyPrompt()">SAO CHÉP PROMPT</button>

        <div id="labPromptResult" class="lab-output">
            Prompt hoàn chỉnh sẽ xuất hiện ở đây.
        </div>
    </div>`;
}

function bbb11LabBuildPrompt() {
    const goal = document.getElementById("labPromptGoal").value.trim();
    const context = document.getElementById("labPromptContext").value.trim();
    const format = document.getElementById("labPromptFormat").value;
    const rules = document.getElementById("labPromptRules").value.trim();

    if (!goal || !context) {
        alert("Hãy điền mục tiêu và bối cảnh.");
        return;
    }

    const prompt =
        "VAI TRÒ VÀ NHIỆM VỤ\n" + goal +
        "\n\nBỐI CẢNH\n" + context +
        "\n\nĐỊNH DẠNG ĐẦU RA\n" + format +
        "\n\nYÊU CẦU BỔ SUNG\n" + (rules || "Trình bày rõ ràng, chính xác.") +
        "\n\nLƯU Ý\nNêu rõ điểm chưa chắc chắn; không tự bịa dữ kiện.";

    document.getElementById("labPromptResult").textContent = prompt;
    bbb11LabAward("prompt", 20);
}

async function bbb11LabCopyPrompt() {
    const text = document.getElementById("labPromptResult").textContent;

    if (!text || text.includes("Prompt hoàn chỉnh")) {
        alert("Hãy tạo prompt trước.");
        return;
    }

    try {
        await navigator.clipboard.writeText(text);
        alert("Đã sao chép prompt.");
    } catch {
        alert("Không thể tự sao chép trên trình duyệt này. Hãy chọn và sao chép văn bản thủ công.");
    }
}

/* PHÒNG 5: KIỂM TRA KIẾN THỨC */


/* ============================================
   BBB11 DIGITAL LAB - NGÂN HÀNG 40 CÂU HỎI
============================================ */

const bbb11LabQuestionBank = [
    // AN TOÀN THÔNG TIN
    {
        cat: "An toàn thông tin",
        level: 1,
        q: "Mã OTP nên được xử lý như thế nào?",
        a: ["Chia sẻ với người tự xưng là nhân viên hỗ trợ",
            "Giữ bí mật, không chia sẻ cho người khác",
            "Đăng lên nhóm để nhờ kiểm tra",
            "Dùng chung cho mọi tài khoản"],
        c: 1,
        e: "OTP là mã xác thực nhạy cảm. Không chia sẻ mã cho bất kỳ ai."
    },
    {
        cat: "An toàn thông tin",
        level: 1,
        q: "Mật khẩu nào an toàn hơn?",
        a: ["12345678", "password", "Abc123", "Một mật khẩu dài, riêng biệt và khó đoán"],
        c: 3,
        e: "Nên dùng mật khẩu dài, riêng biệt, khó đoán và trình quản lý mật khẩu đáng tin cậy."
    },
    {
        cat: "An toàn thông tin",
        level: 1,
        q: "Bạn nhận được email báo trúng thưởng nhưng yêu cầu trả phí trước. Nên làm gì?",
        a: ["Chuyển tiền ngay", "Gửi thêm thông tin cá nhân",
            "Kiểm tra nguồn và không trả tiền khi chưa xác minh",
            "Chuyển tiếp cho tất cả bạn bè"],
        c: 2,
        e: "Lời mời trúng thưởng kèm yêu cầu trả phí có thể là dấu hiệu lừa đảo."
    },
    {
        cat: "An toàn thông tin",
        level: 2,
        q: "Khi phát hiện tài khoản có đăng nhập bất thường, bạn nên làm gì trước?",
        a: ["Bỏ qua", "Dùng thiết bị an toàn đổi mật khẩu và kiểm tra phiên đăng nhập",
            "Đăng công khai mật khẩu cũ", "Tắt mọi biện pháp bảo mật"],
        c: 1,
        e: "Bảo vệ tài khoản bằng cách đổi mật khẩu, thu hồi phiên lạ và bật xác thực đa yếu tố."
    },
    {
        cat: "An toàn thông tin",
        level: 2,
        q: "Xác thực đa yếu tố giúp ích điều gì?",
        a: ["Tăng thêm lớp bảo vệ tài khoản",
            "Làm Internet nhanh hơn", "Tự động xóa virus",
            "Thay thế mọi bản sao lưu"],
        c: 0,
        e: "Xác thực đa yếu tố yêu cầu thêm bằng chứng xác minh ngoài mật khẩu."
    },
    {
        cat: "An toàn thông tin",
        level: 2,
        q: "Khi dùng Wi-Fi công cộng, cách nào an toàn hơn?",
        a: ["Tắt khóa màn hình", "Chia sẻ tệp cho mọi người",
            "Tránh giao dịch nhạy cảm trên mạng không đáng tin và dùng kết nối an toàn",
            "Tắt mọi cập nhật bảo mật"],
        c: 2,
        e: "Hãy ưu tiên kết nối đáng tin cậy, HTTPS và tránh thao tác nhạy cảm trên mạng đáng ngờ."
    },

    // INTERNET VÀ KIỂM CHỨNG TIN
    {
        cat: "Internet",
        level: 1,
        q: "Khi đọc tin tức trên mạng, điều gì nên kiểm tra?",
        a: ["Chỉ số lượt thích", "Nguồn đăng, tác giả, ngày đăng và bằng chứng",
            "Màu sắc tiêu đề", "Số biểu tượng cảm xúc"],
        c: 1,
        e: "Nguồn, thời gian và bằng chứng giúp đánh giá độ tin cậy của thông tin."
    },
    {
        cat: "Internet",
        level: 1,
        q: "HTTPS trên địa chỉ website cho biết điều gì?",
        a: ["Website chắc chắn không lừa đảo",
            "Mọi nội dung trên trang đều đúng",
            "Kết nối được mã hóa, nhưng không bảo đảm trang web đáng tin",
            "Máy tính không thể nhiễm mã độc"],
        c: 2,
        e: "HTTPS bảo vệ kết nối, nhưng website lừa đảo vẫn có thể sử dụng HTTPS."
    },
    {
        cat: "Internet",
        level: 1,
        q: "Cách tìm kiếm thông tin hiệu quả hơn là gì?",
        a: ["Dùng từ khóa cụ thể, phù hợp mục tiêu",
            "Nhập một câu thật dài không liên quan",
            "Chỉ xem kết quả đầu tiên",
            "Không kiểm tra nguồn"],
        c: 0,
        e: "Từ khóa rõ ràng giúp thu hẹp kết quả và tìm thông tin phù hợp."
    },
    {
        cat: "Internet",
        level: 2,
        q: "Một hình ảnh được chia sẻ rộng rãi có chứng minh tin đó đúng không?",
        a: ["Có, nếu nhiều người chia sẻ",
            "Có, nếu ảnh rõ nét", "Có, nếu có nhiều bình luận",
            "Không, cần kiểm tra nguồn gốc và ngữ cảnh"],
        c: 3,
        e: "Hình ảnh có thể cũ, bị chỉnh sửa hoặc được sử dụng sai ngữ cảnh."
    },
    {
        cat: "Internet",
        level: 2,
        q: "Bạn nên làm gì khi phát hiện tin sai lệch?",
        a: ["Chia sẻ nhanh", "Kiểm tra nguồn, không phát tán và báo cáo khi phù hợp",
            "Thêm nội dung chưa kiểm chứng", "Tạo tài khoản giả để tranh luận"],
        c: 1,
        e: "Không phát tán thông tin chưa xác minh; sử dụng kênh báo cáo phù hợp."
    },

    // VĂN BẢN VÀ BẢNG TÍNH
    {
        cat: "Văn phòng số",
        level: 1,
        q: "Trong trình soạn thảo, Ctrl+C thường dùng để làm gì?",
        a: ["Dán", "Sao chép", "Lưu", "In"],
        c: 1,
        e: "Ctrl+C sao chép nội dung được chọn."
    },
    {
        cat: "Văn phòng số",
        level: 1,
        q: "Ctrl+Z thường có chức năng gì?",
        a: ["Hoàn tác thao tác gần nhất", "In tài liệu",
            "Đóng máy tính", "Mở trình duyệt"],
        c: 0,
        e: "Ctrl+Z thường dùng để hoàn tác thao tác trước đó."
    },
    {
        cat: "Văn phòng số",
        level: 1,
        q: "Hàm SUM trong bảng tính dùng để làm gì?",
        a: ["Đếm chữ", "Tạo biểu đồ",
            "Tính tổng các giá trị", "Đổi màu màn hình"],
        c: 2,
        e: "SUM tính tổng các giá trị số trong vùng dữ liệu."
    },
    {
        cat: "Văn phòng số",
        level: 1,
        q: "Công thức bảng tính thường bắt đầu bằng ký tự nào?",
        a: ["#", "=", "@@", "!!"],
        c: 1,
        e: "Trong Excel và nhiều ứng dụng bảng tính, công thức bắt đầu bằng dấu bằng."
    },
    {
        cat: "Văn phòng số",
        level: 2,
        q: "Bạn muốn tính trung bình điểm của các ô B2 đến B6. Công thức nào phù hợp?",
        a: ["=SUM(B2:B6)", "=COUNT(B2:B6)",
            "=AVERAGE(B2:B6)", "=MAX(B2:B6)"],
        c: 2,
        e: "AVERAGE tính giá trị trung bình của vùng dữ liệu số."
    },
    {
        cat: "Văn phòng số",
        level: 2,
        q: "Trước khi chia sẻ bảng tính báo cáo, bạn nên làm gì?",
        a: ["Kiểm tra dữ liệu, công thức và quyền truy cập",
            "Xóa tất cả tiêu đề", "Chia sẻ công khai mọi dữ liệu",
            "Bỏ qua lỗi công thức"],
        c: 0,
        e: "Kiểm tra tính chính xác và quyền truy cập giúp hạn chế sai sót và rò rỉ dữ liệu."
    },

    // AI VÀ PROMPT
    {
        cat: "Trí tuệ nhân tạo",
        level: 1,
        q: "AI có thể tạo ra thông tin không chính xác không?",
        a: ["Không bao giờ", "Chỉ khi mất Internet",
            "Có, nên kiểm chứng thông tin quan trọng", "Chỉ khi người dùng viết dài"],
        c: 2,
        e: "AI có thể tạo ra nội dung sai hoặc thiếu căn cứ. Cần xác minh thông tin quan trọng."
    },
    {
        cat: "Trí tuệ nhân tạo",
        level: 1,
        q: "Một prompt hiệu quả thường cần gì?",
        a: ["Mục tiêu rõ ràng và bối cảnh phù hợp",
            "Chỉ một dấu chấm", "Mật khẩu cá nhân",
            "Tài liệu mật không liên quan"],
        c: 0,
        e: "Mục tiêu, bối cảnh, yêu cầu và định dạng đầu ra giúp AI hiểu nhiệm vụ tốt hơn."
    },
    {
        cat: "Trí tuệ nhân tạo",
        level: 1,
        q: "Có nên nhập tài liệu mật vào công cụ AI công cộng không?",
        a: ["Có, nếu tài liệu dài", "Có, nếu cần nhanh",
            "Không, cần tuân thủ quy định bảo mật và được phép sử dụng",
            "Có, nếu xóa tiêu đề"],
        c: 2,
        e: "Không nhập dữ liệu mật hoặc dữ liệu nhạy cảm vào công cụ chưa được phê duyệt."
    },
    {
        cat: "Trí tuệ nhân tạo",
        level: 2,
        q: "Nếu AI trả lời không đúng yêu cầu, bạn nên làm gì?",
        a: ["Tin kết quả", "Bổ sung bối cảnh, nêu rõ yêu cầu và thử lại",
            "Đưa mật khẩu vào prompt", "Xóa mọi dữ liệu khác"],
        c: 1,
        e: "Điều chỉnh prompt và cung cấp bối cảnh phù hợp giúp cải thiện kết quả."
    },
    {
        cat: "Trí tuệ nhân tạo",
        level: 2,
        q: "AI tạo ra một số liệu thống kê không kèm nguồn. Bạn nên:",
        a: ["Dùng ngay trong báo cáo", "Tự coi đó là số liệu chính thức",
            "Kiểm chứng với nguồn đáng tin cậy trước khi dùng",
            "Thêm vài số liệu khác để cho đẹp"],
        c: 2,
        e: "Số liệu cần có nguồn kiểm chứng, nhất là trong báo cáo và quyết định quan trọng."
    },
    {
        cat: "Trí tuệ nhân tạo",
        level: 3,
        q: "Yêu cầu nào giúp AI tạo báo cáo hữu ích hơn?",
        a: ["Viết báo cáo đi", "Làm gì đó hay",
            "Hãy viết báo cáo 3 phần, dành cho người mới, nêu nguồn và đánh dấu dữ kiện chưa xác minh",
            "Tạo nội dung bất kỳ"],
        c: 2,
        e: "Yêu cầu cụ thể về cấu trúc, đối tượng và kiểm chứng giúp kết quả phù hợp hơn."
    },

    // EMAIL VÀ ĐÁM MÂY
    {
        cat: "Làm việc trực tuyến",
        level: 1,
        q: "Trước khi gửi email công việc, nên kiểm tra gì?",
        a: ["Người nhận, tiêu đề, nội dung và tệp đính kèm",
            "Chỉ màu chữ", "Chỉ chữ ký", "Không cần kiểm tra"],
        c: 0,
        e: "Kiểm tra người nhận và tệp đính kèm giúp tránh gửi nhầm thông tin."
    },
    {
        cat: "Làm việc trực tuyến",
        level: 1,
        q: "Khi nhận tệp đính kèm bất ngờ từ người lạ, bạn nên:",
        a: ["Mở ngay", "Tải mọi tệp xuống",
            "Xác minh người gửi trước khi mở", "Chuyển cho mọi người"],
        c: 2,
        e: "Tệp đính kèm không mong đợi có thể chứa nội dung nguy hiểm."
    },
    {
        cat: "Làm việc trực tuyến",
        level: 2,
        q: "Khi chia sẻ tệp trên đám mây, quyền nào nên được chọn?",
        a: ["Công khai cho mọi người trong mọi trường hợp",
            "Phù hợp với người cần truy cập và mức độ nhạy cảm",
            "Cho phép chỉnh sửa tất cả", "Không cần xem quyền"],
        c: 1,
        e: "Cấp quyền tối thiểu cần thiết và kiểm tra danh sách người truy cập."
    },
    {
        cat: "Làm việc trực tuyến",
        level: 2,
        q: "Bản sao lưu dữ liệu có tác dụng gì?",
        a: ["Giúp khôi phục dữ liệu khi bị mất hoặc hỏng",
            "Bảo đảm không bao giờ có lỗi", "Tự động sửa mọi mật khẩu",
            "Thay thế mọi biện pháp bảo mật"],
        c: 0,
        e: "Bản sao lưu hỗ trợ phục hồi dữ liệu; cần kiểm tra khả năng khôi phục định kỳ."
    },

    // LẬP TRÌNH VÀ WEBSITE
    {
        cat: "Lập trình web",
        level: 1,
        q: "HTML chủ yếu dùng để làm gì?",
        a: ["Quản lý nguồn điện", "Tạo cấu trúc nội dung trang web",
            "Quét virus", "Tăng tốc phần cứng"],
        c: 1,
        e: "HTML xác định cấu trúc và các thành phần của trang web."
    },
    {
        cat: "Lập trình web",
        level: 1,
        q: "CSS chủ yếu dùng để làm gì?",
        a: ["Trang trí và định dạng giao diện trang web",
            "Lưu tài khoản trên máy chủ", "Thay thế Internet",
            "Tạo mật khẩu tự động"],
        c: 0,
        e: "CSS kiểm soát bố cục, màu sắc, kích thước và giao diện."
    },
    {
        cat: "Lập trình web",
        level: 1,
        q: "JavaScript thường được dùng để làm gì trên website?",
        a: ["Chỉ tạo hình nền", "Chỉ viết văn bản tĩnh",
            "Tạo tương tác và xử lý logic phía trình duyệt",
            "Thay thế toàn bộ hệ điều hành"],
        c: 2,
        e: "JavaScript có thể xử lý sự kiện, dữ liệu và cập nhật giao diện tương tác."
    },
    {
        cat: "Lập trình web",
        level: 2,
        q: "GitHub Pages thường phù hợp để làm gì?",
        a: ["Lưu trữ mọi loại cơ sở dữ liệu máy chủ",
            "Đăng website tĩnh bằng HTML, CSS và JavaScript",
            "Chạy mọi chương trình máy chủ liên tục",
            "Lưu mật khẩu người dùng an toàn thay máy chủ"],
        c: 1,
        e: "GitHub Pages phù hợp với website tĩnh, không tự cung cấp backend riêng."
    },
    {
        cat: "Lập trình web",
        level: 2,
        q: "Khi website báo lỗi JavaScript trong Console, nên làm gì?",
        a: ["Xóa tất cả mã", "Bỏ qua mọi lỗi",
            "Đọc thông báo lỗi và kiểm tra file, dòng được chỉ ra",
            "Đổi tên website ngay"],
        c: 2,
        e: "Console giúp xác định loại lỗi và vị trí cần kiểm tra."
    },
    {
        cat: "Lập trình web",
        level: 3,
        q: "Vì sao không nên đặt khóa API bí mật trực tiếp trong JavaScript công khai?",
        a: ["Mã JavaScript phía trình duyệt có thể được người khác xem",
            "JavaScript không thể có chuỗi ký tự",
            "Trình duyệt tự xóa tất cả mã",
            "Vì CSS không hỗ trợ API"],
        c: 0,
        e: "Khóa bí mật phía máy chủ cần được giữ trong môi trường bảo mật, không đưa vào mã công khai."
    },

    // QUYỀN RIÊNG TƯ VÀ VĂN HÓA SỐ
    {
        cat: "Công dân số",
        level: 1,
        q: "Khi đăng ảnh có người khác lên mạng, bạn nên:",
        a: ["Đăng mọi ảnh", "Gắn mọi thông tin cá nhân",
            "Tôn trọng quyền riêng tư và xin phép khi phù hợp",
            "Không cần quan tâm bối cảnh"],
        c: 2,
        e: "Cần tôn trọng sự đồng ý, quyền riêng tư và quy định liên quan."
    },
    {
        cat: "Công dân số",
        level: 1,
        q: "Thông tin nào không nên công khai tùy tiện?",
        a: ["Một bài viết công khai", "Mật khẩu và mã xác thực",
            "Địa chỉ website chính thức", "Hướng dẫn sử dụng công khai"],
        c: 1,
        e: "Mật khẩu và mã xác thực cần được bảo vệ."
    },
    {
        cat: "Công dân số",
        level: 2,
        q: "Khi sử dụng hình ảnh của người khác trong báo cáo, cần chú ý gì?",
        a: ["Nguồn, quyền sử dụng và điều kiện giấy phép",
            "Chỉ cần ảnh đẹp", "Luôn xóa tên tác giả",
            "Mọi ảnh trên Internet đều miễn phí"],
        c: 0,
        e: "Nội dung trực tuyến vẫn có thể được bảo hộ bản quyền."
    },
    {
        cat: "Công dân số",
        level: 2,
        q: "Khi bất đồng ý kiến trên mạng, cách ứng xử phù hợp là:",
        a: ["Công kích cá nhân", "Phát tán thông tin riêng tư",
            "Trao đổi tôn trọng và dựa trên bằng chứng",
            "Tạo tin giả về người khác"],
        c: 2,
        e: "Giao tiếp văn minh cần tôn trọng người khác và tránh phát tán thông tin sai."
    },

    // KỸ NĂNG XỬ LÝ TÌNH HUỐNG
    {
        cat: "Tình huống số",
        level: 1,
        q: "Máy tính xuất hiện cảnh báo bảo mật bất thường. Bạn nên:",
        a: ["Bấm mọi nút hiện ra", "Làm theo hướng dẫn từ cửa sổ lạ",
            "Không vội bấm, kiểm tra bằng công cụ bảo mật đáng tin cậy",
            "Nhập mật khẩu ngân hàng"],
        c: 2,
        e: "Cảnh báo giả có thể dùng để lừa người dùng cài phần mềm hoặc cung cấp dữ liệu."
    },
    {
        cat: "Tình huống số",
        level: 2,
        q: "Bạn phát hiện đã gửi nhầm tệp chứa dữ liệu nhạy cảm. Nên:",
        a: ["Giấu sự việc", "Báo ngay theo quy trình xử lý sự cố và hạn chế quyền truy cập",
            "Tiếp tục chia sẻ", "Đăng lên mạng để hỏi"],
        c: 1,
        e: "Báo cáo nhanh theo quy trình giúp giảm rủi ro và xử lý sự cố đúng cách."
    },
    {
        cat: "Tình huống số",
        level: 2,
        q: "Một đồng nghiệp nhờ bạn gửi mật khẩu tài khoản chung qua tin nhắn. Nên:",
        a: ["Gửi ngay", "Đăng lên nhóm đông người",
            "Thực hiện quy trình cấp quyền an toàn, không chia sẻ mật khẩu cá nhân",
            "Ghi lên giấy nơi công cộng"],
        c: 2,
        e: "Nên cấp quyền theo quy trình được phép thay vì chia sẻ mật khẩu cá nhân."
    },
    {
        cat: "Tình huống số",
        level: 2,
        q: "Một tệp dữ liệu có nhiều dòng trùng lặp. Trước khi thống kê, nên:",
        a: ["Xóa ngẫu nhiên", "Kiểm tra và xử lý bản ghi trùng theo quy tắc rõ ràng",
            "Đổi tất cả thành số 0", "Bỏ qua mọi kiểm tra"],
        c: 1,
        e: "Cần xác định bản ghi trùng và quy tắc xử lý trước khi phân tích."
    },
    {
        cat: "Tình huống số",
        level: 3,
        q: "Bạn cần chia sẻ báo cáo cho một nhóm nhỏ. Cách phù hợp hơn là:",
        a: ["Đăng công khai trên Internet",
            "Gửi cho mọi địa chỉ tìm thấy",
            "Dùng kênh được phép và chỉ cấp quyền cho người cần xem",
            "Đặt tệp ở nơi không có kiểm soát"],
        c: 2,
        e: "Dùng kênh được phê duyệt và giới hạn quyền truy cập theo nhu cầu."
    }
];

/* Chọn 20 câu ngẫu nhiên trong ngân hàng */
let bbb11LabCurrentQuestions = [];

function bbb11LabShuffle(items) {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

/* GIAO DIỆN BÀI KIỂM TRA */

function bbb11LabQuizView() {
    bbb11LabCurrentQuestions = bbb11LabShuffle(
        bbb11LabQuestionBank
    ).slice(0, 20);

    return `
    <div class="lab-card">
        <span class="lab-badge">NGÂN HÀNG ${bbb11LabQuestionBank.length} CÂU</span>

        <h3>🧠 THỬ THÁCH KỸ NĂNG SỐ BBB11</h3>

        <p class="lab-muted">
            Bài kiểm tra gồm 20 câu ngẫu nhiên từ nhiều chủ đề.
            Mỗi câu đúng được 5 điểm. Điểm tối đa 100.
        </p>

        <div class="lab-progress">
            <span style="width:100%"></span>
        </div>

        <form id="bbb11LabQuizForm"
            onsubmit="return bbb11LabGradeQuiz(event)">

            ${bbb11LabCurrentQuestions.map((q, i) => `
                <div class="lab-section"
                    style="border-bottom:1px solid #475569;padding-bottom:15px">

                    <span class="lab-badge">
                        ${bbb11LabEscape(q.cat)} ·
                        ${q.level === 1 ? "Cơ bản" :
                          q.level === 2 ? "Trung bình" : "Nâng cao"}
                    </span>

                    <h4>Câu ${i + 1}: ${bbb11LabEscape(q.q)}</h4>

                    ${q.a.map((answer, j) => `
                        <label class="lab-choice">
                            <input type="radio"
                                name="bbb11LabAnswer${i}"
                                value="${j}">
                            ${String.fromCharCode(65 + j)}.
                            ${bbb11LabEscape(answer)}
                        </label>
                    `).join("")}

                    <div id="bbb11LabExplain${i}"></div>
                </div>
            `).join("")}

            <button type="submit" class="lab-button">
                NỘP BÀI VÀ CHẤM ĐIỂM
            </button>

            <button type="button" class="lab-button secondary"
                onclick="bbb11LabOpen('quiz')">
                LÀM ĐỀ MỚI
            </button>
        </form>

        <div id="bbb11LabQuizResult" class="lab-output"
            style="margin-top:16px">
            Hoàn thành câu hỏi rồi nhấn NỘP BÀI.
        </div>
    </div>`;
}

/* CHẤM ĐIỂM VÀ HIỆN GIẢI THÍCH */

function bbb11LabGradeQuiz(event) {
    if (event) event.preventDefault();

    const questions = bbb11LabCurrentQuestions;

    if (!questions.length) {
        alert("Vui lòng mở bài kiểm tra mới.");
        return false;
    }

    let score = 0;
    let correct = 0;
    let unanswered = 0;
    const categoryStats = {};

    questions.forEach((q, i) => {
        const selected = document.querySelector(
            'input[name="bbb11LabAnswer' + i + '"]:checked'
        );

        if (!categoryStats[q.cat]) {
            categoryStats[q.cat] = { correct: 0, total: 0 };
        }

        categoryStats[q.cat].total++;

        const explain = document.getElementById(
            "bbb11LabExplain" + i
        );

        if (!selected) {
            unanswered++;
        } else if (Number(selected.value) === q.c) {
            correct++;
            categoryStats[q.cat].correct++;
        }

        const isCorrect = selected &&
            Number(selected.value) === q.c;

        if (explain) {
            explain.className = "lab-output";
            explain.style.marginTop = "8px";
            explain.textContent =
                (isCorrect ? "✅ ĐÚNG. " :
                    "❌ CHƯA ĐÚNG. Đáp án: " +
                    String.fromCharCode(65 + q.c) + ". ") +
                q.a[q.c] + "\nGiải thích: " + q.e;
        }
    });

    score = correct * 5;

    const result = document.getElementById(
        "bbb11LabQuizResult"
    );

    const rank = score >= 90 ? "XUẤT SẮC" :
        score >= 75 ? "TỐT" :
        score >= 50 ? "ĐẠT" : "CẦN LUYỆN THÊM";

    const breakdown = Object.entries(categoryStats)
        .map(([category, stat]) =>
            category + ": " + stat.correct + "/" + stat.total
        ).join("\n");

    result.textContent =
        "KẾT QUẢ: " + score + "/100 điểm\n" +
        "Số câu đúng: " + correct + "/" + questions.length + "\n" +
        "Chưa trả lời: " + unanswered + "\n" +
        "XẾP LOẠI: " + rank + "\n\n" +
        "KẾT QUẢ THEO CHỦ ĐỀ:\n" + breakdown +
        "\n\nHãy đọc phần giải thích dưới từng câu để củng cố kiến thức.";

    if (score >= 75) {
        bbb11LabAward("quiz", 10);
    }

    const stats = bbb11LabStats();
    stats.scores = stats.scores || {};
    stats.scores.lastQuiz = score;
    stats.scores.lastQuizDate = new Date().toISOString();
    stats.scores.lastQuizCorrect = correct;

    bbb11LabSave("bbb11_lab_stats", stats);

    result.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    return false;
}

function bbb11DigitalOpenLesson(id) {
    const lesson = bbb11DigitalLessons.find(
        item => item.id === id
    );

    const khung = document.getElementById(
        "bbb11DigitalLessonDetail"
    );

    if (!lesson || !khung) return;

    khung.innerHTML = `
        <div class="list-item" style="margin-top:24px">
            <h3>
                <i class="fa-solid ${lesson.icon}"></i>
                ${lesson.title.toUpperCase()}
            </h3>

            <p>${lesson.description}</p>

            <h4>NỘI DUNG THỰC HÀNH</h4>

            <ol>
                ${lesson.steps.map(step => `
                    <li style="margin-bottom:10px">${step}</li>
                `).join("")}
            </ol>

            <hr>

            <h4>KIỂM TRA KIẾN THỨC</h4>

            <p>${lesson.question}</p>

            ${lesson.options.map((option, index) => `
                <label style="
                    display:block;
                    padding:10px;
                    margin:8px 0;
                    border:1px solid #ddd;
                    border-radius:8px;
                    cursor:pointer">

                    <input type="radio"
                        name="bbb11DigitalAnswer"
                        value="${index}">

                    ${option}
                </label>
            `).join("")}

            <div id="bbb11DigitalQuizResult"></div>

            <button class="action-button"
                onclick="bbb11DigitalCheckAnswer('${lesson.id}')">
                KIỂM TRA KẾT QUẢ
            </button>

            <button class="action-button"
                onclick="document.getElementById('bbb11DigitalLessonDetail').innerHTML=''">
                ĐÓNG CHUYÊN ĐỀ
            </button>
        </div>
    `;

    khung.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function bbb11DigitalCheckAnswer(id) {
    const lesson = bbb11DigitalLessons.find(
        item => item.id === id
    );

    const selected = document.querySelector(
        'input[name="bbb11DigitalAnswer"]:checked'
    );

    const result = document.getElementById(
        "bbb11DigitalQuizResult"
    );

    if (!lesson || !result) return;

    if (!selected) {
        alert("Vui lòng chọn một đáp án!");
        return;
    }

    const correct = Number(selected.value) === lesson.answer;

    if (correct) {
        bbb11DigitalSaveProgress(id);
    }

    result.innerHTML = `
        <div class="list-item" style="margin:12px 0">
            <h4>${correct ? "CHÍNH XÁC!" : "CHƯA CHÍNH XÁC"}</h4>
            <p>${lesson.explanation}</p>
            <p>
                ${correct
                    ? "Bạn đã hoàn thành chuyên đề này."
                    : "Hãy đọc lại hướng dẫn và thử trả lời lần nữa."}
            </p>
        </div>
    `;

    if (correct) {
        const khung = document.querySelector(".digital-page");

        if (khung) {
            khung.innerHTML = attendancePage();
        }
    }
}



function activitiesPage() {
    return `
        <div class="page-box">

            <h2>QUẢN LÝ HOẠT ĐỘNG BBB11</h2>

            <p>
                Quản lý kế hoạch, lịch sinh hoạt,
                học tập và hoạt động của Đại đội 11.
            </p>

            <div class="notice-card">
                <h3>THÔNG TIN HOẠT ĐỘNG</h3>
                <p>Theo dõi và quản lý các hoạt động của đơn vị.</p>
            </div>

            <h3>THÊM HOẠT ĐỘNG MỚI</h3>

            <div class="list-item">

                <input id="actName"
                    placeholder="Tên hoạt động">

                <select id="actCategory">
                    <option value="Học tập">Học tập</option>
                    <option value="Huấn luyện">Huấn luyện</option>
                    <option value="Sinh hoạt">Sinh hoạt</option>
                    <option value="Thi đua">Thi đua</option>
                    <option value="Công tác">Công tác</option>
                    <option value="Khác">Khác</option>
                </select>

                <label>Ngày tổ chức:</label>
                <input type="date" id="actDate">

                <label>Giờ tổ chức:</label>
                <input type="time" id="actTime">

                <input id="actLocation"
                    placeholder="Địa điểm tổ chức">

                <input id="actLeader"
                    placeholder="Người phụ trách">

                <textarea id="actDescription"
                    placeholder="Nội dung hoạt động"></textarea>

                <select id="actStatus">
                    <option value="Sắp diễn ra">Sắp diễn ra</option>
                    <option value="Đang thực hiện">Đang thực hiện</option>
                    <option value="Đã hoàn thành">Đã hoàn thành</option>
                    <option value="Đã hủy">Đã hủy</option>
                </select>

                <button class="action-button"
                    onclick="themHoatDong()">
                    THÊM HOẠT ĐỘNG
                </button>

            </div>

            <h3>DANH SÁCH HOẠT ĐỘNG</h3>

            <input id="actSearch"
                placeholder="Tìm kiếm hoạt động..."
                oninput="hienThiHoatDong()">

            <select id="actFilter"
                onchange="hienThiHoatDong()">
                <option value="all">Tất cả hoạt động</option>
                <option value="Học tập">Học tập</option>
                <option value="Huấn luyện">Huấn luyện</option>
                <option value="Sinh hoạt">Sinh hoạt</option>
                <option value="Thi đua">Thi đua</option>
                <option value="Công tác">Công tác</option>
                <option value="Khác">Khác</option>
            </select>

            <div id="activityList"></div>

        </div>
    `;
}

// LẤY DỮ LIỆU
function layDanhSachHoatDong() {
    return docDuLieu("bbb11_activities");
}

// LƯU DỮ LIỆU
function luuDanhSachHoatDong(data) {
    luuDuLieu("bbb11_activities", data);
}

// THÊM HOẠT ĐỘNG
function themHoatDong() {

    const name = document.getElementById("actName").value.trim();
    const category = document.getElementById("actCategory").value;
    const date = document.getElementById("actDate").value;
    const time = document.getElementById("actTime").value;
    const location = document.getElementById("actLocation").value.trim();
    const leader = document.getElementById("actLeader").value.trim();
    const description = document.getElementById("actDescription").value.trim();
    const status = document.getElementById("actStatus").value;

    if (!name || !date) {
        alert("Vui lòng nhập tên và ngày hoạt động!");
        return;
    }

    const danhSach = layDanhSachHoatDong();

    danhSach.push({
        id: Date.now().toString(),
        name,
        category,
        date,
        time,
        location,
        leader,
        description,
        status,
        createdAt: new Date().toISOString()
    });

    luuDanhSachHoatDong(danhSach);

    alert("Đã thêm hoạt động thành công!");

    showPage("activities");
}

// HIỂN THỊ HOẠT ĐỘNG
function hienThiHoatDong() {

    const khung = document.getElementById("activityList");

    if (!khung) return;

    const keyword = (
        document.getElementById("actSearch")?.value || ""
    ).toLowerCase().trim();

    const category = document.getElementById("actFilter")?.value || "all";

    const danhSach = layDanhSachHoatDong()
        .filter(item => {

            const matchKeyword =
                String(item.name || "").toLowerCase().includes(keyword) ||
                String(item.location || "").toLowerCase().includes(keyword) ||
                String(item.leader || "").toLowerCase().includes(keyword);

            const matchCategory =
                category === "all" || item.category === category;

            return matchKeyword && matchCategory;
        })
        .sort((a, b) => {
            return (a.date || "").localeCompare(b.date || "");
        });

    if (!danhSach.length) {
        khung.innerHTML = "<p>Chưa có hoạt động phù hợp.</p>";
        return;
    }

    khung.innerHTML = danhSach.map(item => `

        <div class="list-item">

            <h3>${escapeHTML(item.name)}</h3>

            <p>Thể loại: ${escapeHTML(item.category)}</p>

            <p>Ngày: ${escapeHTML(item.date)}</p>

            <p>Giờ: ${escapeHTML(item.time || "Chưa xác định")}</p>

            <p>Địa điểm: ${escapeHTML(item.location || "Chưa cập nhật")}</p>

            <p>Người phụ trách: ${escapeHTML(item.leader || "Chưa cập nhật")}</p>

            <p>Nội dung: ${escapeHTML(item.description || "Không có")}</p>

            <p>Trạng thái:
                <strong>${escapeHTML(item.status)}</strong>
            </p>

            <button class="btn-edit"
                onclick="suaHoatDong('${item.id}')">
                SỬA
            </button>

            <button class="btn-delete"
                onclick="xoaHoatDong('${item.id}')">
                XÓA
            </button>

        </div>

    `).join("");
}

// SỬA HOẠT ĐỘNG
function suaHoatDong(id) {

    const danhSach = layDanhSachHoatDong();

    const item = danhSach.find(x => x.id === id);

    if (!item) return;

    const name = prompt("Tên hoạt động:", item.name);
    if (name === null) return;

    const date = prompt("Ngày tổ chức (YYYY-MM-DD):", item.date);
    if (date === null) return;

    const time = prompt("Giờ tổ chức:", item.time || "");
    if (time === null) return;

    const location = prompt("Địa điểm:", item.location || "");
    if (location === null) return;

    const leader = prompt("Người phụ trách:", item.leader || "");
    if (leader === null) return;

    if (!name.trim() || !date.trim()) {
        alert("Tên và ngày hoạt động không được để trống!");
        return;
    }

    item.name = name.trim();
    item.date = date.trim();
    item.time = time.trim();
    item.location = location.trim();
    item.leader = leader.trim();

    luuDanhSachHoatDong(danhSach);

    alert("Đã cập nhật hoạt động!");

    showPage("activities");
}

// XÓA HOẠT ĐỘNG
function xoaHoatDong(id) {

    if (!confirm("Bạn có chắc chắn muốn xóa hoạt động này?")) {
        return;
    }

    const danhSach = layDanhSachHoatDong().filter(
        item => item.id !== id
    );

    luuDanhSachHoatDong(danhSach);

    hienThiHoatDong();
}


function reportsPage() {
    return `
        <div class="page-box">

            <h2>BÁO CÁO THỐNG KÊ BBB11</h2>

            <p>Tổng hợp tình hình quản lý và hoạt động Đại đội 11.</p>

            <div class="list-item">
                <h3>THỜI GIAN BÁO CÁO</h3>

                <label>Chọn tháng:</label>
                <input type="month" id="reportMonth"
                    onchange="capNhatBaoCao()">

                <button class="action-button"
                    onclick="capNhatBaoCao()">
                    XEM BÁO CÁO
                </button>

                <button class="action-button"
                    onclick="xuatBaoCaoCSV()">
                    XUẤT BÁO CÁO EXCEL
                </button>
            </div>

            <h3>KẾT QUẢ THỐNG KÊ</h3>

            <div class="stats-grid">

                <div class="stat-card">
                    <h3 id="reportMembers">0</h3>
                    <p>Tổng thành viên</p>
                </div>

                <div class="stat-card">
                    <h3 id="reportActivities">0</h3>
                    <p>Hoạt động trong tháng</p>
                </div>

                <div class="stat-card">
                    <h3 id="reportPresent">0</h3>
                    <p>Lượt có mặt</p>
                </div>

                <div class="stat-card">
                    <h3 id="reportAbsent">0</h3>
                    <p>Lượt vắng mặt</p>
                </div>

                <div class="stat-card">
                    <h3 id="reportLeave">0</h3>
                    <p>Lượt nghỉ phép</p>
                </div>

                <div class="stat-card">
                    <h3 id="reportDuty">0</h3>
                    <p>Lượt đi công tác</p>
                </div>

            </div>

            <h3>CHI TIẾT ĐIỂM DANH</h3>

            <div id="reportAttendance"></div>

            <h3>HOẠT ĐỘNG TRONG THÁNG</h3>

            <div id="reportActivityList"></div>

        </div>
    `;
}

// CẬP NHẬT BÁO CÁO
function capNhatBaoCao() {

    const monthInput = document.getElementById("reportMonth");

    if (!monthInput) return;

    const month = monthInput.value;

    if (!month) return;

    const members = docDuLieu("bbb11_thanhvien");
    const attendance = docDuLieu("bbb11_attendance");
    const activities = docDuLieu("bbb11_activities");

    const records = attendance.filter(
        item => String(item.date || "").startsWith(month)
    );

    const monthlyActivities = activities.filter(
        item => String(item.date || "").startsWith(month)
    );

    const count = status =>
        records.filter(item => item.status === status).length;

    const setValue = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };

    setValue("reportMembers", members.length);
    setValue("reportActivities", monthlyActivities.length);
    setValue("reportPresent", count("present"));
    setValue("reportAbsent", count("absent"));
    setValue("reportLeave", count("leave"));
    setValue("reportDuty", count("duty"));

    const attendanceBox =
        document.getElementById("reportAttendance");

    attendanceBox.innerHTML = records.length
        ? records.map(item => `
            <div class="list-item">
                <strong>${escapeHTML(item.name)}</strong>
                <p>Ngày: ${escapeHTML(item.date)}</p>
                <p>Mã số: ${escapeHTML(item.code)}</p>
                <p>Trạng thái: ${escapeHTML(item.status)}</p>
                <p>Ghi chú: ${escapeHTML(item.note || "")}</p>
            </div>
        `).join("")
        : "<p>Chưa có dữ liệu điểm danh trong tháng.</p>";

    const activityBox =
        document.getElementById("reportActivityList");

    activityBox.innerHTML = monthlyActivities.length
        ? monthlyActivities.map(item => `
            <div class="list-item">
                <h3>${escapeHTML(item.name)}</h3>
                <p>Ngày: ${escapeHTML(item.date)}</p>
                <p>Địa điểm: ${escapeHTML(item.location || "")}</p>
                <p>Trạng thái: ${escapeHTML(item.status || "")}</p>
            </div>
        `).join("")
        : "<p>Chưa có hoạt động trong tháng.</p>";
}

// XUẤT BÁO CÁO CSV
function xuatBaoCaoCSV() {

    const month = document.getElementById("reportMonth")?.value;

    if (!month) {
        alert("Vui lòng chọn tháng báo cáo!");
        return;
    }

    const records = docDuLieu("bbb11_attendance").filter(
        item => String(item.date || "").startsWith(month)
    );

    if (!records.length) {
        alert("Không có dữ liệu điểm danh để xuất!");
        return;
    }

    const rows = [
        ["Ngày", "Mã số", "Họ tên", "Trạng thái", "Ghi chú"],
        ...records.map(item => [
            item.date,
            item.code,
            item.name,
            item.status,
            item.note || ""
        ])
    ];

    const csv = "\uFEFF" + rows.map(row =>
        row.map(value =>
            '"' + String(value ?? "").replace(/"/g, '""') + '"'
        ).join(",")
    ).join("\r\n");

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "BBB11_BaoCao_" + month + ".csv";

    link.click();

    URL.revokeObjectURL(url);
}



"use strict";

// ============================================
// BBB11 - CẨM NANG NGƯỜI LÍNH
// ============================================

(function () {
    const STORAGE_KEY = "bbb11_manual";

    let danhMucDangChon = "tatca";
    let taiLieuDangDoc = null;

    const danhMuc = {
        tatca: "TẤT CẢ TÀI LIỆU",
        dieulenh: "ĐIỀU LỆNH",
        kyluat: "KỶ LUẬT",
        kynang: "KỸ NĂNG QUÂN NHÂN",
        kienthuc: "KIẾN THỨC",
        khac: "TÀI LIỆU KHÁC"
    };

    // ========================================
    // GIAO DIỆN
    // ========================================

    
window.manualPage = function () {
    return `
    <div class="page-box manual-app manual-modern">

       
<section class="manual-hero-banner">
    <img
        src="https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/admin@gmali.com/cam-nang-nguoi-linh.png"
        alt="Cẩm nang người lính - Đại đội 11"
        class="manual-banner-image"
    >
</section>


        <section class="manual-welcome">
            <div>
                <span class="manual-kicker">TRI THỨC • KỶ LUẬT • BẢN LĨNH</span>
                <h2>HÀNH TRANG NGƯỜI CHIẾN SĨ</h2>
                <p>
                    Tra cứu kiến thức, rèn luyện kỹ năng và phát huy
                    truyền thống vẻ vang của đơn vị.
                </p>
            </div>
            <div class="manual-welcome-icon">
                <i class="fa-solid fa-book-open-reader"></i>
            </div>
        </section>

        <section class="manual-library">
            <div class="manual-section-heading">
                <div>
                    <h2><i class="fa-solid fa-book-open"></i>
                        TÀI LIỆU CẨM NANG
                    </h2>
                    <p>Chọn danh mục hoặc tìm kiếm nội dung cần tra cứu</p>
                </div>
            </div>

            <div class="manual-search-wrap">
                <i class="fa-solid fa-magnifying-glass"></i>
                <input
                    id="manualSearch"
                    type="search"
                    placeholder="Tìm tên tài liệu..."
                    oninput="hienThiCamNang()"
                >
            </div>

            <div class="manual-category-grid">
                <button class="manual-category active"
                    onclick="chonDanhMucCamNang('tatca')">
                    <i class="fa-solid fa-layer-group"></i>
                    <span>Tất cả tài liệu</span>
                </button>

                <button class="manual-category"
                    onclick="chonDanhMucCamNang('dieulenh')">
                    <i class="fa-solid fa-flag"></i>
                    <span>Điều lệnh</span>
                </button>

                <button class="manual-category"
                    onclick="chonDanhMucCamNang('kyluat')">
                    <i class="fa-solid fa-shield-halved"></i>
                    <span>Kỷ luật</span>
                </button>

                <button class="manual-category"
                    onclick="chonDanhMucCamNang('kynang')">
                    <i class="fa-solid fa-compass"></i>
                    <span>Kỹ năng quân nhân</span>
                </button>

                <button class="manual-category"
                    onclick="chonDanhMucCamNang('kienthuc')">
                    <i class="fa-solid fa-graduation-cap"></i>
                    <span>Kiến thức</span>
                </button>

                <button class="manual-category"
                    onclick="chonDanhMucCamNang('khac')">
                    <i class="fa-solid fa-folder-open"></i>
                    <span>Tài liệu khác</span>
                </button>
            </div>

            <div class="manual-list-heading">
                <h3 id="tenDanhMucCamNang">
                    <i class="fa-solid fa-book"></i> TẤT CẢ TÀI LIỆU
                </h3>
            </div>

            <div id="manualList" class="manual-document-grid">
                <p>Đang tải tài liệu...</p>
            </div>
        </section>

        <section class="manual-reader-panel">
            <div class="manual-panel-heading">
                <div class="manual-panel-icon">
                    <i class="fa-solid fa-book-reader"></i>
                </div>
                <div>
                    <h3 id="manualReaderTitle">KHUNG ĐỌC TÀI LIỆU</h3>
                    <p>Nội dung tài liệu được hiển thị tại đây nếu website hỗ trợ</p>
                </div>
            </div>

            <div class="manual-reader-actions">
                <button class="manual-btn manual-btn-gold"
                    onclick="taiLaiCamNang()">
                    <i class="fa-solid fa-rotate"></i> Tải lại
                </button>
                <button class="manual-btn manual-btn-outline"
                    onclick="moCamNangNgoai()">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    Mở bên ngoài
                </button>
            </div>

            <iframe
                id="manualReader"
                title="Khung đọc tài liệu cẩm nang"
                src="about:blank"
                loading="lazy"
                style="width:100%;height:620px;border:0;border-radius:12px;background:#fff;margin-top:16px">
            </iframe>

            <p class="manual-reader-note">
                <i class="fa-solid fa-circle-info"></i>
                Một số website không cho phép nhúng trực tiếp.
                Hãy chọn “Mở bên ngoài” nếu nội dung không hiển thị.
            </p>
        </section>

        <details class="manual-add-panel">
            <summary>
                <i class="fa-solid fa-circle-plus"></i>
                THÊM TÀI LIỆU CẨM NANG
                <i class="fa-solid fa-chevron-down manual-summary-arrow"></i>
            </summary>

            <div class="manual-form">
                <label for="manualTitle">Tên tài liệu</label>
                <input id="manualTitle" type="text"
                    placeholder="Nhập tên tài liệu...">

                <label for="manualCategory">Danh mục</label>
                <select id="manualCategory">
                    <option value="Điều lệnh">Điều lệnh</option>
                    <option value="Kỷ luật">Kỷ luật</option>
                    <option value="Kỹ năng quân nhân">Kỹ năng quân nhân</option>
                    <option value="Kiến thức">Kiến thức</option>
                    <option value="Khác">Khác</option>
                </select>

                <label for="manualUrl">Đường dẫn tài liệu</label>
                <input id="manualUrl" type="url"
                    placeholder="https://...">

                <button class="manual-btn manual-btn-gold"
                    onclick="themCamNang()">
                    <i class="fa-solid fa-plus"></i> Lưu tài liệu
                </button>
            </div>
        </details>

        <footer class="manual-footer">
            <i class="fa-solid fa-star"></i>
            KỶ LUẬT - TRÁCH NHIỆM - ĐOÀN KẾT - QUYẾT THẮNG
            <i class="fa-solid fa-star"></i>
        </footer>
    </div>`;
};

    // ========================================
    // ĐỌC DỮ LIỆU
    // ========================================

    function layDanhSach() {
        try {
            const data = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );

            return Array.isArray(data) ? data : [];
        } catch (error) {
            console.error("Lỗi đọc cẩm nang:", error);
            return [];
        }
    }

    function luuDanhSach(data) {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(data)
            );
            return true;
        } catch (error) {
            console.error("Lỗi lưu cẩm nang:", error);
            alert("Không thể lưu dữ liệu vào trình duyệt.");
            return false;
        }
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (c) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[c];
        });
    }

    function hopLeURL(url) {
        try {
            const parsed = new URL(url);
            return ["https:", "http:"].includes(parsed.protocol);
        } catch (error) {
            return false;
        }
    }

    function maDanhMuc(category) {
        const value = String(category || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        if (value.includes("dieu lenh")) return "dieulenh";
        if (value.includes("ky luat")) return "kyluat";
        if (value.includes("ky nang")) return "kynang";
        if (value.includes("kien thuc")) return "kienthuc";

        return "khac";
    }

function layDanhSach() {
    let duLieuDaLuu = [];

    try {
        duLieuDaLuu = JSON.parse(
            localStorage.getItem("bbb11_manual") || "[]"
        );

        if (!Array.isArray(duLieuDaLuu)) {
            duLieuDaLuu = [];
        }
    } catch (error) {
        duLieuDaLuu = [];
    }

    // Kết hợp tài liệu trong code và tài liệu đã thêm
    const tatCa = [...TAI_LIEU_CAM_NANG, ...duLieuDaLuu];

    // Loại bỏ tài liệu trùng ID
    return Array.from(
        new Map(tatCa.map(item => [String(item.id), item])).values()
    );
}
    // ========================================
    // CHỌN DANH MỤC
    // ========================================

    
window.chonDanhMucCamNang = function (ma) {
    if (!Object.prototype.hasOwnProperty.call(danhMuc, ma)) {
        return;
    }

    // Giữ nguyên chức năng lọc tài liệu
    danhMucDangChon = ma;

    // Cập nhật trạng thái được chọn của nút
    document.querySelectorAll(
        ".manual-modern .manual-category"
    ).forEach(function (button) {
        button.classList.remove("active");
    });

    const cacMaDanhMuc = [
        "tatca",
        "dieulenh",
        "kyluat",
        "kynang",
        "kienthuc",
        "khac"
    ];

    const viTri = cacMaDanhMuc.indexOf(ma);
    const cacNut = document.querySelectorAll(
        ".manual-modern .manual-category"
    );

    if (viTri >= 0 && cacNut[viTri]) {
        cacNut[viTri].classList.add("active");
    }

    // Cập nhật tiêu đề danh mục
    const title = document.getElementById(
        "tenDanhMucCamNang"
    );

    if (title) {
        title.textContent = "📖 " + danhMuc[ma];
    }

    // Hiển thị lại tài liệu theo danh mục đã chọn
    if (typeof window.hienThiCamNang === "function") {
        window.hienThiCamNang();
    }
};

    // ========================================
    // THÊM TÀI LIỆU
    // ========================================

    window.themCamNang = function () {
        const title = document.getElementById("manualTitle");
        const category = document.getElementById("manualCategory");
        const urlInput = document.getElementById("manualUrl");

        if (!title || !category || !urlInput) {
            alert("Không tìm thấy biểu mẫu cẩm nang.");
            return;
        }

        const ten = title.value.trim();
        const link = urlInput.value.trim();

        if (!ten || !link) {
            alert("Vui lòng nhập tên và link tài liệu!");
            return;
        }

        if (!hopLeURL(link)) {
            alert("Link không hợp lệ! Hãy nhập link HTTP hoặc HTTPS.");
            return;
        }

        const data = layDanhSach();

        data.unshift({
            id: Date.now().toString() +
                Math.random().toString(36).slice(2, 7),
            title: ten,
            category: category.value,
            url: link
        });

        if (!luuDanhSach(data)) return;

        title.value = "";
        urlInput.value = "";

        window.hienThiCamNang();
        alert("Đã thêm tài liệu thành công!");
    };

    // ========================================
    // ĐỌC TÀI LIỆU
    // ========================================

   // ============================================
// DANH SÁCH CẨM NANG CÓ SẴN
// DÁN LINK TRỰC TIẾP VÀO ĐÂY
// ============================================




   
const TAI_LIEU_CAM_NANG = [
    {
        id: "tl001",
        title: "Sư đoàn 9 diễn tập bắn đạn thật",
        category: "Huấn luyện quân sự",
        url: "https://baotintuc.vn/su-doan-9-quan-doan-4-dien-tap-ban-dan-that-post972370.html"
    },
    {
        id: "tl002",
        title: "Sư đoàn 9 xây dựng lực lượng tinh nhuệ, sẵn sàng chiến đấu",
        category: "Xây dựng đơn vị",
        url: "https://baotintuc.vn/xay-dung-luc-luong-tinh-nhue-san-sang-chien-dau-post990814.html"
    },
    {
        id: "tl003",
        title: "Chủ tịch Quốc hội thăm, làm việc với Sư đoàn 9",
        category: "Giáo dục chính trị",
        url: "https://baotintuc.vn/thoi-su/chu-tich-quoc-hoi-tran-thanh-man-tham-lam-viec-voi-su-doan-9-20260303123932667.htm"
    },
    {
        id: "tl004",
        title: "Những người lính Quân đoàn 4: Trồng rau trên đá, nuôi cá trên đồi",
        category: "Hậu cần quân đội",
        url: "https://baotintuc.vn/nhung-nguoi-linh-quan-doan-4-bai-cuoi-trong-rau-tren-da-nuoi-ca-tren-doi-post476258.html"
    },
    {
        id: "tl005",
        title: "Những kỷ niệm vào sinh ra tử của người lính Sư đoàn 9",
        category: "Truyền thống đơn vị",
        url: "https://baotintuc.vn/thoi-su/nhung-ky-niem-vao-sinh-ra-tu-20140103203924304.htm"
    },
    {
        id: "tl006",
        title: "Chủ tịch nước thăm, tiếp xúc cử tri tại Sư đoàn 9",
        category: "Truyền thống đơn vị",
        url: "https://baotintuc.vn/chu-tich-nuoc-nguyen-xuan-phuc-tiep-xuc-cu-tri-thanh-pho-ho-chi-minh-post918969.html"
    },
    {
        id: "tl007",
        title: "Lịch sử và truyền thống Sư đoàn 9",
        category: "Truyền thống đơn vị",
        url: "https://baotintuc.vn/tag/quan-doan-4-tag95245.html"
    },
    {
        id: "tl008",
        title: "Sư đoàn 9 trong nhiệm vụ xây dựng và bảo vệ Tổ quốc",
        category: "Giáo dục chính trị",
        url: "https://baotintuc.vn/chu-tich-quoc-hoi-tran-thanh-man-tham-lam-viec-voi-su-doan-9-post881240.html"
    },
    {
        id: "tl009",
        title: "Sư đoàn 9 trong cuộc kháng chiến bảo vệ Tổ quốc",
        category: "Truyền thống đơn vị",
        url: "https://baotintuc.vn/tim-manh-moi-xac-dinh-danh-tinh-liet-si-tu-buc-anh-luu-cung-hai-cot-post942873.html"
    },
    {
        id: "tl010",
        title: "Hoạt động của chiến sĩ Sư đoàn 9 trong phòng chống dịch",
        category: "Công tác dân vận",
        url: "https://baotintuc.vn/tp-ho-chi-minh-tiem-vaccine-mui-thu-2-cho-cac-chien-si-tham-gia-phong-chong-dich-post597176.html"
    },
    {
        id: "tl011",
        title: "Sĩ quan quân đội thi điều lệnh",
        category: "Điều lệnh",
        url: "https://baotintuc.vn/xem-si-quan-quan-doi-thi-dieu-lenh-post524844.html"
    },
    {
        id: "tl012",
        title: "Binh đoàn Cửu Long diễn tập chiến thuật bắn đạn thật",
        category: "Huấn luyện quân sự",
        url: "https://baotintuc.vn/tag/quan-doan-4-tag95245.html"
    },
    {
        id: "tl013",
        title: "Sư đoàn 9 tiếp tục nâng cao chất lượng huấn luyện",
        category: "Huấn luyện quân sự",
        url: "https://baotintuc.vn/xay-dung-luc-luong-tinh-nhue-san-sang-chien-dau-post990814.html"
    },
    {
        id: "tl014",
        title: "Truyền thống chiến đấu của Sư đoàn 9",
        category: "Truyền thống đơn vị",
        url: "https://baotintuc.vn/thoi-su/nhung-ky-niem-vao-sinh-ra-tu-20140103203924304.htm"
    },
    {
        id: "tl015",
        title: "Quân đoàn 4 trong chiến dịch giải phóng miền Nam",
        category: "Lịch sử quân đội",
        url: "https://baotintuc.vn/long-form/megastory/thanh-pho-mang-ten-bac-vui-sao-nuoc-mat-lai-trao-20230428110313628.htm"
    },
    {
        id: "tl016",
        title: "Sư đoàn 9 và công tác tìm kiếm hài cốt liệt sĩ",
        category: "Lịch sử quân đội",
        url: "https://baotintuc.vn/tim-manh-moi-xac-dinh-danh-tinh-liet-si-tu-buc-anh-luu-cung-hai-cot-post942873.html"
    },
    {
        id: "tl017",
        title: "Trung đoàn 2, Sư đoàn 9 phát huy truyền thống, thi đua lập công",
        category: "Truyền thống đơn vị",
        url: "https://baoquankhu7.vn/trung-doan-2-su-doan-9-phat-huy-truyen-thong-thi-dua-lap-cong-1392684830-0061767s36210gs"
    },
    {
        id: "tl018",
        title: "Lan tỏa phong trào “Bình dân học vụ số” trong quân đội",
        category: "Hậu cần quân đội",
        url: "https://baogialai.com.vn/lan-toa-phong-trao-binh-dan-hoc-vu-so-trong-quan-doi-post606239.html?gidzl=WTB3QPsq_1U4piPhawp-5Od0nsU9fgWTmSUMPjsah4YGnyLYtw6l7iV6bctHzwKUdiATC6OkL0jBdhx_40"
    },
    {
        id: "tl019",
        title: "Lữ đoàn 434, QD34 Huấn luyện giỏi, kỷ luật nghiêm, an toàn, vững mạnh",
        category: "Đời sống quân nhân",
        url: "https://www.qdnd.vn/quoc-phong-an-ninh/tin-tuc/lu-doan-434-huan-luyen-gioi-ky-luat-nghiem-an-toan-vung-manh-1067142"
    },
    {
        id: "tl020",
        title: "Tiểu đoàn 1, Trung đoàn 1, Sư đoàn 9: Nâng cao hiệu quả công tác phổ biến, giáo dục pháp luật",
        category: "Tin tức quân đội",
        url: "https://baotintuc.vn/tag/quan-doan-4-tag95245.htmlhttps://baoquankhu7.vn/tieu-doan-1-trung-doan-1-su-doan-9-nang-cao-hieu-qua-cong-tac-pho-bien-giao-duc-phap-luat-260227576-0061448s36210gs"
    }
];


    // ============================================
    // HIỂN THỊ DANH SÁCH CẨM NANG
    // ============================================

    window.hienThiCamNang = function () {
        const khung = document.getElementById("manualList");
        if (!khung) return;

        const tuKhoa = (
            document.getElementById("manualSearch")?.value || ""
        ).trim().toLowerCase();

        const danhSach = layDanhSach().filter(item => {
            const dungDanhMuc =
                danhMucDangChon === "tatca" ||
                maDanhMuc(item.category) === danhMucDangChon;

            const dungTuKhoa =
                String(item.title || "").toLowerCase().includes(tuKhoa);

            return dungDanhMuc && dungTuKhoa;
        });

        if (!danhSach.length) {
            khung.innerHTML = "<p>Chưa có tài liệu phù hợp.</p>";
            return;
        }

        khung.innerHTML = danhSach.map(item => `
            <div class="list-item">
                <h4>${escapeHTML(item.title)}</h4>
                <p>Danh mục: ${escapeHTML(item.category || "Khác")}</p>
                <button class="action-button"
                    onclick="docCamNang('${encodeURIComponent(String(item.id))}')">
                    📖 ĐỌC TÀI LIỆU
                </button>
                <button class="action-button"
                    onclick="moLinkCamNang('${encodeURIComponent(String(item.id))}')">
                    ↗ MỞ LINK
                </button>
            </div>
        `).join("");
    };

    // ============================================
    // MỞ TÀI LIỆU TRONG KHUNG ĐỌC
    // ============================================

    window.docCamNang = function (encodedId) {
        const id = decodeURIComponent(encodedId);
        const taiLieu = layDanhSach().find(
            item => String(item.id) === id
        );

        if (!taiLieu) {
            alert("Không tìm thấy tài liệu!");
            return;
        }

        if (!hopLeURL(taiLieu.url)) {
            alert("Link tài liệu không hợp lệ!");
            return;
        }

        taiLieuDangDoc = taiLieu;

        const frame = document.getElementById("manualReader");
        const title = document.getElementById("manualReaderTitle");

        if (title) {
            title.textContent = "📖 " + taiLieu.title;
        }

        if (frame) {
            frame.src = taiLieu.url;
            frame.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    };

    // ============================================
    // MỞ LINK TÀI LIỆU TRONG TAB MỚI
    // ============================================

    window.moLinkCamNang = function (encodedId) {
        const id = decodeURIComponent(encodedId);
        const taiLieu = layDanhSach().find(
            item => String(item.id) === id
        );

        if (!taiLieu || !hopLeURL(taiLieu.url)) {
            alert("Không tìm thấy link tài liệu hợp lệ!");
            return;
        }

        window.open(taiLieu.url, "_blank", "noopener,noreferrer");
    };

    // ========================================
    // TẢI LẠI
    // ========================================

    window.taiLaiCamNang = function () {
        if (!taiLieuDangDoc) {
            alert("Vui lòng chọn tài liệu trước!");
            return;
        }

        const frame = document.getElementById("manualReader");
        if (frame) frame.src = taiLieuDangDoc.url;
    };

    // ========================================
    // MỞ BÊN NGOÀI
    // ========================================

    window.moCamNangNgoai = function () {
        if (!taiLieuDangDoc) {
            alert("Vui lòng chọn tài liệu trước!");
            return;
        }

        if (!hopLeURL(taiLieuDangDoc.url)) {
            alert("Đường dẫn không hợp lệ!");
            return;
        }

        window.open(
            taiLieuDangDoc.url,
            "_blank",
            "noopener,noreferrer"
        );
    };

    // ========================================
    // XÓA TÀI LIỆU
    // ========================================

    window.xoaCamNang = function (encodedId) {
        const id = decodeURIComponent(encodedId);

        if (!confirm("Bạn có chắc muốn xóa tài liệu này?")) {
            return;
        }

        const data = layDanhSach().filter(
            item => String(item.id) !== id
        );

        if (!luuDanhSach(data)) return;

        if (
            taiLieuDangDoc &&
            String(taiLieuDangDoc.id) === id
        ) {
            taiLieuDangDoc = null;

            const frame = document.getElementById("manualReader");
            const title = document.getElementById("manualReaderTitle");

            if (frame) frame.src = "about:blank";
            if (title) title.textContent = "📖 KHUNG ĐỌC TÀI LIỆU";
        }

        window.hienThiCamNang();
    };

})();


function newsPage() {
    return `
        <div class="page-box">

            <h2>📰 TRANG ĐỌC BÁO ĐIỆN TỬ</h2>
            <p>Đọc báo trực tiếp trong phần mềm</p>

            <div class="news-tabs">

                <button class="action-button"
                    onclick="moBaoDienTu('nhandan')">
                    NHÂN DÂN
                </button>

                <button class="action-button"
                    onclick="moBaoDienTu('qdnd')">
                    QUÂN ĐỘI
                </button>

                <button class="action-button"
                    onclick="moBaoDienTu('cand')">
                    CÔNG AN
                </button>

                <button class="action-button"
                    onclick="moBaoDienTu('tuoitre')">
                    TUỔI TRẺ
                </button>

            </div>

            <div class="list-item">
                <h3 id="tenBaoDangDoc">
                    BÁO NHÂN DÂN
                </h3>

                <button class="action-button"
                    onclick="taiLaiBao()">
                    ↻ TẢI LẠI BÁO
                </button>

                <iframe
                    id="khungDocBao"
                    src="https://nhandan.vn/"
                    style="
                        width:100%;
                        height:750px;
                        border:1px solid #ccc;
                        border-radius:8px;
                        background:white;
                    "
                    loading="lazy"
                    referrerpolicy="no-referrer">
                </iframe>

                <p style="font-size:13px;color:#777">
                    Nếu báo không hiển thị do chính sách bảo mật
                    của trang báo, bạn có thể sử dụng nút
                    mở trang chính thức bên dưới.
                </p>

                <button class="action-button"
                    onclick="moTrangBaoNgoai()">
                    MỞ TRANG BÁO CHÍNH THỨC
                </button>
            </div>

            <h2>🎧 NGHE TIN VÀ PHÁT THANH</h2>

            <div class="list-item">
                <h3>Đài Tiếng nói Việt Nam - VOV</h3>

                <iframe
                    src="https://vov.vn/"
                    style="width:100%;height:500px;border:1px solid #ccc"
                    loading="lazy">
                </iframe>

                <a href="https://vov.vn/"
                   target="_blank"
                   rel="noopener noreferrer">
                    Truy cập VOV
                </a>
            </div>

        </div>
    `;
}


// DANH SÁCH BÁO ĐIỆN TỬ
const danhSachBaoDienTu = {
    nhandan: {
        ten: "BÁO NHÂN DÂN",
        url: "https://nhandan.vn/"
    },

    qdnd: {
        ten: "BÁO QUÂN ĐỘI NHÂN DÂN",
        url: "https://www.qdnd.vn/"
    },

    cand: {
        ten: "BÁO CÔNG AN NHÂN DÂN",
        url: "https://cand.com.vn/"
    },

    tuoitre: {
        ten: "BÁO TUỔI TRẺ",
        url: "https://tuoitre.vn/"
    }
};


// BÁO ĐANG ĐƯỢC CHỌN
let baoDangChon = "nhandan";


// CHUYỂN BÁO TRONG KHUNG ĐỌC
function moBaoDienTu(loai) {

    const bao = danhSachBaoDienTu[loai];

    if (!bao) return;

    baoDangChon = loai;

    const khung = document.getElementById("khungDocBao");
    const tieuDe = document.getElementById("tenBaoDangDoc");

    if (!khung || !tieuDe) return;

    tieuDe.innerText = bao.ten;

    khung.src = bao.url;
}


// TẢI LẠI BÁO
function taiLaiBao() {

    const bao = danhSachBaoDienTu[baoDangChon];

    const khung = document.getElementById("khungDocBao");

    if (!bao || !khung) return;

    khung.src = bao.url;
}


// MỞ TRANG BÁO CHÍNH THỨC
function moTrangBaoNgoai() {

    const bao = danhSachBaoDienTu[baoDangChon];

    if (!bao) return;

    window.open(
        bao.url,
        "_blank",
        "noopener,noreferrer"
    );
}

/* =====================================================
   MINI GAME ĐẤU TRƯỜNG TRI THỨC BBB11
===================================================== */

var bbb11QuizGameState = {
    questions: [],
    index: 0,
    score: 0,
    correct: 0,
    streak: 0,
    bestStreak: 0,
    timeLeft: 30,
    timer: null,
    mode: "quick",
    player: "Chiến sĩ",
    locked: false,
    doublePoints: false,
    level: 1,
    sessionId: 0
};

function quizEscapeHTML(value) {
    return String(value == null ? "" : value).replace(
        /[&<>"']/g,
        function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];
        }
    );
}

function layNganHangQuiz() {
    try {
        var data = JSON.parse(
            localStorage.getItem("bbb11_quiz") || "[]"
        );

        if (!Array.isArray(data)) return [];

        return data.filter(function (item) {
            return item &&
                typeof item.question === "string" &&
                item.answers &&
                ["A", "B", "C", "D"].every(function (key) {
                    return typeof item.answers[key] === "string";
                }) &&
                ["A", "B", "C", "D"].includes(item.correct);
        });
    } catch (error) {
        console.error("Lỗi đọc ngân hàng BBB11:", error);
        return [];
    }
}

function luuNganHangQuiz(data) {
    localStorage.setItem("bbb11_quiz", JSON.stringify(data));
}

function layLichSuQuizBBB11() {
    try {
        var data = JSON.parse(
            localStorage.getItem("bbb11_quiz_history") || "[]"
        );
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

function layBangXepHangQuiz() {
    try {
        var data = JSON.parse(
            localStorage.getItem("bbb11_quiz_leaderboard") || "[]"
        );
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

function quizPage() {
    setTimeout(function () {
        hienThiNganHangQuiz();
        hienThiLichSuQuiz();
        hienThiBangXepHangQuiz();
        capNhatThongKeQuizBBB11();
    }, 0);

    return `
        <div class="page-box bbb11-game">

            <section class="game-hero">
                <div class="game-hero-content">
                    <span class="game-eyebrow">
                        TIỂU ĐOÀN 3 • ĐẠI ĐỘI 11
                    </span>

                    <h2>ĐẤU TRƯỜNG TRI THỨC</h2>

                    <p>
                        Thử thách kiến thức. Bứt phá giới hạn.
                        Chinh phục mọi cấp độ!
                    </p>

                    <div class="game-hero-stats">
                        <div>
                            <strong id="gameTotalQuestions">0</strong>
                            <span>CÂU HỎI</span>
                        </div>
                        <div>
                            <strong id="gameBestScore">0</strong>
                            <span>ĐIỂM KỶ LỤC</span>
                        </div>
                        <div>
                            <strong id="gamePlayedCount">0</strong>
                            <span>LƯỢT CHƠI</span>
                        </div>
                    </div>
                </div>

                <div class="game-hero-emblem">★</div>
            </section>

            <section class="game-panel">
                <div class="game-section-heading">
                    <span class="game-section-icon">⚡</span>
                    <div>
                        <h3>CHỌN CHẾ ĐỘ CHƠI</h3>
                        <p>Mỗi lượt chơi là một thử thách mới</p>
                    </div>
                </div>

                <label class="game-label" for="quizPlayerName">
                    TÊN CHIẾN SĨ / BIỆT DANH
                </label>

                <input
                    id="quizPlayerName"
                    class="game-input"
                    maxlength="30"
                    placeholder="Nhập tên trước khi thi đấu..."
                >

                <div class="game-mode-grid">

                    <button class="game-mode-card"
                        onclick="batDauGameBBB11('quick')">
                        <span class="mode-symbol">⚡</span>
                        <strong>ĐẤU NHANH</strong>
                        <small>10 câu hỏi • 30 giây/câu</small>
                        <span class="mode-action">VÀO TRẬN →</span>
                    </button>

                    <button class="game-mode-card"
                        onclick="quayThuongBBB11()">
                        <span class="mode-symbol">🎡</span>
                        <strong>VÒNG QUAY</strong>
                        <small>May mắn quyết định thử thách</small>
                        <span class="mode-action">QUAY NGAY →</span>
                    </button>

                    <button class="game-mode-card"
                        onclick="batDauGameBBB11('level')">
                        <span class="mode-symbol">🏆</span>
                        <strong>VƯỢT CẤP ĐỘ</strong>
                        <small>Chinh phục từng vòng chơi</small>
                        <span class="mode-action">CHINH PHỤC →</span>
                    </button>

                    <button class="game-mode-card"
                        onclick="batDauGameBBB11('marathon')">
                        <span class="mode-symbol">🔥</span>
                        <strong>SINH TỒN KIẾN THỨC</strong>
                        <small>Trả lời liên tục để lập kỷ lục</small>
                        <span class="mode-action">THỬ SỨC →</span>
                    </button>

                    <button class="game-mode-card"
                        onclick="batDauGameBBB11('speed')">
                        <span class="mode-symbol">🚀</span>
                        <strong>THỬ THÁCH TỐC ĐỘ</strong>
                        <small>5 câu • thưởng điểm tốc độ</small>
                        <span class="mode-action">BỨT PHÁ →</span>
                    </button>

                    <button class="game-mode-card"
                        onclick="batDauGameBBB11('memory')">
                        <span class="mode-symbol">🧠</span>
                        <strong>TRÍ NHỚ SIÊU TỐC</strong>
                        <small>Đáp án được xáo trộn mỗi lượt</small>
                        <span class="mode-action">KIỂM TRA →</span>
                    </button>

                    <button class="game-mode-card"
                        onclick="batDauGameBBB11('challenge')">
                        <span class="mode-symbol">🎯</span>
                        <strong>THỬ THÁCH TỔNG HỢP</strong>
                        <small>15 câu hỏi ngẫu nhiên</small>
                        <span class="mode-action">VÀO THI →</span>
                    </button>

<button class="game-mode-card"
    onclick="window.bbb11GameBanBia()">
    <span class="mode-symbol">🎯</span>
    <strong>BẮN SÚNG AK</strong>
    <small>4 bia đáp án • 5 cột mốc • 30 giây/câu</small>
    <span class="mode-action">VÀO CHIẾN TRƯỜNG →</span>
</button>

                </div>

                <div id="quizWheelResult"
                    class="game-wheel-result"
                    aria-live="polite"></div>
            </section>

            <section class="game-panel game-arena" id="quizArena">
                <div class="game-empty">
                    <div class="game-empty-icon">🎮</div>
                    <h3>SẴN SÀNG CHƯA, CHIẾN SĨ?</h3>
                    <p>Chọn chế độ ở trên để bắt đầu cuộc chơi.</p>
                </div>
            </section>

            <section class="game-panel">
                <div class="game-section-heading">
                    <span class="game-section-icon">🥇</span>
                    <div>
                        <h3>BẢNG XẾP HẠNG</h3>
                        <p>Top thành tích lưu trên thiết bị này</p>
                    </div>
                </div>

                <div id="quizLeaderboard"></div>
            </section>

            <details class="game-panel game-management">
                <summary>
                    <span>🛠️ QUẢN LÝ CÂU HỎI</span>
                    <span class="game-summary-note">
                        Thêm hoặc xóa câu hỏi
                    </span>
                </summary>

                <div class="game-form">
                    <label class="game-label">NỘI DUNG CÂU HỎI</label>

                    <textarea id="quizQuestion"
                        class="game-input"
                        placeholder="Nhập nội dung câu hỏi..."></textarea>

                    <div class="game-answer-grid">
                        <input id="quizA" class="game-input"
                            placeholder="Đáp án A">
                        <input id="quizB" class="game-input"
                            placeholder="Đáp án B">
                        <input id="quizC" class="game-input"
                            placeholder="Đáp án C">
                        <input id="quizD" class="game-input"
                            placeholder="Đáp án D">
                    </div>

                    <label class="game-label" for="quizCorrect">
                        ĐÁP ÁN CHÍNH XÁC
                    </label>

                    <select id="quizCorrect" class="game-input">
                        <option value="A">Đáp án A</option>
                        <option value="B">Đáp án B</option>
                        <option value="C">Đáp án C</option>
                        <option value="D">Đáp án D</option>
                    </select>

                    <button class="game-primary-btn"
                        onclick="themCauHoiQuiz()">
                        + THÊM CÂU HỎI
                    </button>
                </div>

                <div class="game-section-heading">
                    <span class="game-section-icon">📚</span>
                    <div>
                        <h3>NGÂN HÀNG CÂU HỎI</h3>
                        <p id="quizCount">Đang tải...</p>
                    </div>
                </div>

                <div id="quizQuestionList"></div>
            </details>

            <section class="game-panel">
                <div class="game-section-heading">
                    <span class="game-section-icon">📜</span>
                    <div>
                        <h3>LỊCH SỬ THÀNH TÍCH</h3>
                        <p>Các lượt chơi gần đây trên thiết bị</p>
                    </div>
                </div>

                <div id="quizHistory"></div>
            </section>
        </div>
    `;
}
/* =====================================================
   PHẦN 2: THỐNG KÊ VÀ QUẢN LÝ NGÂN HÀNG CÂU HỎI
===================================================== */

function capNhatThongKeQuizBBB11() {
    var bank = layNganHangQuiz();
    var history = layLichSuQuizBBB11();
    var board = layBangXepHangQuiz();

    var total = document.getElementById("gameTotalQuestions");
    var best = document.getElementById("gameBestScore");
    var played = document.getElementById("gamePlayedCount");

    if (total) total.textContent = bank.length;

    var bestScore = board.reduce(function (max, item) {
        return Math.max(max, Number(item.score) || 0);
    }, 0);

    if (best) best.textContent = bestScore;
    if (played) played.textContent = history.length;
}

// THÊM CÂU HỎI
function themCauHoiQuiz() {
    var questionEl = document.getElementById("quizQuestion");
    var aEl = document.getElementById("quizA");
    var bEl = document.getElementById("quizB");
    var cEl = document.getElementById("quizC");
    var dEl = document.getElementById("quizD");
    var correctEl = document.getElementById("quizCorrect");

    if (!questionEl || !aEl || !bEl || !cEl || !dEl || !correctEl) {
        alert("Không tìm thấy biểu mẫu thêm câu hỏi!");
        return;
    }

    var question = questionEl.value.trim();

    var answers = {
        A: aEl.value.trim(),
        B: bEl.value.trim(),
        C: cEl.value.trim(),
        D: dEl.value.trim()
    };

    if (!question || Object.values(answers).some(function (value) {
        return !value;
    })) {
        alert("Vui lòng nhập câu hỏi và đầy đủ 4 đáp án!");
        return;
    }

    var bank = layNganHangQuiz();

    bank.push({
        id: Date.now().toString(),
        question: question,
        answers: answers,
        correct: correctEl.value
    });

    try {
        luuNganHangQuiz(bank);
    } catch (error) {
        alert("Không lưu được câu hỏi. Hãy kiểm tra bộ nhớ trình duyệt!");
        return;
    }

    questionEl.value = "";
    aEl.value = "";
    bEl.value = "";
    cEl.value = "";
    dEl.value = "";

    hienThiNganHangQuiz();
    capNhatThongKeQuizBBB11();

    alert("Đã thêm câu hỏi vào ngân hàng BBB11!");
}

// HIỂN THỊ DANH SÁCH CÂU HỎI
function hienThiNganHangQuiz() {
    var khung = document.getElementById("quizQuestionList");
    if (!khung) return;

    var bank = layNganHangQuiz();
    var count = document.getElementById("quizCount");

    if (count) {
        count.textContent = "Tổng số câu hỏi: " + bank.length;
    }

    if (!bank.length) {
        khung.innerHTML =
            '<div class="game-empty"><p>Chưa có câu hỏi. Hãy thêm câu hỏi để bắt đầu!</p></div>';
        return;
    }

    khung.innerHTML = bank.map(function (item, index) {
        return `
            <div class="game-bank-item">
                <strong>CÂU ${index + 1}</strong>

                <p>${quizEscapeHTML(item.question)}</p>

                <div class="game-bank-options">
                    <span>A. ${quizEscapeHTML(item.answers.A)}</span>
                    <span>B. ${quizEscapeHTML(item.answers.B)}</span>
                    <span>C. ${quizEscapeHTML(item.answers.C)}</span>
                    <span>D. ${quizEscapeHTML(item.answers.D)}</span>
                </div>

                <button class="game-delete-btn"
                    onclick="xoaCauHoiQuiz('${quizEscapeHTML(item.id)}')">
                    XÓA CÂU HỎI
                </button>
            </div>
        `;
    }).join("");
}

// XÓA CÂU HỎI
function xoaCauHoiQuiz(id) {
    if (!confirm("Bạn có chắc muốn xóa câu hỏi này?")) return;

    var bank = layNganHangQuiz().filter(function (item) {
        return String(item.id) !== String(id);
    });

    try {
        luuNganHangQuiz(bank);
    } catch (error) {
        alert("Không thể cập nhật ngân hàng câu hỏi!");
        return;
    }

    hienThiNganHangQuiz();
    capNhatThongKeQuizBBB11();
}
/* =====================================================
   PHẦN 3: ĐIỀU KHIỂN TRÒ CHƠI
===================================================== */

// DỪNG ĐỒNG HỒ
function dungDongHoQuizBBB11() {
    if (bbb11QuizGameState.timer) {
        clearInterval(bbb11QuizGameState.timer);
        bbb11QuizGameState.timer = null;
    }
}

// TRỘN DANH SÁCH CÂU HỎI
function tronDanhSachQuizBBB11(list) {
    var result = list.slice();

    for (var i = result.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = result[i];
        result[i] = result[j];
        result[j] = temp;
    }

    return result;
}

// BẮT ĐẦU GAME
function batDauGameBBB11(mode, doublePoints) {
    dungDongHoQuizBBB11();

    var bank = layNganHangQuiz();

    if (!bank.length) {
        alert("Ngân hàng chưa có câu hỏi. Hãy thêm câu hỏi trước!");
        return;
    }

    var nameEl = document.getElementById("quizPlayerName");
    var player = nameEl && nameEl.value.trim()
        ? nameEl.value.trim()
        : "Chiến sĩ";

    var questions = tronDanhSachQuizBBB11(bank);

    // Giới hạn số câu theo chế độ
    if (mode === "quick") {
        questions = questions.slice(0, 10);
    } else if (mode === "level") {
        questions = questions.slice(0, 5);
    } else if (mode === "speed") {
        questions = questions.slice(0, 5);
    } else if (mode === "memory") {
        questions = questions.slice(0, 5);
    } else if (mode === "challenge") {
        questions = questions.slice(0, 15);
    }

    bbb11QuizGameState = {
        questions: questions,
        index: 0,
        score: 0,
        correct: 0,
        streak: 0,
        bestStreak: 0,
        timeLeft: 30,
        timer: null,
        mode: mode || "quick",
        player: player.slice(0, 30),
        locked: false,
        doublePoints: Boolean(doublePoints),
        level: 1,
        sessionId: Date.now()
    };

    hienThiCauHoiGameBBB11();
}

// HIỂN THỊ CÂU HỎI
function hienThiCauHoiGameBBB11() {
    dungDongHoQuizBBB11();

    var state = bbb11QuizGameState;
    var arena = document.getElementById("quizArena");

    if (!arena) return;

    if (state.index >= state.questions.length) {
        ketThucGameBBB11();
        return;
    }

    state.locked = false;
    state.timeLeft = 30;

    var item = state.questions[state.index];
    var total = state.questions.length;
    var progress = (state.index / total) * 100;

    var modeNames = {
        quick: "⚡ ĐẤU NHANH",
        level: "🏆 VƯỢT CẤP ĐỘ",
        marathon: "🔥 SINH TỒN KIẾN THỨC",
        speed: "🚀 THỬ THÁCH TỐC ĐỘ",
        memory: "🧠 TRÍ NHỚ SIÊU TỐC",
        challenge: "🎯 THỬ THÁCH TỔNG HỢP"
    };

    arena.innerHTML = `
        <div class="game-live-header">
            <span class="game-live-tag">● ĐANG THI ĐẤU</span>
            <span class="game-live-mode">
                ${modeNames[state.mode] || "🎮 THỬ THÁCH"}
            </span>
        </div>

        <div class="game-progress-track">
            <div class="game-progress-fill"
                style="width:${progress}%"></div>
        </div>

        <div class="game-score-strip">
            <div>
                <small>CÂU HỎI</small>
                <strong>${state.index + 1}/${total}</strong>
            </div>
            <div>
                <small>ĐIỂM</small>
                <strong id="gameLiveScore">${state.score}</strong>
            </div>
            <div>
                <small>LIÊN TIẾP</small>
                <strong id="gameLiveStreak">${state.streak} 🔥</strong>
            </div>
        </div>

        <div class="game-timer-wrap">
            <div class="game-timer" id="gameTimer">30</div>
            <span>GIÂY CÒN LẠI</span>
        </div>

        <div class="game-question-card">
            <span class="game-question-number">
                THỬ THÁCH ${String(state.index + 1).padStart(2, "0")}
            </span>

            <h3>${quizEscapeHTML(item.question)}</h3>

            <div class="game-choice-grid">
                ${["A", "B", "C", "D"].map(function (key) {
                    return `
                        <button class="game-choice"
                            onclick="chonDapAnGameBBB11('${key}')">
                            <span class="game-choice-letter">${key}</span>
                            <span>${quizEscapeHTML(item.answers[key])}</span>
                        </button>
                    `;
                }).join("")}
            </div>

            <div id="gameFeedback"
                class="game-feedback"
                aria-live="polite"></div>
        </div>
    `;

    var sessionId = state.sessionId;

    state.timer = setInterval(function () {
        if (sessionId !== bbb11QuizGameState.sessionId) {
            dungDongHoQuizBBB11();
            return;
        }

        state.timeLeft--;

        var timerEl = document.getElementById("gameTimer");

        if (timerEl) {
            timerEl.textContent = Math.max(0, state.timeLeft);

            timerEl.classList.toggle(
                "timer-danger",
                state.timeLeft <= 10
            );
        }

        if (state.timeLeft <= 0) {
            chonDapAnGameBBB11(null);
        }
    }, 1000);
}

// CHỌN ĐÁP ÁN VÀ CHẤM ĐIỂM
function chonDapAnGameBBB11(answer) {
    var state = bbb11QuizGameState;

    if (state.locked) return;

    state.locked = true;
    dungDongHoQuizBBB11();

    var item = state.questions[state.index];

    if (!item) return;

    var correct = answer === item.correct;
    var points = 0;

    var buttons = document.querySelectorAll(
        "#quizArena .game-choice"
    );

    buttons.forEach(function (button) {
        button.disabled = true;

        var letter = button.querySelector(".game-choice-letter");

        if (!letter) return;

        if (letter.textContent === item.correct) {
            button.classList.add("choice-correct");
        } else if (letter.textContent === answer) {
            button.classList.add("choice-wrong");
        }
    });

    if (correct) {
        state.correct++;
        state.streak++;

        state.bestStreak = Math.max(
            state.bestStreak,
            state.streak
        );

        points = 100 + state.timeLeft * 5;

        if (state.streak >= 3) {
            points += 50;
        }

        // Thưởng thêm điểm ở chế độ tốc độ
        if (state.mode === "speed") {
            points += 100;
        }

        if (state.doublePoints) {
            points *= 2;
        }

        state.score += points;
    } else {
        state.streak = 0;
    }

    var feedback = document.getElementById("gameFeedback");

    if (feedback) {
        feedback.innerHTML = correct
            ? `
                <div class="feedback-correct">
                    ✓ CHÍNH XÁC! +${points} ĐIỂM
                </div>
            `
            : `
                <div class="feedback-wrong">
                    ${answer === null
                        ? "⌛ HẾT THỜI GIAN!"
                        : "✕ CHƯA CHÍNH XÁC!"}
                    <p>
                        Đáp án đúng:
                        <strong>${item.correct}</strong>
                    </p>
                </div>
            `;
    }

    var liveScore = document.getElementById("gameLiveScore");
    var liveStreak = document.getElementById("gameLiveStreak");

    if (liveScore) {
        liveScore.textContent = state.score;
    }

    if (liveStreak) {
        liveStreak.textContent = state.streak + " 🔥";
    }

    if (feedback) {
        var nextButton = document.createElement("button");

        nextButton.className = "game-primary-btn game-next-btn";

        nextButton.textContent =
            state.index + 1 >= state.questions.length
                ? "XEM KẾT QUẢ 🏆"
                : "CÂU TIẾP THEO →";

        nextButton.onclick = function () {
            state.index++;
            hienThiCauHoiGameBBB11();
        };

        feedback.appendChild(nextButton);
    }
}

/* =====================================================
   PHẦN 4: KẾT QUẢ, LỊCH SỬ VÀ BẢNG XẾP HẠNG
===================================================== */

// KẾT THÚC TRẬN ĐẤU
function ketThucGameBBB11() {
    dungDongHoQuizBBB11();

    var state = bbb11QuizGameState;
    var arena = document.getElementById("quizArena");

    if (!arena || !state.questions.length) return;

    var total = state.questions.length;
    var accuracy = Math.round(state.correct / total * 100);

    var result = {
        id: Date.now().toString(),
        player: state.player,
        mode: state.mode,
        score: state.score,
        correct: state.correct,
        total: total,
        accuracy: accuracy,
        bestStreak: state.bestStreak,
        date: new Date().toLocaleString("vi-VN")
    };

    // LƯU LỊCH SỬ
    var history = layLichSuQuizBBB11();
    history.unshift(result);

    try {
        localStorage.setItem(
            "bbb11_quiz_history",
            JSON.stringify(history.slice(0, 100))
        );
    } catch (error) {
        console.warn("Không lưu được lịch sử game:", error);
    }

    // LƯU BẢNG XẾP HẠNG
    var board = layBangXepHangQuiz();
    board.push(result);

    board.sort(function (a, b) {
        return (Number(b.score) || 0) - (Number(a.score) || 0);
    });

    try {
        localStorage.setItem(
            "bbb11_quiz_leaderboard",
            JSON.stringify(board.slice(0, 50))
        );
    } catch (error) {
        console.warn("Không lưu được bảng xếp hạng:", error);
    }

    var message = accuracy >= 80
        ? "XUẤT SẮC! BẠN ĐÃ CHINH PHỤC ĐẤU TRƯỜNG!"
        : accuracy >= 50
            ? "LÀM TỐT LẮM! HÃY TIẾP TỤC LUYỆN TẬP!"
            : "ĐỪNG BỎ CUỘC! HÃY THỬ LẠI!";

    arena.innerHTML = `
        <div class="game-result">
            <div class="game-result-medal">
                ${accuracy >= 80 ? "🏆" : accuracy >= 50 ? "🥈" : "🎯"}
            </div>

            <span class="game-live-tag">ĐÃ HOÀN THÀNH</span>

            <h2>${quizEscapeHTML(message)}</h2>

            <p class="game-result-player">
                Chiến sĩ: ${quizEscapeHTML(state.player)}
            </p>

            <div class="game-result-score">
                <small>TỔNG ĐIỂM</small>
                <strong>${state.score}</strong>
            </div>

            <div class="game-result-stats">
                <div>
                    <strong>${state.correct}/${total}</strong>
                    <span>CÂU ĐÚNG</span>
                </div>

                <div>
                    <strong>${accuracy}%</strong>
                    <span>CHÍNH XÁC</span>
                </div>

                <div>
                    <strong>${state.bestStreak}</strong>
                    <span>CHUỖI ĐÚNG</span>
                </div>
            </div>

            <button type="button"
                class="game-primary-btn"
                onclick="batDauGameBBB11('${state.mode}', ${state.doublePoints})">
                🔄 CHƠI LẠI
            </button>

            <button type="button"
                class="game-secondary-btn"
                onclick="quayLaiMenuGameBBB11()">
                ↩ CHỌN CHẾ ĐỘ KHÁC
            </button>
        </div>
    `;

    hienThiLichSuQuiz();
    hienThiBangXepHangQuiz();
    capNhatThongKeQuizBBB11();
}

// QUAY LẠI KHU VỰC CHỌN CHẾ ĐỘ
function quayLaiMenuGameBBB11() {
    dungDongHoQuizBBB11();

    var arena = document.getElementById("quizArena");

    if (arena) {
        arena.innerHTML = `
            <div class="game-empty">
                <div class="game-empty-icon">🎮</div>
                <h3>SẴN SÀNG CHƯA, CHIẾN SĨ?</h3>
                <p>Chọn một chế độ phía trên để bắt đầu.</p>
            </div>
        `;
    }
}

// HIỂN THỊ BẢNG XẾP HẠNG
function hienThiBangXepHangQuiz() {
    var container = document.getElementById("quizLeaderboard");

    if (!container) return;

    var board = layBangXepHangQuiz();

    board.sort(function (a, b) {
        return (Number(b.score) || 0) - (Number(a.score) || 0);
    });

    if (!board.length) {
        container.innerHTML = `
            <div class="game-empty">
                <p>🏅 Chưa có thành tích. Hãy là người đầu tiên!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="game-table">
            <div class="game-table-row game-table-head">
                <span>HẠNG</span>
                <span>CHIẾN SĨ</span>
                <span>ĐIỂM</span>
                <span>CHÍNH XÁC</span>
            </div>

            ${board.slice(0, 10).map(function (item, index) {
                var medal = index === 0
                    ? "🥇"
                    : index === 1
                        ? "🥈"
                        : index === 2
                            ? "🥉"
                            : String(index + 1);

                return `
                    <div class="game-table-row">
                        <span>${medal}</span>
                        <span>${quizEscapeHTML(item.player || "Chiến sĩ")}</span>
                        <strong>${Number(item.score) || 0}</strong>
                        <span>${Number(item.accuracy) || 0}%</span>
                    </div>
                `;
            }).join("")}
        </div>
    `;
}

// HIỂN THỊ LỊCH SỬ THI ĐẤU
function hienThiLichSuQuiz() {
    var container = document.getElementById("quizHistory");

    if (!container) return;

    var history = layLichSuQuizBBB11();

    if (!history.length) {
        container.innerHTML = `
            <div class="game-empty">
                <p>📜 Lịch sử sẽ xuất hiện sau trận đấu đầu tiên.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = history.slice(0, 10).map(function (item) {
        return `
            <div class="game-history-item">
                <div>
                    <strong>${quizEscapeHTML(item.player || "Chiến sĩ")}</strong>
                    <small>${quizEscapeHTML(item.date || "")}</small>
                </div>

                <div class="game-history-score">
                    <strong>${Number(item.score) || 0} điểm</strong>
                    <small>
                        ${Number(item.correct) || 0}/${Number(item.total) || 0}
                        câu đúng
                    </small>
                </div>
            </div>
        `;
    }).join("");
}

/* =====================================================
   PHẦN 5: VÒNG QUAY MAY MẮN BBB11
===================================================== */

// VÒNG QUAY CHỌN CHẾ ĐỘ
function quayThuongBBB11() {
    var arena = document.getElementById("quizArena");

    if (!arena) return;

    if (!layNganHangQuiz().length) {
        alert("Bạn hãy thêm câu hỏi trước khi quay thưởng!");
        return;
    }

    dungDongHoQuizBBB11();

    var prizes = [
        {
            name: "⚡ ĐẤU NHANH",
            mode: "quick",
            description: "10 câu hỏi để khởi động"
        },
        {
            name: "🏆 VƯỢT CẤP ĐỘ",
            mode: "level",
            description: "Chinh phục 5 câu hỏi"
        },
        {
            name: "🔥 SINH TỒN KIẾN THỨC",
            mode: "marathon",
            description: "Thử sức với toàn bộ ngân hàng câu hỏi"
        },
        {
            name: "🚀 THỬ THÁCH TỐC ĐỘ",
            mode: "speed",
            description: "5 câu hỏi tốc độ"
        },
        {
            name: "🧠 TRÍ NHỚ SIÊU TỐC",
            mode: "memory",
            description: "5 câu hỏi với đáp án đảo vị trí"
        },
        {
            name: "💎 THỬ THÁCH TỔNG HỢP",
            mode: "challenge",
            description: "15 câu hỏi tổng hợp"
        }
    ];

    arena.innerHTML = `
        <div class="game-wheel-screen">
            <div class="game-wheel-icon" id="gameWheelIcon">🎡</div>

            <h2>VÒNG QUAY MAY MẮN</h2>

            <p id="gameWheelMessage">
                Vận may sẽ quyết định thử thách của bạn!
            </p>

            <button type="button"
                class="game-primary-btn"
                id="gameSpinButton"
                onclick="batDauQuayBBB11()">
                🎯 QUAY NGAY
            </button>

            <div id="gameWheelResult"></div>
        </div>
    `;
}

// XỬ LÝ QUAY
function batDauQuayBBB11() {
    var button = document.getElementById("gameSpinButton");
    var icon = document.getElementById("gameWheelIcon");
    var message = document.getElementById("gameWheelMessage");
    var result = document.getElementById("gameWheelResult");

    if (!button || !icon || !message || !result) return;

    if (button.disabled) return;

    button.disabled = true;
    button.textContent = "⏳ ĐANG QUAY...";

    icon.classList.add("game-wheel-spinning");
    message.textContent = "Đang chọn thử thách của bạn...";

    var prizes = [
        {
            name: "⚡ ĐẤU NHANH",
            mode: "quick",
            description: "10 câu hỏi để khởi động"
        },
        {
            name: "🏆 VƯỢT CẤP ĐỘ",
            mode: "level",
            description: "Chinh phục 5 câu hỏi"
        },
        {
            name: "🔥 SINH TỒN KIẾN THỨC",
            mode: "marathon",
            description: "Thử sức với toàn bộ ngân hàng câu hỏi"
        },
        {
            name: "🚀 THỬ THÁCH TỐC ĐỘ",
            mode: "speed",
            description: "5 câu hỏi tốc độ"
        },
        {
            name: "🧠 TRÍ NHỚ SIÊU TỐC",
            mode: "memory",
            description: "5 câu hỏi đảo vị trí đáp án"
        },
        {
            name: "💎 THỬ THÁCH TỔNG HỢP",
            mode: "challenge",
            description: "15 câu hỏi tổng hợp"
        }
    ];

    var prize = prizes[Math.floor(Math.random() * prizes.length)];

    // Hiệu ứng quay được tạo bằng CSS.
    // Dùng setTimeout để người chơi thấy hiệu ứng.
    setTimeout(function () {
        icon.classList.remove("game-wheel-spinning");

        message.textContent = "🎉 THỬ THÁCH ĐÃ ĐƯỢC CHỌN!";

        result.innerHTML = `
            <div class="game-wheel-prize">
                <h3>${quizEscapeHTML(prize.name)}</h3>
                <p>${quizEscapeHTML(prize.description)}</p>

                <button type="button"
                    class="game-primary-btn"
                    onclick="batDauGameBBB11('${prize.mode}')">
                    BẮT ĐẦU THỬ THÁCH →
                </button>

                <button type="button"
                    class="game-secondary-btn"
                    onclick="quayThuongBBB11()">
                    QUAY LẠI
                </button>
            </div>
        `;

        button.textContent = "✓ ĐÃ QUAY XONG";
    }, 1400);
}

// THỬ THÁCH NHÂN ĐÔI ĐIỂM
function batDauGameNhanDoiBBB11(mode) {
    batDauGameBBB11(mode || "challenge", true);
}

/* =========================================
   PHẦN 6: KẾT THÚC LƯỢT CHƠI BBB11
   Đồng hồ - tính điểm - lưu lịch sử
========================================= */

window.bbb11KetThucLuotChoi = function (lyDo = "completed") {
    const game = window.bbb11QuizGameState;

    if (!game || game.daKetThuc) return;

    game.daKetThuc = true;

    if (game.timer) {
        clearInterval(game.timer);
        game.timer = null;
    }

    const diem = Number(game.diem || 0);
    const tenNguoiChoi =
        localStorage.getItem("bbb11CurrentUser") ||
        window.bbb11CurrentUser ||
        "Người chơi";

    const ketQua = {
        ten: tenNguoiChoi,
        diem: diem,
        soCauDung: Number(game.soCauDung || 0),
        soCauSai: Number(game.soCauSai || 0),
        thoiGian: new Date().toLocaleString("vi-VN"),
        cheDo: game.cheDo || "quick",
        lyDo: lyDo
    };

    // Lưu lịch sử chơi riêng
    try {
        const lichSu = JSON.parse(
            localStorage.getItem("bbb11_quiz_history") || "[]"
        );

        lichSu.unshift(ketQua);

        localStorage.setItem(
            "bbb11_quiz_history",
            JSON.stringify(lichSu.slice(0, 200))
        );
    } catch (e) {
        console.error("Không thể lưu lịch sử BBB11:", e);
    }

    // Lưu bảng xếp hạng riêng
    try {
        const bangXepHang = JSON.parse(
            localStorage.getItem("bbb11_quiz_ranking") || "[]"
        );

        bangXepHang.push(ketQua);

        bangXepHang.sort((a, b) => Number(b.diem) - Number(a.diem));

        localStorage.setItem(
            "bbb11_quiz_ranking",
            JSON.stringify(bangXepHang.slice(0, 100))
        );
    } catch (e) {
        console.error("Không thể lưu bảng xếp hạng BBB11:", e);
    }

    const ketQuaEl = document.getElementById("bbb11KetQua");

    if (ketQuaEl) {
        ketQuaEl.innerHTML = `
            <div class="bbb11-result-card">
                <h2>🏆 KẾT THÚC TRÒ CHƠI</h2>
                <p>Người chơi: ${String(ketQua.ten)
                    .replace(/&/g, "&amp;")
                    .replace(/</g, "&lt;")
                    .replace(/>/g, "&gt;")}</p>
                <h1>${diem} điểm</h1>
                <p>✅ Số câu đúng: ${ketQua.soCauDung}</p>
                <p>❌ Số câu sai: ${ketQua.soCauSai}</p>
                <button onclick="bbb11BatDauLai()">
                    🔄 Chơi lại
                </button>
            </div>
        `;
    }

    document.dispatchEvent(
        new CustomEvent("bbb11QuizFinished", { detail: ketQua })
    );
};


/* Xem lịch sử chơi */
window.bbb11LayLichSu = function () {
    try {
        return JSON.parse(
            localStorage.getItem("bbb11_quiz_history") || "[]"
        );
    } catch (e) {
        return [];
    }
};


/* Xem bảng xếp hạng */
window.bbb11LayBangXepHang = function () {
    try {
        return JSON.parse(
            localStorage.getItem("bbb11_quiz_ranking") || "[]"
        ).sort((a, b) => Number(b.diem) - Number(a.diem));
    } catch (e) {
        return [];
    }
};


/* Bắt đầu lại - dùng lại hàm khởi động ở phần trước */
window.bbb11BatDauLai = function () {
    const game = window.bbb11QuizGameState;

    if (game && game.timer) {
        clearInterval(game.timer);
    }

    if (typeof window.bbb11KhoiDongGame === "function") {
        window.bbb11KhoiDongGame();
    } else {
        alert(
            "Chưa tìm thấy hàm khởi động game. " +
            "Hãy kiểm tra tên hàm bắt đầu ở các phần trước."
        );
    }
};

/* =========================================
   PHẦN 7: BẢNG XẾP HẠNG VÀ LỊCH SỬ BBB11
========================================= */

window.bbb11HienThiBangXepHang = function () {
    const danhSach = window.bbb11LayBangXepHang();
    const noiDung = document.getElementById("bbb11BangXepHang");

    if (!noiDung) {
        alert("Không tìm thấy khu vực bảng xếp hạng!");
        return;
    }

    if (!danhSach.length) {
        noiDung.innerHTML = "<p>Chưa có dữ liệu xếp hạng.</p>";
        return;
    }

    noiDung.innerHTML = `
        <h2>🏆 BẢNG XẾP HẠNG BBB11</h2>
        <div class="bbb11-ranking-list">
            ${danhSach.slice(0, 20).map((item, index) => `
                <div class="bbb11-ranking-item">
                    <span>${index === 0 ? "🥇" :
                        index === 1 ? "🥈" :
                        index === 2 ? "🥉" : index + 1}</span>
                    <strong>${String(item.ten || "Người chơi")
                        .replace(/&/g, "&amp;")
                        .replace(/</g, "&lt;")
                        .replace(/>/g, "&gt;")}</strong>
                    <b>${Number(item.diem) || 0} điểm</b>
                </div>
            `).join("")}
        </div>
    `;
};


window.bbb11HienThiLichSu = function () {
    const danhSach = window.bbb11LayLichSu();
    const noiDung = document.getElementById("bbb11LichSu");

    if (!noiDung) {
        alert("Không tìm thấy khu vực lịch sử chơi!");
        return;
    }

    if (!danhSach.length) {
        noiDung.innerHTML = "<p>Bạn chưa có lịch sử chơi.</p>";
        return;
    }

    noiDung.innerHTML = `
        <h2>📜 LỊCH SỬ CHƠI</h2>
        ${danhSach.slice(0, 30).map(item => `
            <div class="bbb11-history-item">
                <strong>${String(item.ten || "Người chơi")
                    .replace(/&/g, "&amp;")
                    .replace(/</g, "&lt;")
                    .replace(/>/g, "&gt;")}</strong>
                <span>${Number(item.diem) || 0} điểm</span>
                <small>${String(item.thoiGian || "")}</small>
            </div>
        `).join("")}
    `;
};

/* ==========================================
   BBB11 - BẮN SÚNG AK CHINH PHỤC CỘT MỐC
   Trò chơi trắc nghiệm dạng bắn 4 bia
========================================== */

window.bbb11GameBanBia = function () {
   const root = document.getElementById("quizArena");

    if (!root) {
        alert("Chưa tìm thấy khu vực trò chơi bbb11BanBia!");
        return;
    }

    const cauHoi = [
        {
            q: "Pháo đài Láng nổ súng mở đầu Toàn quốc kháng chiến vào ngày nào?",
            a: ["19/12/1946", "02/09/1945", "07/05/1954", "10/10/1954"],
            d: 0,
            gt: "Ngày 19/12/1946, quân và dân Hà Nội mở đầu Toàn quốc kháng chiến."
        },
        {
            q: "Ngày Quốc khánh nước Việt Nam là ngày nào?",
            a: ["30/04/1975", "02/09/1945", "19/08/1945", "07/05/1954"],
            d: 1,
            gt: "Ngày 02/09/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập."
        },
        {
            q: "Chiến thắng Điện Biên Phủ diễn ra vào năm nào?",
            a: ["1945", "1946", "1954", "1975"],
            d: 2,
            gt: "Chiến thắng Điện Biên Phủ diễn ra ngày 07/05/1954."
        },
        {
            q: "Ngày giải phóng miền Nam, thống nhất đất nước là ngày nào?",
            a: ["02/09/1945", "07/05/1954", "19/08/1945", "30/04/1975"],
            d: 3,
            gt: "Ngày 30/04/1975 đánh dấu giải phóng miền Nam, thống nhất đất nước."
        },
        {
            q: "Quân đội nhân dân Việt Nam thành lập ngày nào?",
            a: ["22/12/1944", "22/12/1945", "19/12/1946", "02/09/1945"],
            d: 0,
            gt: "Ngày 22/12/1944 là ngày thành lập Quân đội nhân dân Việt Nam."
        },
        {
            q: "Ai là người đọc Tuyên ngôn Độc lập ngày 02/09/1945?",
            a: ["Võ Nguyên Giáp", "Hồ Chí Minh", "Phạm Văn Đồng", "Trường Chinh"],
            d: 1,
            gt: "Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình."
        },
        {
            q: "Chiến dịch Điện Biên Phủ kết thúc thắng lợi vào ngày nào?",
            a: ["30/04/1975", "22/12/1944", "07/05/1954", "02/09/1945"],
            d: 2,
            gt: "Chiến dịch Điện Biên Phủ kết thúc thắng lợi ngày 07/05/1954."
        },
        {
            q: "Ngày truyền thống của Quân đội nhân dân Việt Nam là ngày nào?",
            a: ["01/05", "02/09", "19/08", "22/12"],
            d: 3,
            gt: "Ngày 22/12 hằng năm là ngày thành lập và ngày hội Quốc phòng toàn dân."
        },
        {
            q: "Cách làm nào thể hiện tinh thần đoàn kết trong tập thể?",
            a: ["Hỗ trợ đồng đội, cùng hoàn thành nhiệm vụ", "Chỉ quan tâm bản thân", "Đùn đẩy trách nhiệm", "Không phối hợp"],
            d: 0,
            gt: "Đoàn kết và hỗ trợ đồng đội góp phần hoàn thành nhiệm vụ chung."
        },
        {
            q: "Khi phát hiện sai sót trong nhiệm vụ, cần làm gì?",
            a: ["Che giấu", "Báo cáo và chủ động khắc phục", "Đổ lỗi", "Bỏ qua"],
            d: 1,
            gt: "Cần trung thực báo cáo, nhận trách nhiệm và khắc phục sai sót."
        }
    ];

    let viTri = 0;
    let diem = 0;
    let dung = 0;
    let sai = 0;
    let daChon = false;
    let timer = null;
    let giay = 30;
    let daKetThuc = false;

    const thoatTimer = () => {
        if (timer) clearInterval(timer);
        timer = null;
    };

    function anToan(s) {
        return String(s).replace(/[&<>"']/g, c => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;",
            '"': "&quot;", "'": "&#39;"
        })[c]);
    }

    function hienThi() {
        thoatTimer();

        if (viTri >= cauHoi.length) {
            ketThuc();
            return;
        }

        daChon = false;
        giay = 30;

        const c = cauHoi[viTri];
        const cotMoc = Math.floor(viTri / 2) + 1;

        root.innerHTML = `
            <div class="bb11-arena">
                <header class="bb11-hud">
                    <div class="bb11-player">🎖️ CHIẾN SĨ BBB11</div>
                    <div>CÂU ${viTri + 1}/${cauHoi.length}</div>
                    <div class="bb11-clock" id="bb11Clock">30</div>
                    <div>⭐ <span id="bb11Score">${diem}</span></div>
                </header>

                <div class="bb11-map">
                    <div class="bb11-checkpoints">
                        ${[1,2,3,4,5].map(n => `
                            <div class="bb11-checkpoint
                                ${n <= cotMoc ? "passed" : ""}">
                                <span>${n < cotMoc ? "✓" : "★"}</span>
                                <small>MỐC ${n}</small>
                            </div>
                        `).join("")}
                    </div>

                    <div class="bb11-question">
                        <span class="bb11-label">NHIỆM VỤ ${viTri + 1}</span>
                        <h3>${anToan(c.q)}</h3>
                        <p>🎯 Chọn một trong bốn bia đáp án!</p>
                    </div>

                    <div class="bb11-targets" id="bb11Targets">
                        ${c.a.map((a, i) => `
                            <button class="bb11-target"
                                data-answer="${i}"
                                aria-label="Bia ${String.fromCharCode(65+i)}">
                                <span class="bb11-target-ring">
                                    <span class="bb11-target-letter">
                                        ${String.fromCharCode(65+i)}
                                    </span>
                                </span>
                                <span class="bb11-target-text">
                                    ${anToan(a)}
                                </span>
                            </button>
                        `).join("")}
                    </div>

                 
<div class="bb11-aim-layer" id="bb11AimLayer">
    <div class="bb11-crosshair" id="bb11Crosshair">
        <span></span>
    </div>
    <div class="bb11-bullet" id="bb11Bullet"></div>
</div>

<div class="bb11-weapon-area">
    <div class="bb11-rifle" aria-label="Súng trong trò chơi">
        
<span class="bb11-rifle-icon">🔫</span>



        <span class="bb11-rifle-label">AK • BBB11</span>
    </div>
    <button type="button" class="bb11-fire-button"
        id="bb11FireButton">
        🔥 BẮN
    </button>
    <p class="bb11-aim-hint">
        Di chuyển tâm ngắm vào bia rồi nhấn BẮN
    </p>
</div>


                    <div class="bb11-feedback" id="bb11Feedback">
                        Chọn bia để trả lời câu hỏi
                    </div>

                    <div class="bb11-bottom">
                        <span>🎯 ĐÚNG: ${dung}</span>
                        <span>❌ SAI: ${sai}</span>
                        <span>🏁 MỐC ${cotMoc}/5</span>
                    </div>
                </div>
            </div>
        `;

       
const map = root.querySelector(".bb11-map");
const aimLayer = root.querySelector("#bb11AimLayer");
const crosshair = root.querySelector("#bb11Crosshair");
const bullet = root.querySelector("#bb11Bullet");
const fireButton = root.querySelector("#bb11FireButton");

let aimX = map.clientWidth / 2;
let aimY = map.clientHeight * 0.48;
let selectedTarget = null;

function capNhatTamNgam(x, y) {
    const rect = map.getBoundingClientRect();

    aimX = Math.max(0, Math.min(map.clientWidth, x));
    aimY = Math.max(0, Math.min(map.clientHeight, y));

    crosshair.style.left = aimX + "px";
    crosshair.style.top = aimY + "px";

    const element = document.elementFromPoint(
        rect.left + aimX,
        rect.top + aimY
    );

    selectedTarget = element
        ? element.closest("[data-answer]")
        : null;

    if (selectedTarget && !map.contains(selectedTarget)) {
        selectedTarget = null;
    }
}

map.addEventListener("pointermove", function (event) {
    const rect = map.getBoundingClientRect();

    capNhatTamNgam(
        event.clientX - rect.left,
        event.clientY - rect.top
    );
});

root.querySelectorAll("[data-answer]").forEach(btn => {
    btn.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();

        const rect = map.getBoundingClientRect();
        const targetRect = btn.getBoundingClientRect();

        capNhatTamNgam(
            targetRect.left + targetRect.width / 2 - rect.left,
            targetRect.top + targetRect.height / 2 - rect.top
        );

        selectedTarget = btn;
        btn.classList.add("bb11-aimed");
    });
});

fireButton.onclick = function (event) {
    event.preventDefault();
    event.stopPropagation();

    if (fireButton.disabled) return;

    const rifle = root.querySelector(".bb11-rifle");
    const map = root.querySelector(".bb11-map");
    const bullet = root.querySelector("#bb11Bullet");
    const crosshair = root.querySelector("#bb11Crosshair");

    if (!map || !bullet || !crosshair) {
        console.error("BBB11: Thiếu khu vực ngắm hoặc viên đạn.");
        return;
    }

    // Hiệu ứng giật súng
    if (rifle) {
        rifle.classList.remove("bb11-recoil");
        void rifle.offsetWidth;
        rifle.classList.add("bb11-recoil");
    }

    // Lấy vị trí tâm ngắm
    const mapRect = map.getBoundingClientRect();
    const aimRect = crosshair.getBoundingClientRect();

    const startX = map.clientWidth / 2;
    const startY = map.clientHeight - 25;

    const endX =
        aimRect.left + aimRect.width / 2 - mapRect.left;

    const endY =
        aimRect.top + aimRect.height / 2 - mapRect.top;

    // Khởi tạo viên đạn
    bullet.style.transition = "none";
    bullet.style.opacity = "1";
    bullet.style.left = startX + "px";
    bullet.style.top = startY + "px";
    bullet.style.transform = "translate(0, 0)";

    void bullet.offsetWidth;

    // Bắn viên đạn về phía tâm ngắm
    bullet.style.transition =
        "transform 250ms linear, opacity 100ms 200ms";

    bullet.style.transform =
        `translate(${endX - startX}px, ${endY - startY}px)`;

    bullet.style.opacity = "0";

    // Phản hồi khi bắn
    fireButton.disabled = true;

    setTimeout(function () {
        const target = document.elementFromPoint(
            mapRect.left + endX,
            mapRect.top + endY
        );

        const bia = target
            ? target.closest("[data-answer]")
            : null;

        if (bia && map.contains(bia)) {
            bia.click();
        } else {
            const feedback =
                root.querySelector("#bb11Feedback");

            if (feedback) {
                feedback.textContent =
                    "🎯 Chưa trúng bia! Hãy điều chỉnh tâm ngắm.";
            }
        }

        fireButton.disabled = false;
    }, 260);
};


        timer = setInterval(() => {
            giay--;

            const clock = root.querySelector("#bb11Clock");
            if (clock) {
                clock.textContent = giay;
                if (giay <= 10) clock.classList.add("urgent");
            }

            if (giay <= 0) traLoi(-1, null);
        }, 1000);
    }

    function traLoi(chon, btn) {
        if (daChon || daKetThuc) return;

        daChon = true;
        thoatTimer();

        const c = cauHoi[viTri];
        const chinhXac = chon === c.d;
        const feedback = root.querySelector("#bb11Feedback");
        const shot = root.querySelector("#bb11Shot");

        if (btn) {
            btn.classList.add("fired");
            shot.textContent = "💥";
            shot.classList.remove("bb11-boom");
            void shot.offsetWidth;
            shot.classList.add("bb11-boom");
        }

        if (chinhXac) {
            dung++;
            diem += 100 + giay * 2;
            feedback.innerHTML = `
                <strong class="bb11-correct">🎯 BẮN TRÚNG ĐÁP ÁN!</strong>
                <p>${anToan(c.gt)}</p>
            `;
        } else {
            sai++;
            feedback.innerHTML = `
                <strong class="bb11-wrong">
                    ${chon === -1 ? "⏰ HẾT GIỜ!" : "❌ CHƯA CHÍNH XÁC"}
                </strong>
                <p>Đáp án đúng: ${"ABCD"[c.d]} — ${anToan(c.a[c.d])}</p>
                <p>${anToan(c.gt)}</p>
            `;
        }

        root.querySelectorAll("[data-answer]").forEach(b => {
            b.disabled = true;
            const n = Number(b.dataset.answer);

            if (n === c.d) b.classList.add("right-answer");
            else if (n === chon) b.classList.add("wrong-answer");
        });

        const nut = document.createElement("button");
        nut.className = "bb11-next";
        nut.textContent = (viTri % 2 === 1 && viTri < 9)
            ? "🏁 VƯỢT CỘT MỐC TIẾP THEO"
            : viTri === 9 ? "🏆 XEM KẾT QUẢ" : "➡️ CÂU TIẾP THEO";

        nut.onclick = () => {
            viTri++;
            hienThi();
        };

        feedback.appendChild(nut);
        const scoreEl = root.querySelector("#bb11Score");
        if (scoreEl) scoreEl.textContent = diem;
    }

    function ketThuc() {
        daKetThuc = true;
        thoatTimer();

        const ketQua = {
            ten: window.bbb11CurrentUser || "Người chơi",
            diem,
            soCauDung: dung,
            soCauSai: sai,
            cheDo: "ban-bia-5-cot-moc",
            thoiGian: new Date().toLocaleString("vi-VN")
        };

        try {
            const key = "bbb11_quiz_history";
            const history = JSON.parse(localStorage.getItem(key) || "[]");
            history.unshift(ketQua);
            localStorage.setItem(key, JSON.stringify(history.slice(0, 200)));

            const rankKey = "bbb11_quiz_ranking";
            const rank = JSON.parse(localStorage.getItem(rankKey) || "[]");
            rank.push(ketQua);
            rank.sort((a, b) => Number(b.diem) - Number(a.diem));
            localStorage.setItem(rankKey, JSON.stringify(rank.slice(0, 100)));
        } catch (e) {
            console.warn("Không lưu được kết quả trên thiết bị.", e);
        }

        root.innerHTML = `
            <div class="bb11-finish">
                <h1>🏆 HOÀN THÀNH NHIỆM VỤ!</h1>
                <p class="bb11-final-score">${diem} ĐIỂM</p>
                <p>🎯 Trả lời đúng: ${dung}/10 câu</p>
                <p>❌ Trả lời sai hoặc hết giờ: ${sai} câu</p>
                <p>⭐ Đã vượt qua 5 cột mốc!</p>
                <button class="bb11-next" id="bb11Replay">
                    🔄 CHƠI LẠI
                </button>
            </div>
        `;

        root.querySelector("#bb11Replay").onclick = window.bbb11GameBanBia;
    }

    hienThi();
};
/* ==========================================
   ARCADE BBB11 - BỔ SUNG 5 TRÒ CHƠI
   Dán cuối file JavaScript game hiện tại
========================================== */
(function () {
    "use strict";

    if (window.bbb11ArcadeInstalled) return;
    window.bbb11ArcadeInstalled = true;

    var XP_KEY = "bbb11_arcade_xp";
    var currentGame = "";
    var memoryCards = [];
    var memoryOpen = [];
    var memoryMatched = [];
    var journeyIndex = 0;
    var journeyScore = 0;

    function arcadeEscape(value) {
        return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
            return {
                "&": "&amp;", "<": "&lt;", ">": "&gt;",
                '"': "&quot;", "'": "&#39;"
            }[c];
        });
    }

    function getProfile() {
        try {
            var p = JSON.parse(localStorage.getItem(XP_KEY) || "{}");
            p.xp = Number(p.xp) || 0;
            p.played = Number(p.played) || 0;
            p.badges = Array.isArray(p.badges) ? p.badges : [];
            p.name = p.name || "";
            return p;
        } catch (e) {
            return { xp: 0, played: 0, badges: [], name: "" };
        }
    }

    function saveProfile(p) {
        localStorage.setItem(XP_KEY, JSON.stringify(p));
    }

    function getPlayerName() {
        var input = document.getElementById("quizPlayerName");
        var p = getProfile();
        return (input && input.value.trim()) ||
            p.name || "Chiến sĩ BBB11";
    }

    function getRank(xp) {
        if (xp >= 1000) return "👑 HUYỀN THOẠI TRI THỨC";
        if (xp >= 600) return "🛡️ CHIẾN BINH TINH NHUỆ";
        if (xp >= 300) return "🏅 ĐỘI TRƯỞNG THỬ THÁCH";
        if (xp >= 120) return "🚀 CHIẾN SĨ BỨT PHÁ";
        if (xp >= 40) return "⭐ TÂN BINH TRIỂN VỌNG";
        return "🎖️ TÂN BINH";
    }

    function getBank() {
        try {
            if (typeof window.layNganHangQuiz === "function") {
                return window.layNganHangQuiz();
            }
            var data = JSON.parse(localStorage.getItem("bbb11_quiz") || "[]");
            return Array.isArray(data) ? data : [];
        } catch (e) {
            return [];
        }
    }

    function getArena() {
        return document.getElementById("bbb11ExtraArena");
    }

    function renderProfile() {
        var p = getProfile();
        var xp = document.getElementById("bbb11ArcadeXP");
        var rank = document.getElementById("bbb11ArcadeRank");
        var played = document.getElementById("bbb11ArcadePlayed");
        var badges = document.getElementById("bbb11ArcadeBadges");

        if (xp) xp.textContent = p.xp;
        if (rank) rank.textContent = getRank(p.xp);
        if (played) played.textContent = p.played;

        if (badges) {
            badges.innerHTML = p.badges.length
                ? p.badges.map(function (b) {
                    return '<span class="arcade-badge">🏅 ' +
                        arcadeEscape(b) + '</span>';
                }).join("")
                : "Chưa có huy hiệu. Hãy chơi để mở khóa!";
        }
    }

    function finishGame(title, points, badge, detail) {
        var p = getProfile();
        p.name = getPlayerName();
        p.xp += points;
        p.played++;

        if (badge && p.badges.indexOf(badge) === -1) {
            p.badges.push(badge);
        }

        saveProfile(p);

        var arena = getArena();
        if (arena) {
            arena.innerHTML =
                '<div class="arcade-finish">' +
                    '<div class="arcade-trophy">🏆</div>' +
                    '<h3>' + arcadeEscape(title) + '</h3>' +
                    '<p>' + arcadeEscape(detail || "Bạn đã hoàn thành trò chơi!") + '</p>' +
                    '<div class="arcade-earned">+' + points + ' XP</div>' +
                    '<p>Cấp bậc: <strong>' + arcadeEscape(getRank(p.xp)) + '</strong></p>' +
                    '<p>Tổng kinh nghiệm: ' + p.xp + ' XP</p>' +
                    '<button class="game-primary-btn" onclick="bbb11StartExtra(\'' +
                        currentGame + '\')">CHƠI LẠI ↻</button>' +
                '</div>';
        }

        renderProfile();
    }

    var extraMarkup = `
        <section class="game-panel bbb11-arcade-extra">
            <div class="game-section-heading">
                <span class="game-section-icon">🕹️</span>
                <div>
                    <h3>ARCADE BBB11 — TRÒ CHƠI MỞ RỘNG</h3>
                    <p>Thử thách kiến thức, tích lũy kinh nghiệm và nhận huy hiệu.</p>
                </div>
            </div>

            <div class="arcade-game-grid">
                <button class="arcade-game-card" onclick="bbb11StartExtra('memory')">
                    <span>🃏</span><strong>LẬT THẺ GHI NHỚ</strong>
                    <small>Ghép câu hỏi với đáp án đúng.</small>
                    <em>CHƠI NGAY →</em>
                </button>

                <button class="arcade-game-card" onclick="bbb11StartExtra('crossword')">
                    <span>🔐</span><strong>GIẢI MÃ Ô CHỮ</strong>
                    <small>Giải đáp án từ ngân hàng câu hỏi.</small>
                    <em>GIẢI MÃ →</em>
                </button>

                <button class="arcade-game-card" onclick="bbb11StartExtra('timeline')">
                    <span>⏳</span><strong>DÒNG THỜI GIAN</strong>
                    <small>Xác định năm của các mốc lịch sử.</small>
                    <em>THỬ THÁCH →</em>
                </button>

                <button class="arcade-game-card" onclick="bbb11StartExtra('situation')">
                    <span>🎯</span><strong>TÌNH HUỐNG CHIẾN SĨ</strong>
                    <small>Lựa chọn cách xử lý phù hợp.</small>
                    <em>VÀO TRẬN →</em>
                </button>

                <button class="arcade-game-card" onclick="bbb11StartExtra('journey')">
                    <span>🗺️</span><strong>HÀNH TRÌNH LỊCH SỬ</strong>
                    <small>Vượt qua các chặng kiến thức.</small>
                    <em>BẮT ĐẦU →</em>
                </button>
            </div>

            <div id="bbb11ExtraArena" class="arcade-extra-arena">
                <h3>🎮 SẴN SÀNG CHƯA?</h3>
                <p>Chọn một trò chơi ở phía trên để bắt đầu.</p>
            </div>
        </section>

        <section class="game-panel bbb11-arcade-profile">
            <div class="game-section-heading">
                <span class="game-section-icon">🏆</span>
                <div>
                    <h3>HỒ SƠ THÀNH TÍCH</h3>
                    <p>Điểm kinh nghiệm, cấp bậc và huy hiệu trên thiết bị này.</p>
                </div>
            </div>
            <div class="arcade-profile-grid">
                <div><small>KINH NGHIỆM</small><strong id="bbb11ArcadeXP">0</strong><span>XP</span></div>
                <div><small>CẤP BẬC</small><strong id="bbb11ArcadeRank">🎖️ TÂN BINH</strong></div>
                <div><small>LƯỢT CHƠI</small><strong id="bbb11ArcadePlayed">0</strong></div>
            </div>
            <h4>Huy hiệu đã đạt</h4>
            <div id="bbb11ArcadeBadges" class="arcade-badges"></div>
            <button class="game-primary-btn" onclick="bbb11PrintCertificate()">
                📜 TẠO BẰNG KHEN
            </button>
        </section>
    `;

/* 4. TÌNH HUỐNG CHIẾN SĨ BBB11 */
var situations = [
    {
        q: "Khi đồng đội có ý kiến khác với mình, bạn nên làm gì?",
        a: ["Lắng nghe và trao đổi bình tĩnh", "Ngắt lời đồng đội", "Bỏ sinh hoạt", "Tranh cãi gay gắt"],
        correct: 0,
        explain: "Lắng nghe và tôn trọng ý kiến giúp giữ đoàn kết tập thể."
    },
    {
        q: "Khi chưa hiểu rõ nhiệm vụ được giao, bạn nên làm gì?",
        a: ["Tự đoán rồi làm", "Hỏi lại người giao nhiệm vụ", "Trì hoãn", "Nhờ người khác làm thay"],
        correct: 1,
        explain: "Cần xác nhận yêu cầu để thực hiện nhiệm vụ chính xác."
    },
    {
        q: "Khi phát hiện tài liệu công việc bị để quên, bạn nên làm gì?",
        a: ["Chụp và chia sẻ", "Bỏ qua", "Bảo quản và báo người phụ trách", "Đưa cho người không liên quan"],
        correct: 2,
        explain: "Bảo quản tài liệu và báo người có trách nhiệm là cách xử lý phù hợp."
    },
    {
        q: "Khi đồng đội gặp khó khăn trong công việc, bạn nên làm gì?",
        a: ["Chê trách", "Thờ ơ", "Giúp đỡ trong khả năng và đúng quy định", "Tránh tiếp xúc"],
        correct: 2,
        explain: "Tinh thần tương trợ giúp tập thể hoàn thành nhiệm vụ."
    },
    {
        q: "Khi mắc khuyết điểm, thái độ đúng đắn là gì?",
        a: ["Đổ lỗi cho người khác", "Thành thật nhận lỗi và sửa chữa", "Che giấu sự việc", "Tranh cãi"],
        correct: 1,
        explain: "Trung thực, tự giác sửa chữa thể hiện tinh thần trách nhiệm."
    },
    {
        q: "Khi được giao nhiệm vụ đột xuất, bạn nên làm gì?",
        a: ["Từ chối ngay", "Bỏ mặc nhiệm vụ cũ", "Bình tĩnh xác nhận yêu cầu và thực hiện theo chỉ đạo", "Tự ý thay đổi nhiệm vụ"],
        correct: 2,
        explain: "Cần nắm chắc yêu cầu, thứ tự ưu tiên và chấp hành chỉ đạo."
    },
    {
        q: "Khi thấy đồng đội có biểu hiện mệt mỏi bất thường, bạn nên làm gì?",
        a: ["Mặc kệ", "Động viên và báo người có trách nhiệm khi cần", "Chế giễu", "Ép tiếp tục bất kể tình trạng"],
        correct: 1,
        explain: "Quan tâm sức khỏe đồng đội góp phần bảo đảm an toàn."
    },
    {
        q: "Khi có mâu thuẫn với đồng đội, cách giải quyết tốt nhất là gì?",
        a: ["Đánh nhau", "Nói xấu", "Bình tĩnh trao đổi và nhờ người có trách nhiệm hỗ trợ nếu cần", "Kêu gọi mọi người đứng về phía mình"],
        correct: 2,
        explain: "Giải quyết mâu thuẫn đúng mực giúp duy trì đoàn kết."
    },
    {
        q: "Khi phát hiện đồng đội vi phạm quy định, bạn nên làm gì?",
        a: ["Bao che mọi trường hợp", "Quay video đăng mạng", "Nhắc nhở phù hợp và báo cáo theo quy định", "Làm theo đồng đội"],
        correct: 2,
        explain: "Cần xử lý có trách nhiệm, đúng quy định và đúng thẩm quyền."
    },
    {
        q: "Khi nhận được thông tin chưa được xác minh, bạn nên làm gì?",
        a: ["Chia sẻ ngay", "Kiểm tra nguồn và xác minh trước khi tin hoặc chia sẻ", "Thêm nội dung cho hấp dẫn", "Gửi cho tất cả mọi người"],
        correct: 1,
        explain: "Kiểm chứng thông tin giúp hạn chế tin sai lệch."
    },
    {
        q: "Khi sử dụng mạng xã hội, bạn cần chú ý điều gì?",
        a: ["Đăng mọi thông tin", "Công khai lịch trình đơn vị", "Tuân thủ quy định và bảo vệ thông tin nội bộ", "Chia sẻ tài liệu công việc tùy ý"],
        correct: 2,
        explain: "Sử dụng mạng xã hội có trách nhiệm giúp bảo vệ thông tin."
    },
    {
        q: "Khi phát hiện nguy cơ mất an toàn trong sinh hoạt, bạn nên làm gì?",
        a: ["Bỏ qua", "Cảnh báo và báo người phụ trách", "Đợi người khác xử lý", "Che giấu để tránh phiền phức"],
        correct: 1,
        explain: "Phát hiện và báo nguy cơ sớm giúp phòng ngừa sự cố."
    },
    {
        q: "Khi được phân công trực, bạn cần làm gì?",
        a: ["Tự ý bỏ vị trí", "Nhờ người không có trách nhiệm thay", "Thực hiện đúng nhiệm vụ và quy định bàn giao", "Làm việc riêng"],
        correct: 2,
        explain: "Thực hiện đúng nhiệm vụ trực góp phần bảo đảm kỷ luật và an toàn."
    },
    {
        q: "Khi đến giờ tập trung, bạn nên làm gì?",
        a: ["Đến muộn nếu không ai nhắc", "Có mặt đúng giờ, chuẩn bị đầy đủ", "Chờ đồng đội gọi", "Tự ý đổi thời gian"],
        correct: 1,
        explain: "Đúng giờ thể hiện tính tổ chức và ý thức kỷ luật."
    },
    {
        q: "Khi được góp ý về tác phong, bạn nên làm gì?",
        a: ["Tức giận", "Bỏ ngoài tai", "Lắng nghe, tiếp thu điều hợp lý và sửa chữa", "Đổ lỗi"],
        correct: 2,
        explain: "Tiếp thu góp ý giúp hoàn thiện bản thân."
    },
    {
        q: "Khi thực hiện nhiệm vụ tập thể, điều gì quan trọng nhất?",
        a: ["Chỉ làm phần mình thích", "Phối hợp, đúng trách nhiệm và đúng kế hoạch", "Chờ người khác làm", "Cạnh tranh bằng mọi giá"],
        correct: 1,
        explain: "Phối hợp hiệu quả giúp tập thể hoàn thành nhiệm vụ chung."
    },
    {
        q: "Khi thấy đồng đội bị cô lập trong tập thể, bạn nên làm gì?",
        a: ["Hùa theo mọi người", "Chủ động trò chuyện, hỗ trợ hòa nhập", "Tránh xa", "Đem chuyện ra chế giễu"],
        correct: 1,
        explain: "Sự quan tâm giúp xây dựng môi trường đoàn kết, tôn trọng."
    },
    {
        q: "Khi xảy ra hiểu lầm do giao tiếp, bạn nên làm gì?",
        a: ["Khẳng định mình luôn đúng", "Ngừng nói chuyện mãi mãi", "Trao đổi rõ ràng và kiểm tra lại thông tin", "Kể với nhiều người"],
        correct: 2,
        explain: "Giao tiếp rõ ràng giúp tháo gỡ hiểu lầm."
    },
    {
        q: "Khi thấy tài sản chung bị sử dụng sai mục đích, bạn nên làm gì?",
        a: ["Làm theo", "Nhắc nhở phù hợp và báo người phụ trách", "Mặc kệ", "Tự ý mang đi"],
        correct: 1,
        explain: "Bảo vệ tài sản chung là trách nhiệm của mỗi thành viên."
    },
    {
        q: "Khi được giao quản lý dụng cụ chung, bạn cần làm gì?",
        a: ["Sử dụng tùy ý", "Cho mượn không cần biết", "Bảo quản, kiểm kê và bàn giao theo quy định", "Để thất lạc cũng không báo"],
        correct: 2,
        explain: "Quản lý chặt chẽ giúp tránh thất thoát và hư hỏng."
    },
    {
        q: "Khi có người đề nghị bạn làm việc trái quy định, bạn nên làm gì?",
        a: ["Đồng ý để giữ quan hệ", "Từ chối phù hợp và báo cáo khi cần", "Làm nhưng giữ bí mật", "Rủ thêm người cùng làm"],
        correct: 1,
        explain: "Cần giữ nguyên tắc và chấp hành quy định."
    },
    {
        q: "Khi không đồng tình với một quyết định, bạn nên làm gì?",
        a: ["Tự ý không thực hiện", "Kích động người khác", "Bày tỏ ý kiến qua kênh phù hợp, đồng thời chấp hành quy định", "Đăng bài công kích"],
        correct: 2,
        explain: "Góp ý đúng kênh giúp giải quyết vấn đề có tổ chức."
    },
    {
        q: "Khi hoàn thành nhiệm vụ, bạn nên làm gì?",
        a: ["Tự ý rời đi", "Báo cáo kết quả và bàn giao nếu được yêu cầu", "Che giấu sai sót", "Không quan tâm kết quả"],
        correct: 1,
        explain: "Báo cáo và bàn giao đầy đủ giúp công việc liên tục, rõ trách nhiệm."
    },
    {
        q: "Khi phát hiện mình làm sai một bước trong công việc, bạn nên làm gì?",
        a: ["Giấu đi", "Sửa tùy ý mà không báo", "Báo người phụ trách và khắc phục theo hướng dẫn", "Đổ lỗi cho hoàn cảnh"],
        correct: 2,
        explain: "Báo sớm giúp hạn chế hậu quả và khắc phục đúng cách."
    },
    {
        q: "Khi đồng đội có thành tích tốt, bạn nên làm gì?",
        a: ["Ghen ghét", "Phủ nhận công sức", "Chúc mừng và học hỏi kinh nghiệm", "Tìm cách hạ thấp"],
        correct: 2,
        explain: "Ghi nhận thành tích giúp xây dựng tinh thần tích cực."
    },
    {
        q: "Khi tham gia buổi học chính trị, bạn nên làm gì?",
        a: ["Nói chuyện riêng", "Tập trung nghe, ghi chép và trao đổi đúng lúc", "Sử dụng điện thoại liên tục", "Rời khỏi buổi học tùy ý"],
        correct: 1,
        explain: "Thái độ nghiêm túc giúp nâng cao nhận thức và hiệu quả học tập."
    },
    {
        q: "Khi chưa nắm vững nội dung học tập, bạn nên làm gì?",
        a: ["Bỏ qua", "Chép bài của người khác", "Ôn tập và chủ động hỏi để hiểu rõ", "Đoán nội dung"],
        correct: 2,
        explain: "Chủ động học tập giúp củng cố kiến thức thực chất."
    },
    {
        q: "Khi tham gia thảo luận nhóm, bạn nên làm gì?",
        a: ["Chiếm hết thời gian nói", "Lắng nghe và trình bày ý kiến có căn cứ", "Bác bỏ mọi ý kiến khác", "Không tham gia"],
        correct: 1,
        explain: "Thảo luận hiệu quả cần tôn trọng và hợp tác."
    },
    {
        q: "Khi thấy đồng đội có tiến bộ sau khi được góp ý, bạn nên làm gì?",
        a: ["Tiếp tục chê bai", "Không quan tâm", "Động viên và ghi nhận nỗ lực", "Nhắc lại lỗi cũ để chế giễu"],
        correct: 2,
        explain: "Động viên đúng lúc giúp duy trì sự tiến bộ."
    },
    {
        q: "Khi có nhiệm vụ cần phối hợp nhiều người, bạn nên làm gì?",
        a: ["Tự làm tất cả", "Phân công tùy tiện", "Thống nhất trách nhiệm, thời gian và cách phối hợp", "Không trao đổi"],
        correct: 2,
        explain: "Phân công rõ ràng giúp tránh chồng chéo và bỏ sót việc."
    },
    {
        q: "Khi thấy khu vực sinh hoạt mất vệ sinh, bạn nên làm gì?",
        a: ["Đợi người khác dọn", "Chủ động vệ sinh hoặc báo người phụ trách", "Đổ thêm rác", "Phàn nàn nhưng không hành động"],
        correct: 1,
        explain: "Giữ vệ sinh chung là trách nhiệm của mọi người."
    },
    {
        q: "Khi sử dụng điện và nước ở nơi sinh hoạt chung, bạn nên làm gì?",
        a: ["Để thiết bị hoạt động không cần thiết", "Sử dụng tiết kiệm và tắt khi không dùng", "Để nước chảy liên tục", "Không quan tâm lãng phí"],
        correct: 1,
        explain: "Tiết kiệm tài nguyên thể hiện ý thức trách nhiệm."
    },
    {
        q: "Khi phát hiện một thiết bị có dấu hiệu hư hỏng, bạn nên làm gì?",
        a: ["Tiếp tục sử dụng bất kể nguy hiểm", "Tự tháo sửa dù không có chuyên môn", "Ngừng sử dụng nếu có nguy cơ và báo người phụ trách", "Giấu thiết bị đi"],
        correct: 2,
        explain: "Báo hỏng đúng lúc giúp phòng ngừa tai nạn."
    },
    {
        q: "Khi xảy ra sự cố khẩn cấp, bạn nên làm gì?",
        a: ["Hoảng loạn", "Tự ý xử lý vượt khả năng", "Giữ bình tĩnh, báo động và làm theo hướng dẫn an toàn", "Đứng quay phim"],
        correct: 2,
        explain: "Bình tĩnh và tuân thủ quy trình giúp hạn chế rủi ro."
    },
    {
        q: "Khi gặp người bị thương, bạn nên làm gì?",
        a: ["Tự ý di chuyển họ trong mọi trường hợp", "Bỏ đi", "Báo người có chuyên môn và hỗ trợ sơ cứu trong khả năng", "Cho dùng thuốc tùy ý"],
        correct: 2,
        explain: "Hỗ trợ đúng khả năng và gọi người có chuyên môn giúp bảo đảm an toàn."
    },
    {
        q: "Khi cảm thấy sức khỏe không bảo đảm để thực hiện công việc, bạn nên làm gì?",
        a: ["Giấu tình trạng", "Báo người phụ trách và xin hướng dẫn phù hợp", "Tự ý bỏ nhiệm vụ không thông báo", "Cố làm bằng mọi giá"],
        correct: 1,
        explain: "Thông báo kịp thời giúp điều chỉnh công việc và bảo đảm sức khỏe."
    },
    {
        q: "Khi thấy bạn bè rủ rê vi phạm kỷ luật, bạn nên làm gì?",
        a: ["Làm theo cho vui", "Từ chối và lựa chọn hành động đúng quy định", "Rủ thêm người", "Che giấu hành vi"],
        correct: 1,
        explain: "Bản lĩnh thể hiện ở việc biết từ chối hành vi sai."
    },
    {
        q: "Khi được giao việc mình chưa từng làm, bạn nên làm gì?",
        a: ["Tự làm liều", "Từ chối ngay", "Xin hướng dẫn, học cách làm và thực hiện đúng quy trình", "Nhờ người khác làm toàn bộ"],
        correct: 2,
        explain: "Học hỏi trước khi thực hiện giúp nâng cao chất lượng công việc."
    },
    {
        q: "Khi phát hiện thông tin cá nhân của đồng đội bị chia sẻ trái phép, bạn nên làm gì?",
        a: ["Chia sẻ tiếp", "Lưu lại để trêu chọc", "Không phát tán thêm và báo người có trách nhiệm", "Đăng công khai để cảnh báo"],
        correct: 2,
        explain: "Tôn trọng quyền riêng tư và báo cáo đúng cách giúp hạn chế thiệt hại."
    },
    {
        q: "Khi bị khiêu khích bằng lời nói, bạn nên làm gì?",
        a: ["Đáp trả bằng bạo lực", "Giữ bình tĩnh, tránh leo thang và tìm hỗ trợ nếu cần", "Kêu gọi đánh nhau", "Đăng thông tin cá nhân của đối phương"],
        correct: 1,
        explain: "Kiềm chế cảm xúc giúp tránh xung đột và hậu quả đáng tiếc."
    },
    {
        q: "Khi có ý kiến đóng góp trong cuộc họp, bạn nên làm gì?",
        a: ["Nói chen liên tục", "Công kích cá nhân", "Trình bày ngắn gọn, đúng trọng tâm và tôn trọng người nghe", "Không cho người khác phản hồi"],
        correct: 2,
        explain: "Góp ý mang tính xây dựng cần rõ ràng và tôn trọng."
    },
    {
        q: "Khi được giao thời hạn hoàn thành công việc, bạn nên làm gì?",
        a: ["Đợi gần hết hạn mới làm", "Lập kế hoạch và theo dõi tiến độ", "Bỏ qua thời hạn", "Làm qua loa cho xong"],
        correct: 1,
        explain: "Quản lý thời gian tốt giúp bảo đảm chất lượng và tiến độ."
    },
    {
        q: "Khi phát hiện số liệu báo cáo có điểm chưa chính xác, bạn nên làm gì?",
        a: ["Giữ nguyên cho nhanh", "Tự sửa để che giấu", "Kiểm tra lại nguồn và báo để điều chỉnh chính xác", "Đổ lỗi cho người nhập"],
        correct: 2,
        explain: "Số liệu trung thực là cơ sở cho việc đánh giá và quyết định."
    },
    {
        q: "Khi có nhiều nhiệm vụ cùng lúc, bạn nên làm gì?",
        a: ["Làm việc dễ trước bất kể yêu cầu", "Bỏ bớt nhiệm vụ", "Xác định mức độ ưu tiên và trao đổi khi cần", "Làm tất cả cùng lúc không kế hoạch"],
        correct: 2,
        explain: "Sắp xếp ưu tiên giúp sử dụng thời gian và nguồn lực hiệu quả."
    },
    {
        q: "Khi đồng đội nhờ hỗ trợ nhưng bạn đang thực hiện nhiệm vụ quan trọng, bạn nên làm gì?",
        a: ["Bỏ ngay nhiệm vụ của mình", "Từ chối thiếu tôn trọng", "Giải thích tình hình và phối hợp hoặc báo người phụ trách", "Giả vờ không nghe"],
        correct: 2,
        explain: "Cần cân đối trách nhiệm và phối hợp đúng thẩm quyền."
    },
    {
        q: "Khi tham gia hoạt động tập thể, bạn nên thể hiện tinh thần gì?",
        a: ["Chỉ quan tâm thành tích cá nhân", "Chủ động, đoàn kết và có trách nhiệm", "Đùn đẩy công việc", "Chỉ làm khi được nhắc"],
        correct: 1,
        explain: "Tinh thần tập thể tạo sức mạnh để hoàn thành nhiệm vụ chung."
    },
    {
        q: "Khi nhận thấy bản thân thiếu kiến thức ở một lĩnh vực, bạn nên làm gì?",
        a: ["Che giấu và không học", "Đổ lỗi cho người dạy", "Xây dựng kế hoạch học tập và chủ động hỏi người có kinh nghiệm", "Bỏ qua vì không quan trọng"],
        correct: 2,
        explain: "Tự học thường xuyên giúp nâng cao năng lực."
    },
    {
        q: "Khi nghe tin đồn gây chia rẽ trong tập thể, bạn nên làm gì?",
        a: ["Lan truyền để mọi người biết", "Thêm thắt chi tiết", "Không phát tán tin chưa kiểm chứng và báo người có trách nhiệm nếu cần", "Chọn phe ngay"],
        correct: 2,
        explain: "Không lan truyền tin đồn giúp bảo vệ đoàn kết và sự thật."
    },
    {
        q: "Khi được giao bảo quản tài liệu nội bộ, bạn cần làm gì?",
        a: ["Gửi cho bạn bè xem", "Chụp ảnh đăng mạng", "Tuân thủ quy định bảo quản và chỉ chia sẻ đúng thẩm quyền", "Mang về tùy ý"],
        correct: 2,
        explain: "Tài liệu cần được quản lý và sử dụng đúng quy định."
    },
    {
        q: "Khi làm việc nhóm mà có thành viên chưa hoàn thành phần việc, bạn nên làm gì?",
        a: ["Công khai bêu xấu", "Bỏ luôn nhiệm vụ chung", "Trao đổi nguyên nhân, hỗ trợ phù hợp và báo người phụ trách nếu cần", "Làm giả kết quả"],
        correct: 2,
        explain: "Giải quyết vấn đề trên tinh thần hợp tác giúp nhóm đạt mục tiêu."
    },
    {
        q: "Khi thấy một hành động có thể gây mất đoàn kết, bạn nên làm gì?",
        a: ["Cổ vũ", "Bình tĩnh ngăn ngừa trong khả năng và báo người có trách nhiệm", "Quay phim phát tán", "Tham gia cho vui"],
        correct: 1,
        explain: "Chủ động ngăn ngừa xung đột giúp duy trì môi trường tập thể lành mạnh."
    },
    {
        q: "Khi được biểu dương trước tập thể, bạn nên có thái độ thế nào?",
        a: ["Tự cao và coi thường người khác", "Phủ nhận mọi đóng góp của đồng đội", "Khiêm tốn, tiếp tục rèn luyện và chia sẻ kinh nghiệm", "Cho rằng mình không cần cố gắng nữa"],
        correct: 2,
        explain: "Khiêm tốn và cầu tiến giúp duy trì thành tích lâu dài."
    },
    {
        q: "Khi kết thúc một ngày công tác, việc nào nên làm?",
        a: ["Bỏ qua các công việc còn tồn đọng", "Tự ý rời đi khi chưa bàn giao", "Kiểm tra kết quả, sắp xếp công việc và bàn giao theo yêu cầu", "Không cần chuẩn bị cho ngày sau"],
        correct: 2,
        explain: "Tổng kết và bàn giao giúp duy trì tính liên tục của công việc."
    }
];

    function installArcade() {
        if (typeof window.quizPage !== "function" ||
            window.quizPage.__bbb11ArcadeWrapped) return;

        var oldQuizPage = window.quizPage;

        var newQuizPage = function () {
            var html = oldQuizPage.apply(this, arguments);

            if (typeof html !== "string" ||
                html.indexOf("bbb11ExtraArena") !== -1) {
                return html;
            }

            var marker = '<details class="game-panel game-management">';
            var position = html.indexOf(marker);

            if (position !== -1) {
                return html.slice(0, position) +
                    extraMarkup + html.slice(position);
            }

            var end = html.lastIndexOf("</div>");
            if (end !== -1) {
                return html.slice(0, end) + extraMarkup + html.slice(end);
            }

            return html;
        };

        newQuizPage.__bbb11ArcadeWrapped = true;
        window.quizPage = newQuizPage;
    }

    window.bbb11StartExtra = function (type) {
        currentGame = type;
        var arena = getArena();
        if (!arena) {
            alert("Không tìm thấy khu vực game. Hãy mở lại Đấu trường tri thức.");
            return;
        }

        if (type === "memory") startMemory();
        else if (type === "crossword") startCrossword();
        else if (type === "timeline") startTimeline();
        else if (type === "situation") startSituation();
        else if (type === "journey") startJourney();
    };

    /* 1. LẬT THẺ GHI NHỚ */
    function startMemory() {
        var bank = getBank().filter(function (q) {
            return q && q.question && q.answers && q.answers[q.correct];
        });

        if (bank.length < 2) {
            getArena().innerHTML =
                "<h3>Chưa đủ câu hỏi!</h3><p>Hãy thêm ít nhất 2 câu trong Ngân hàng câu hỏi.</p>";
            return;
        }

        var chosen = bank.slice().sort(function () {
            return Math.random() - 0.5;
        }).slice(0, Math.min(4, bank.length));

        memoryCards = [];
        chosen.forEach(function (q, i) {
            memoryCards.push({ pair: i, kind: "CÂU HỎI", text: q.question });
            memoryCards.push({ pair: i, kind: "ĐÁP ÁN", text: q.answers[q.correct] });
        });

        memoryCards.sort(function () { return Math.random() - 0.5; });
        memoryOpen = [];
        memoryMatched = [];

        getArena().innerHTML =
            '<h3>🃏 LẬT THẺ GHI NHỚ</h3>' +
            '<p>Lật hai thẻ để ghép câu hỏi với đáp án đúng.</p>' +
            '<div class="arcade-memory-grid">' +
            memoryCards.map(function (c, i) {
                return '<button class="arcade-memory-card" id="bbbMem' + i +
                    '" onclick="bbb11FlipMemory(' + i + ')">' +
                    '<span class="mem-back">?</span><span class="mem-face">' +
                    '<small>' + c.kind + '</small>' + arcadeEscape(c.text) +
                    '</span></button>';
            }).join("") + '</div>' +
            '<p id="bbbMemoryStatus">Đã ghép 0/' + chosen.length + ' cặp</p>';
    }

    window.bbb11FlipMemory = function (i) {
        if (memoryOpen.length >= 2 || memoryMatched.indexOf(i) !== -1) return;

        var el = document.getElementById("bbbMem" + i);
        if (!el) return;

        el.classList.add("is-flipped");
        memoryOpen.push(i);

        if (memoryOpen.length === 2) {
            var a = memoryOpen[0];
            var b = memoryOpen[1];

            if (memoryCards[a].pair === memoryCards[b].pair &&
                memoryCards[a].kind !== memoryCards[b].kind) {
                memoryMatched.push(a, b);
                memoryOpen = [];

                var status = document.getElementById("bbbMemoryStatus");
                if (status) status.textContent =
                    "Đã ghép " + (memoryMatched.length / 2) +
                    "/" + (memoryCards.length / 2) + " cặp";

                if (memoryMatched.length === memoryCards.length) {
                    finishGame("Bậc thầy ghi nhớ!", 80, "Bậc thầy ghi nhớ",
                        "Bạn đã ghép chính xác tất cả các cặp thẻ.");
                }
            } else {
                var first = a, second = b;
                setTimeout(function () {
                    [first, second].forEach(function (index) {
                        var card = document.getElementById("bbbMem" + index);
                        if (card && memoryMatched.indexOf(index) === -1) {
                            card.classList.remove("is-flipped");
                        }
                    });
                    memoryOpen = [];
                }, 800);
            }
        }
    };

    /* 2. GIẢI MÃ Ô CHỮ */
    function normalizeAnswer(s) {
        return String(s || "").normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/gi, "d")
            .toUpperCase().replace(/[^A-Z0-9]/g, "");
    }

    function startCrossword() {
        var bank = getBank().filter(function (q) {
            return q && q.question && q.answers && q.answers[q.correct];
        }).sort(function () {
            return Math.random() - 0.5;
        }).slice(0, 5);

        if (!bank.length) {
            getArena().innerHTML =
                "<h3>Ngân hàng câu hỏi đang trống</h3><p>Thêm câu hỏi rồi chơi lại nhé.</p>";
            return;
        }

        getArena().innerHTML =
            '<h3>🔐 GIẢI MÃ Ô CHỮ</h3>' +
            '<p>Nhập đáp án đúng cho từng gợi ý. Có thể nhập không dấu.</p>' +
            '<form id="bbbCrossForm" onsubmit="event.preventDefault();bbb11CheckCrossword()">' +
            bank.map(function (q, i) {
                return '<label class="arcade-clue"><strong>GỢI Ý ' +
                    (i + 1) + '</strong><span>' + arcadeEscape(q.question) +
                    '</span><input class="game-input" id="bbbCross' + i +
                    '" data-answer="' + arcadeEscape(q.answers[q.correct]) +
                    '" placeholder="Nhập đáp án..."></label>';
            }).join("") +
            '<button class="game-primary-btn" type="submit">KIỂM TRA ĐÁP ÁN</button>' +
            '</form><div id="bbbCrossResult"></div>';
    }

    window.bbb11CheckCrossword = function () {
        var inputs = document.querySelectorAll("#bbbCrossForm input[data-answer]");
        var correct = 0;

        inputs.forEach(function (input) {
            var ok = normalizeAnswer(input.value) ===
                normalizeAnswer(input.getAttribute("data-answer"));
            input.classList.toggle("arcade-input-correct", ok);
            input.classList.toggle("arcade-input-wrong", !ok);
            if (ok) correct++;
        });

        var result = document.getElementById("bbbCrossResult");
        if (correct === inputs.length && inputs.length > 0) {
            result.innerHTML = "<p class='arcade-success'>🎉 Giải mã thành công!</p>";
            finishGame("Chuyên gia giải mã!", 70, "Chuyên gia giải mã",
                "Bạn đã giải đúng tất cả gợi ý.");
        } else {
            result.innerHTML = "<p class='arcade-warning'>Bạn đúng " +
                correct + "/" + inputs.length +
                ". Hãy sửa đáp án chưa đúng rồi kiểm tra lại.</p>";
        }
    };

    /* 3. DÒNG THỜI GIAN */
    var events = [
        {year:"1930", text:"Thành lập Đảng Cộng sản Việt Nam"},
        {year:"1945", text:"Cách mạng Tháng Tám thành công"},
        {year:"1954", text:"Chiến thắng Điện Biên Phủ"},
        {year:"1975", text:"Giải phóng miền Nam, thống nhất đất nước"}
    ];

    function startTimeline() {
        var shuffled = events.slice().sort(function () {
            return Math.random() - 0.5;
        });

        getArena().innerHTML =
            '<h3>⏳ SẮP XẾP DÒNG THỜI GIAN</h3>' +
            '<p>Chọn năm đúng cho từng sự kiện.</p>' +
            '<div id="bbbTimelineList">' +
            shuffled.map(function (e, i) {
                return '<div class="arcade-timeline-row"><span>' +
                    (i + 1) + '</span><p>' + arcadeEscape(e.text) +
                    '</p><select class="game-input" data-year="' + e.year +
                    '"><option value="">Chọn năm...</option>' +
                    events.map(function (y) {
                        return '<option value="' + y.year + '">' + y.year + '</option>';
                    }).join("") + '</select></div>';
            }).join("") +
            '</div><button class="game-primary-btn" onclick="bbb11CheckTimeline()">' +
            'XÁC NHẬN</button><div id="bbbTimelineResult"></div>';
    }

    window.bbb11CheckTimeline = function () {
        var selects = document.querySelectorAll("#bbbTimelineList select");
        var ok = selects.length > 0;

        selects.forEach(function (s) {
            if (s.value !== s.getAttribute("data-year")) ok = false;
        });

        var result = document.getElementById("bbbTimelineResult");
        if (ok) {
            result.innerHTML = "<p class='arcade-success'>Chính xác tất cả các mốc!</p>";
            finishGame("Nhà du hành thời gian!", 80, "Nhà du hành thời gian",
                "Bạn đã xác định đúng các mốc lịch sử.");
        } else {
            result.innerHTML = "<p class='arcade-warning'>Chưa chính xác. Hãy kiểm tra lại các năm.</p>";
        }
    };


/* ===== BBB11: BỔ SUNG CÂU HỎI CHO CÁC TRÒ CHƠI ===== */
(function () {


    var questions = [
        ["Ngày thành lập Đảng Cộng sản Việt Nam?", ["3/2/1930", "2/9/1945", "22/12/1944", "30/4/1975"], 0],
        ["Quốc khánh Việt Nam là ngày nào?", ["30/4", "2/9", "22/12", "27/7"], 1],
        ["Ngày thành lập Quân đội nhân dân Việt Nam?", ["3/2/1930", "19/8/1945", "22/12/1944", "2/9/1945"], 2],
        ["Chiến thắng Điện Biên Phủ diễn ra năm nào?", ["1945", "1950", "1954", "1975"], 2],
        ["Ngày giải phóng miền Nam, thống nhất đất nước?", ["19/8", "2/9", "27/7", "30/4"], 3],
        ["Ngày Thương binh - Liệt sĩ là ngày nào?", ["22/12", "27/7", "20/11", "1/5"], 1],
        ["Cách mạng Tháng Tám thành công năm nào?", ["1930", "1941", "1945", "1954"], 2],
        ["Ai đọc Tuyên ngôn Độc lập ngày 2/9/1945?", ["Hồ Chí Minh", "Võ Nguyên Giáp", "Phạm Văn Đồng", "Trường Chinh"], 0],
        ["Đội Việt Nam Tuyên truyền Giải phóng quân thành lập năm nào?", ["1930", "1941", "1944", "1945"], 2],
        ["Đại hội VI của Đảng diễn ra năm nào?", ["1975", "1980", "1986", "1991"], 2],

        ["Khi nhận nhiệm vụ chưa rõ yêu cầu, nên làm gì?", ["Tự đoán", "Hỏi lại để xác nhận", "Trì hoãn", "Nhờ người khác làm thay"], 1],
        ["Khi mắc lỗi trong công việc, nên làm gì?", ["Che giấu", "Đổ lỗi", "Nhận trách nhiệm và khắc phục", "Bỏ qua"], 2],
        ["Khi đồng đội có ý kiến khác, nên làm gì?", ["Ngắt lời", "Lắng nghe và trao đổi bình tĩnh", "Tranh cãi", "Bỏ đi"], 1],
        ["Khi phát hiện nguy cơ mất an toàn, nên làm gì?", ["Bỏ qua", "Quay video đăng mạng", "Cảnh báo và báo người phụ trách", "Chờ người khác"], 2],
        ["Khi nhận tin chưa kiểm chứng, nên làm gì?", ["Chia sẻ ngay", "Thêm thắt", "Xác minh trước khi chia sẻ", "Gửi cho mọi người"], 2],
        ["Khi sử dụng tài sản chung, cần làm gì?", ["Dùng tùy ý", "Bảo quản đúng mục đích", "Cho mượn tùy ý", "Không cần bàn giao"], 1],
        ["Tinh thần đồng đội thể hiện qua việc nào?", ["Đùn đẩy trách nhiệm", "Hỗ trợ nhau hoàn thành nhiệm vụ", "Chỉ làm việc cá nhân", "Che giấu sai sót"], 1],
        ["Khi được góp ý, thái độ phù hợp là gì?", ["Tức giận", "Không nghe", "Lắng nghe và sửa điều hợp lý", "Đổ lỗi"], 2],
        ["Khi tham gia học tập chính trị, nên làm gì?", ["Tập trung nghe và ghi chép", "Nói chuyện riêng", "Dùng điện thoại liên tục", "Tự ý rời đi"], 0],
        ["Khi thấy đồng đội bị thương, nên làm gì?", ["Bỏ đi", "Báo người có chuyên môn", "Tự ý cho thuốc", "Quay phim"], 1],

        ["Để hoàn thành nhiệm vụ đúng hạn, nên làm gì?", ["Đợi sát hạn", "Lập kế hoạch", "Làm tùy hứng", "Bỏ phần khó"], 1],
        ["Khi báo cáo số liệu, yêu cầu quan trọng là gì?", ["Ước lượng tùy ý", "Trung thực và chính xác", "Sửa cho đẹp", "Bỏ qua sai lệch"], 1],
        ["Khi xảy ra mâu thuẫn, nên làm gì?", ["Bạo lực", "Nói xấu", "Bình tĩnh trao đổi", "Chia phe"], 2],
        ["Khi phát hiện thiết bị hư hỏng, nên làm gì?", ["Tiếp tục dùng", "Báo người phụ trách", "Tự tháo sửa dù không biết", "Giấu đi"], 1],
        ["Việc nào thể hiện ý thức tiết kiệm?", ["Để điện sáng khi không cần", "Lãng phí nước", "Tắt thiết bị khi không dùng", "Bỏ mặc vòi nước"], 2],
        ["Khi làm việc nhóm, nên làm gì?", ["Thống nhất trách nhiệm và phối hợp", "Chỉ làm việc mình thích", "Không trao đổi", "Đùn đẩy"], 0],
        ["Khi thấy tin đồn gây chia rẽ, nên làm gì?", ["Lan truyền", "Thêm chi tiết", "Không phát tán tin chưa kiểm chứng", "Chọn phe"], 2],
        ["Khi chưa biết cách làm việc mới, nên làm gì?", ["Làm liều", "Xin hướng dẫn", "Từ chối ngay", "Nhờ người khác làm hết"], 1],
        ["Khi hoàn thành nhiệm vụ, nên làm gì?", ["Tự ý rời đi", "Báo cáo và bàn giao", "Không cần kiểm tra", "Che giấu tồn đọng"], 1],
        ["Khi có người rủ làm việc trái quy định, nên làm gì?", ["Đồng ý", "Từ chối và báo cáo khi cần", "Làm bí mật", "Rủ thêm người"], 1],

        ["Để bảo vệ thông tin nội bộ, nên làm gì?", ["Đăng tài liệu lên mạng", "Chia sẻ tùy ý", "Tuân thủ quy định bảo mật", "Gửi người không liên quan"], 2],
        ["Khi đến giờ tập trung, cần làm gì?", ["Có mặt đúng giờ", "Đợi nhắc", "Tự đổi giờ", "Đến muộn"], 0],
        ["Khi đồng đội có thành tích tốt, nên làm gì?", ["Ghen ghét", "Chúc mừng và học hỏi", "Phủ nhận công sức", "Chế giễu"], 1],
        ["Khi có nhiều nhiệm vụ cùng lúc, nên làm gì?", ["Bỏ nhiệm vụ khó", "Làm không kế hoạch", "Xác định ưu tiên", "Chờ người khác"], 2],
        ["Khi gặp tình huống khẩn cấp, nên làm gì?", ["Hoảng loạn", "Quay phim", "Báo động và làm theo hướng dẫn an toàn", "Tự xử lý vượt khả năng"], 2],
        ["Điều nào góp phần xây dựng đoàn kết?", ["Tôn trọng và hỗ trợ nhau", "Nói xấu", "Che giấu sai phạm", "Chia rẽ"], 0],
        ["Khi tham gia hoạt động tập thể, cần có thái độ nào?", ["Chủ động và trách nhiệm", "Chờ nhắc mọi việc", "Chỉ quan tâm mình", "Làm qua loa"], 0],
        ["Khi bị khiêu khích bằng lời nói, nên làm gì?", ["Đáp trả bằng bạo lực", "Giữ bình tĩnh", "Kêu gọi đánh nhau", "Đăng thông tin riêng tư"], 1],
        ["Khi phát hiện sai sót trong báo cáo, nên làm gì?", ["Giữ nguyên", "Đổ lỗi", "Kiểm tra và báo điều chỉnh", "Xóa dữ liệu"], 2],
        ["Khi chưa nắm vững kiến thức, nên làm gì?", ["Bỏ qua", "Hỏi và ôn tập", "Đoán đáp án", "Chép bài"], 1]
        
    ];



    try {
        var key = "bbb11_quiz";
        var saved = JSON.parse(localStorage.getItem(key) || "[]");

        if (!Array.isArray(saved)) saved = [];

        var ids = {};
        saved.forEach(function (item) {
            if (item && item.id) ids[item.id] = true;
        });

        var added = 0;

        questions.forEach(function (q, i) {
            var id = "bbb11_extra_bank_2026_" + (i + 1);

            if (ids[id]) return;

            saved.push({
                id: id,
                question: q[0],
                answers: {
                    A: q[1][0],
                    B: q[1][1],
                    C: q[1][2],
                    D: q[1][3]
                },
                correct: ["A", "B", "C", "D"][q[2]]
            });

            ids[id] = true;
            added++;
        });

        localStorage.setItem(key, JSON.stringify(saved));

        console.log(
            "BBB11: Đã bổ sung " + added +
            " câu hỏi mới. Tổng số câu trong ngân hàng: " +
            saved.length
        );
    } catch (error) {
        console.error("BBB11: Không thể bổ sung câu hỏi.", error);
    }

})();


    function startSituation() {
        var s = situations[Math.floor(Math.random() * situations.length)];
        window.__bbb11Situation = s;

        getArena().innerHTML =
            '<h3>🎯 TÌNH HUỐNG CHIẾN SĨ</h3><div class="arcade-scenario">' +
            '<p>' + arcadeEscape(s.q) + '</p><div class="arcade-choices">' +
            s.a.map(function (a, i) {
                return '<button class="game-choice" onclick="bbb11AnswerSituation(' +
                    i + ')"><strong>' + String.fromCharCode(65 + i) +
                    '.</strong> ' + arcadeEscape(a) + '</button>';
            }).join("") + '</div><div id="bbbSituationResult"></div></div>';
    }

    window.bbb11AnswerSituation = function (i) {
        var s = window.__bbb11Situation;
        var result = document.getElementById("bbbSituationResult");
        if (!s || !result) return;

        document.querySelectorAll(".arcade-choices button").forEach(function (b) {
            b.disabled = true;
        });

        if (i === s.correct) {
            result.innerHTML = "<p class='arcade-success'>✓ Lựa chọn phù hợp!</p><p>" +
                arcadeEscape(s.explain) + "</p>";
            finishGame("Xử lý tình huống tốt!", 30, "Người xử lý tình huống",
                "Bạn đã lựa chọn cách xử lý phù hợp.");
        } else {
            result.innerHTML = "<p class='arcade-warning'>Đáp án gợi ý: " +
                arcadeEscape(s.a[s.correct]) + "</p><p>" +
                arcadeEscape(s.explain) + "</p>" +
                '<button class="game-primary-btn" onclick="bbb11StartExtra(\'situation\')">THỬ LẠI</button>';
        }
    };

    /* 5. HÀNH TRÌNH LỊCH SỬ */
    var journey = [
        {q:"Đảng Cộng sản Việt Nam được thành lập năm nào?",
         a:["1925","1930","1941","1945"], c:1},
        {q:"Cách mạng Tháng Tám thành công năm nào?",
         a:["1930","1945","1954","1975"], c:1},
        {q:"Chiến thắng Điện Biên Phủ diễn ra năm nào?",
         a:["1945","1950","1954","1975"], c:2},
        {q:"Đại thắng mùa Xuân giải phóng miền Nam năm nào?",
         a:["1954","1968","1972","1975"], c:3}
    ];

    function startJourney() {
        journeyIndex = 0;
        journeyScore = 0;
        renderJourney();
    }

    function renderJourney() {
        var q = journey[journeyIndex];
        getArena().innerHTML =
            '<h3>🗺️ HÀNH TRÌNH LỊCH SỬ</h3><p>Chặng ' +
            (journeyIndex + 1) + '/' + journey.length + '</p>' +
            '<div class="arcade-journey-track">' +
            journey.map(function (x, i) {
                return '<span class="' + (i <= journeyIndex ? "current" : "") +
                    '">' + (i + 1) + '</span>';
            }).join("") + '</div><div class="arcade-scenario"><h4>' +
            arcadeEscape(q.q) + '</h4><div class="arcade-choices">' +
            q.a.map(function (a, i) {
                return '<button class="game-choice" onclick="bbb11AnswerJourney(' +
                    i + ')">' + String.fromCharCode(65 + i) + '. ' +
                    arcadeEscape(a) + '</button>';
            }).join("") + '</div><div id="bbbJourneyResult"></div></div>';
    }

    window.bbb11AnswerJourney = function (i) {
        var q = journey[journeyIndex];
        var result = document.getElementById("bbbJourneyResult");
        if (!q || !result) return;

        document.querySelectorAll(".arcade-choices button").forEach(function (b) {
            b.disabled = true;
        });

        if (i === q.c) {
            journeyScore++;
            result.innerHTML = "<p class='arcade-success'>✓ Chính xác!</p>";
        } else {
            result.innerHTML = "<p class='arcade-warning'>Đáp án đúng: " +
                arcadeEscape(q.a[q.c]) + "</p>";
        }

        var btn = document.createElement("button");
        btn.className = "game-primary-btn";
        btn.textContent = journeyIndex === journey.length - 1
            ? "TỔNG KẾT HÀNH TRÌNH" : "ĐI CHẶNG TIẾP →";

        btn.onclick = function () {
            if (journeyIndex < journey.length - 1) {
                journeyIndex++;
                renderJourney();
            } else {
                finishGame("Hoàn thành hành trình!", 20 + journeyScore * 15,
                    "Nhà khám phá lịch sử",
                    "Bạn trả lời đúng " + journeyScore + "/" +
                    journey.length + " câu.");
            }
        };
        result.appendChild(btn);
    };

    /* BẰNG KHEN ĐIỆN TỬ */
    window.bbb11PrintCertificate = function () {
        var p = getProfile();
        var name = getPlayerName();
        var w = window.open("", "_blank");

        if (!w) {
            alert("Trình duyệt đã chặn cửa sổ bằng khen. Hãy cho phép cửa sổ bật lên.");
            return;
        }

        w.document.write(
            '<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8">' +
            '<title>Bằng khen BBB11</title><style>' +
            'body{font-family:Georgia,serif;background:#f5f0dc;padding:30px;color:#173c27}' +
            '.cert{max-width:800px;margin:auto;text-align:center;background:#fffdf4;' +
            'border:8px double #b08a2c;padding:40px}' +
            'h1{color:#a31d24;font-size:36px}.name{font-size:30px;font-weight:bold;' +
            'color:#173c27;padding:15px}p{line-height:1.8;font-size:17px}' +
            'button{padding:12px 24px;background:#173c27;color:white;border:0;cursor:pointer}' +
            '@media print{button{display:none}body{padding:0}}' +
            '</style></head><body><div class="cert">' +
            '<h2>TIỂU ĐOÀN 3 · ĐẠI ĐỘI 11</h2>' +
            '<h1>BẰNG KHEN THÀNH TÍCH</h1>' +
            '<p>Ghi nhận sự nỗ lực trong các trò chơi học tập trên hệ thống BBB11.</p>' +
            '<div class="name">' + arcadeEscape(name) + '</div>' +
            '<p>Cấp bậc: <b>' + arcadeEscape(getRank(p.xp)) + '</b></p>' +
            '<p>Kinh nghiệm: <b>' + p.xp + ' XP</b></p>' +
            '<p>Huy hiệu: ' + arcadeEscape(p.badges.join(", ") || "Chưa có") + '</p>' +
            '<p>Ngày lập: ' + new Date().toLocaleDateString("vi-VN") + '</p>' +
            '<button onclick="window.print()">IN / LƯU PDF</button>' +
            '<p style="font-size:12px">Bằng khen điện tử tự tạo, không thay thế văn bản khen thưởng chính thức.</p>' +
            '</div></body></html>'
        );
        w.document.close();
    };

    installArcade();
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", installArcade);
    }
    setTimeout(function () {
        installArcade();
        renderProfile();
    }, 0);
})();
let danhSachBaiHocTuSupabase = [];

/* =========================================
   BBB11 - THƯ VIỆN LỜI BÁC HỒ DẠY
   VÀ KIẾN THỨC CÁCH MẠNG
   ========================================== */

const danhSachLoiBacBBB11 = [
    {
        title: "Quân đội ta trung với Đảng, hiếu với dân",
        content: "Quân đội nhân dân Việt Nam từ nhân dân mà ra, vì nhân dân mà chiến đấu. Mỗi cán bộ, chiến sĩ cần nêu cao tinh thần trách nhiệm, gắn bó với nhân dân và hoàn thành tốt nhiệm vụ.",
        source: "Tư tưởng Hồ Chí Minh về Quân đội nhân dân Việt Nam",
        category: "Quân đội"
    },
    {
        title: "Đoàn kết là sức mạnh",
        content: "Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công.",
        source: "Hồ Chí Minh",
        category: "Đoàn kết"
    },
    {
        title: "Thi đua yêu nước",
        content: "Thi đua là yêu nước, yêu nước thì phải thi đua. Những người thi đua là những người yêu nước nhất.",
        source: "Lời kêu gọi thi đua ái quốc, năm 1948",
        category: "Thi đua"
    },
    {
        title: "Cần, kiệm, liêm, chính",
        content: "Mỗi cán bộ, chiến sĩ cần rèn luyện đạo đức, thực hành tiết kiệm, sống giản dị, trung thực, có trách nhiệm và chống lãng phí.",
        source: "Chuyên đề học tập đạo đức Hồ Chí Minh",
        category: "Đạo đức"
    },
    {
        title: "Học tập suốt đời",
        content: "Không ngừng học tập, nâng cao trình độ chính trị, quân sự, chuyên môn; gắn kiến thức với thực tiễn và nhiệm vụ được giao.",
        source: "Nội dung giáo dục, rèn luyện cán bộ, chiến sĩ",
        category: "Học tập"
    },
    {
        title: "Kỷ luật là sức mạnh của quân đội",
        content: "Chấp hành nghiêm điều lệnh, điều lệ, mệnh lệnh và quy định của đơn vị; giữ gìn đoàn kết, thống nhất, bảo đảm an toàn trong huấn luyện và công tác.",
        source: "Chuyên đề giáo dục kỷ luật quân đội",
        category: "Kỷ luật"
    },
    {
        title: "Đoàn kết quân dân",
        content: "Tôn trọng, giúp đỡ và bảo vệ nhân dân; giữ gìn phẩm chất người quân nhân cách mạng; tích cực tham gia các hoạt động giúp dân phù hợp với nhiệm vụ.",
        source: "Chuyên đề công tác dân vận",
        category: "Đoàn kết"
    },
    {
        title: "Đạo đức cách mạng",
        content: "Thường xuyên tu dưỡng, rèn luyện bản thân; đặt trách nhiệm với tập thể lên trên lợi ích cá nhân; kiên quyết đấu tranh với biểu hiện thiếu trách nhiệm và chủ nghĩa cá nhân.",
        source: "Chuyên đề học tập tư tưởng Hồ Chí Minh",
        category: "Đạo đức"
    },
    {
        title: "Tinh thần trách nhiệm",
        content: "Mỗi chiến sĩ cần chủ động trong công việc, thực hiện đúng chức trách, không ngại khó khăn, đoàn kết giúp đỡ đồng đội và hoàn thành nhiệm vụ.",
        source: "Chuyên đề xây dựng phẩm chất người quân nhân",
        category: "Quân đội"
    },
    {
        title: "Tự phê bình và phê bình",
        content: "Thẳng thắn nhìn nhận khuyết điểm, chân thành góp ý trên tinh thần xây dựng, tôn trọng đồng chí và cùng nhau tiến bộ.",
        source: "Chuyên đề xây dựng tổ chức và rèn luyện đảng viên",
        category: "Đạo đức"
    },
    {
        title: "Truyền thống Quân đội nhân dân Việt Nam",
        content: "Ngày 22 tháng 12 năm 1944 là ngày thành lập Đội Việt Nam Tuyên truyền Giải phóng quân, tiền thân của Quân đội nhân dân Việt Nam.",
        source: "Lịch sử Quân đội nhân dân Việt Nam",
        category: "Lịch sử"
    },
    {
        title: "Cách mạng Tháng Tám năm 1945",
        content: "Thắng lợi của Cách mạng Tháng Tám năm 1945 mở ra bước ngoặt lớn trong lịch sử dân tộc, dẫn tới sự ra đời của nước Việt Nam Dân chủ Cộng hòa ngày 2 tháng 9 năm 1945.",
        source: "Lịch sử Việt Nam",
        category: "Lịch sử"
    },
    {
        title: "Chiến thắng Điện Biên Phủ",
        content: "Chiến thắng Điện Biên Phủ ngày 7 tháng 5 năm 1954 là mốc son trong lịch sử đấu tranh giành độc lập dân tộc, thể hiện ý chí và sức mạnh đoàn kết của nhân dân Việt Nam.",
        source: "Lịch sử Việt Nam",
        category: "Lịch sử"
    },
    {
        title: "Ngày Quốc khánh 2 tháng 9",
        content: "Ngày 2 tháng 9 năm 1945, tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa.",
        source: "Tuyên ngôn Độc lập năm 1945",
        category: "Lịch sử"
    },
    {
        title: "Phát huy phẩm chất Bộ đội Cụ Hồ",
        content: "Rèn luyện bản lĩnh chính trị, giữ gìn đạo đức, chấp hành kỷ luật, đoàn kết với đồng chí, gần gũi nhân dân và nỗ lực hoàn thành nhiệm vụ.",
        source: "Chuyên đề giáo dục truyền thống quân đội",
        category: "Quân đội"
        
    }
];

/* Video mặc định: dùng mã video YouTube đã có trong dữ liệu cũ.
   Có thể bổ sung video khác bằng cách thêm mã video hợp lệ. */


const danhSachVideoBBB11 = [
    {
        title: "Quân đội ta trung với Đảng, hiếu với dân",
        id: "l9kvarGw-hU",
        category: "Tư tưởng Hồ Chí Minh",
        link: "https://www.youtube.com/watch?v=l9kvarGw-hU"
    },
    {
        title: "Học tập tư tưởng, đạo đức, phong cách Hồ Chí Minh",
        id: "",
        category: "Tư tưởng Hồ Chí Minh",
        link: "https://www.youtube.com/watch?v=HR8wWe6uqGs"
    },
    {
        title: "Lịch sử Quân đội nhân dân Việt Nam",
        id: "",
        category: "Lịch sử quân đội",
        link: "https://www.youtube.com/watch?v=iNiXDtewkrI"
    },
    {
        title: "Truyền thống Bộ đội Cụ Hồ",
        id: "",
        category: "Truyền thống quân đội",
        link: "https://www.youtube.com/watch?v=wnMs4ZhTasM"
    },
    {
        title: "Chiến thắng Điện Biên Phủ",
        id: "",
        category: "Lịch sử cách mạng",
        link: "https://www.youtube.com/watch?v=lp8vODuwq_k"
    },
    {
        title: "Cách mạng Tháng Tám năm 1945",
        id: "",
        category: "Lịch sử cách mạng",
        link: "https://www.youtube.com/watch?v=u7kjhRCfj2o"
    },
    {
        title: "Lịch sử Đảng Cộng sản Việt Nam",
        id: "",
        category: "Lịch sử Đảng",
        link: "https://www.youtube.com/watch?v=7FtGvLISpIk"
    },
    {
        title: "Điều lệnh và kỷ luật quân đội",
        id: "",
        category: "Điều lệnh quân đội",
        link: "https://www.youtube.com/watch?v=OKWf_LwarO8"
    },
    {
        title: "Đoàn kết quân dân",
        id: "",
        category: "Đoàn kết",
        link: "https://www.youtube.com/watch?v=9WziqsYSUgk"
    },
    {
        title: "Thi đua yêu nước",
        id: "",
        category: "Thi đua",
        link: "https://www.youtube.com/watch?v=Q0-0o0Yj0ew"
    },
    {
        title: "Đạo đức cách mạng, cần kiệm liêm chính",
        id: "",
        category: "Đạo đức cách mạng",
        link: "https://www.youtube.com/watch?v=VqIy_YGMw6Q"
    },
    {
        title: "Tự phê bình và tinh thần trách nhiệm",
        id: "",
        category: "Rèn luyện phẩm chất",
        link: "https://www.youtube.com/watch?v=rbFSxuUrEFE"
    },
    {
        title: "Học tập suốt đời",
        id: "",
        category: "Học tập",
        link: "https://www.youtube.com/watch?v=_Us8u92YY3E"
    },
    {
        title: "Các bài hát truyền thống cách mạng",
        id: "",
        category: "Văn hóa văn nghệ",
        link: "https://www.youtube.com/watch?v=38SCCHGYfAo"
    }
];



function bacEscapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}


function bacPage() {
    
       return `
        <div class="page-box education-page education-unit-theme">

            <section class="education-hero">
                <img
                    src="https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/admin@gmali.com/thu-vien-loi-bac-ho-day.png.png"
                    alt="THƯ VIỆN LỜI BÁC HỒ DẠY "
                    class="education-hero-image"
                >
            </section>

            <section class="bac-section">
                <h3>▶ VIDEO HỌC TẬP TRỰC TUYẾN</h3>

                <label for="bacVideoSelect">Chọn nội dung học tập</label>
                <select id="bacVideoSelect"
                    onchange="chonVideoBacBBB11(this.value)">
                    ${danhSachVideoBBB11.map((video, index) => `
                        <option value="${index}">
                            ${bacEscapeHTML(video.title)}
                        </option>
                    `).join("")}
                </select>

                <div class="bac-video-frame">
                    <iframe
                        id="bacVideoPlayer"
                        src="https://www.youtube-nocookie.com/embed/l9kvarGw-hU"
                        title="Video học tập BBB11"
                        loading="lazy"
                        referrerpolicy="strict-origin-when-cross-origin"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowfullscreen>
                    </iframe>
                </div>

                <p class="bac-note" id="bacVideoNote">
                    Chọn video trong danh sách để bắt đầu học tập.
                </p>

                <a id="bacYoutubeLink"
                   class="bac-youtube-button"
                   href="https://www.youtube.com/watch?v=l9kvarGw-hU"
                   target="_blank"
                   rel="noopener noreferrer">
                    Mở video trên YouTube ↗
                </a>

                <div class="bac-video-list">
                    <h3>📺 DANH SÁCH VIDEO HỌC TẬP</h3>

                    ${danhSachVideoBBB11.map((video, index) => `
                        <div class="bac-video-item">
                            <div class="bac-video-info">
                                <strong>${bacEscapeHTML(video.title)}</strong>
                                <p>${bacEscapeHTML(video.category)}</p>
                            </div>

                            <button type="button"
                                class="bac-youtube-button"
                                onclick="phatVideoTrongOBBB11(${index})">
                                ▶ Xem video
                            </button>
                        </div>
                    `).join("")}
                </div>
            </section>

            <section class="bac-section">
                <h3>📚 KHO LỜI BÁC HỒ DẠY VÀ KIẾN THỨC CÁCH MẠNG</h3>

                <div class="bac-search-panel">
                    <label for="bacSearch">Tìm kiếm nội dung</label>
                    <input
                        id="bacSearch"
                        type="search"
                        placeholder="🔍 Nhập từ khóa, ví dụ: đoàn kết, lịch sử..."
                        oninput="hienThiLoiBac()">

                    <label for="bacCategory">Lọc theo chủ đề</label>
                    <select id="bacCategory" onchange="hienThiLoiBac()">
                        <option value="">Tất cả chủ đề</option>
                        <option value="Quân đội">Quân đội</option>
                        <option value="Đạo đức">Đạo đức cách mạng</option>
                        <option value="Đoàn kết">Đoàn kết quân dân</option>
                        <option value="Kỷ luật">Kỷ luật</option>
                        <option value="Thi đua">Thi đua yêu nước</option>
                        <option value="Học tập">Học tập</option>
                        <option value="Lịch sử">Lịch sử cách mạng</option>
                    </select>
                </div>

                <div class="bac-results-heading">
                    <strong>KẾT QUẢ HỌC TẬP</strong>
                    <span id="bacResultCount">0 nội dung</span>
                </div>

                <div id="bacList"></div>

                <div id="bacEmpty" style="display:none">
                    <p>🔎 Không tìm thấy nội dung phù hợp.</p>
                    <p>Hãy thử từ khóa khác hoặc chọn tất cả chủ đề.</p>
                </div>
            </section>
        </div>
    `;
}


function chonVideoBacBBB11(index) {
    const video = danhSachVideoBBB11[Number(index)];
    const player = document.getElementById("bacVideoPlayer");
    const link = document.getElementById("bacYoutubeLink");
    const note = document.getElementById("bacVideoNote");

    if (!video) return;

    const url = video.link || "";
    const match = url.match(
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube-nocookie\.com\/embed\/)([a-zA-Z0-9_-]{11})/
    );

    const videoId = video.id && /^[a-zA-Z0-9_-]{11}$/.test(video.id)
        ? video.id
        : (match ? match[1] : "");

    if (link) {
        link.href = url || "https://www.youtube.com/";
    }

    if (player && videoId) {
        player.src =
            "https://www.youtube-nocookie.com/embed/" + videoId;
        player.title = video.title || "Video học tập BBB11";
    }

    if (note) {
        note.textContent = videoId
            ? "Đang chọn: " + video.title
            : "Video này chưa có mã nhúng hợp lệ. Bạn có thể mở liên kết YouTube bên dưới.";
    }
}

function phatVideoTrongOBBB11(index) {
    const select = document.getElementById("bacVideoSelect");

    if (select) {
        select.value = String(index);
    }

    chonVideoBacBBB11(index);

    const player = document.getElementById("bacVideoPlayer");

    if (player) {
        player.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}

function hienThiLoiBac() {
    const khung = document.getElementById("bacList");
    if (!khung) return;

    const searchElement = document.getElementById("bacSearch");
    const categoryElement = document.getElementById("bacCategory");

    const tuKhoa = (searchElement?.value || "")
        .trim()
        .toLocaleLowerCase("vi");

    const chuDe = categoryElement?.value || "";

    const ketQua = danhSachLoiBacBBB11.filter(item => {
        const noiDung = [
            item.title,
            item.content,
            item.source,
            item.category
        ].join(" ").toLocaleLowerCase("vi");

        return noiDung.includes(tuKhoa) &&
            (!chuDe || item.category === chuDe);
    });

    khung.innerHTML = ketQua.map(item => `
        <article class="bac-card">
            <span class="bac-card-category">
                ${bacEscapeHTML(item.category)}
            </span>

            <h4>${bacEscapeHTML(item.title)}</h4>

            <p>${bacEscapeHTML(item.content)}</p>

            <div class="bac-card-source">
                <strong>Nguồn tham khảo</strong>
                <span>${bacEscapeHTML(item.source)}</span>
            </div>
        </article>
    `).join("");

    const count = document.getElementById("bacResultCount");
    if (count) {
        count.textContent = ketQua.length + " nội dung";
    }

    const empty = document.getElementById("bacEmpty");
    if (empty) {
        empty.style.display = ketQua.length === 0 ? "block" : "none";
    }
}

// Cho phép các nút HTML gọi hàm trên.
window.bacPage = bacPage;
window.chonVideoBacBBB11 = chonVideoBacBBB11;
window.phatVideoTrongOBBB11 = phatVideoTrongOBBB11;
window.hienThiLoiBac = hienThiLoiBac;


const linkHocTapBBB11 = [
    {
        ten: "▶ Xem video về lời Bác Hồ dạy",
        moTa: "Học tập tư tưởng Hồ Chí Minh",
        link: "https://www.youtube.com/watch?v=l9kvarGw-hU"
    },
    {
        ten: "▶ Tìm hiểu lịch sử Quân đội nhân dân Việt Nam",
        moTa: "Truyền thống vẻ vang của Quân đội",
        link: "https://www.youtube.com/watch?v=iNiXDtewkrI"
    },
    {
        ten: "▶ Học tập truyền thống Bộ đội Cụ Hồ",
        moTa: "Phẩm chất, đạo đức và trách nhiệm người quân nhân",
        link: "https://www.youtube.com/watch?v=rmA7oywKpdI"
    },
    {
        ten: "▶ Tìm hiểu lịch sử Đảng Cộng sản Việt Nam",
        moTa: "Những mốc son lịch sử cách mạng",
        link: "https://www.youtube.com/watch?v=7FtGvLISpIk"
    },
    {
        ten: "▶ Tìm hiểu Chiến thắng Điện Biên Phủ",
        moTa: "Chiến thắng lịch sử ngày 7/5/1954",
        link: "https://www.youtube.com/watch?v=COG1itIE3Rw"
    },
    {
        ten: "▶ Tìm hiểu Cách mạng Tháng Tám năm 1945",
        moTa: "Mốc son giành độc lập dân tộc",
        link: "https://www.youtube.com/watch?v=u7kjhRCfj2o"
    },
    {
        ten: "▶ Học tập điều lệnh và kỷ luật quân đội",
        moTa: "Rèn luyện tác phong, ý thức tổ chức kỷ luật",
        link: "https://www.youtube.com/watch?v=I0PaHFVRKuA"
    },
    {
        ten: "▶ Nghe những bài hát cách mạng",
        moTa: "Các ca khúc truyền thống, khơi dậy tinh thần yêu nước",
        link: "https://www.youtube.com/watch?v=7zPT3rR3HAs&list=RD7zPT3rR3HAs&start_radio=1"
    }
];

function hienThiLinkHocTapBBB11() {
    const khung = document.getElementById("bacLinks");
    if (!khung) return;

    khung.innerHTML = linkHocTapBBB11.map(item => `
        <div class="list-item">
            <h3>${bacEscapeHTML(item.ten)}</h3>
            <p>${bacEscapeHTML(item.moTa)}</p>
            <a class="youtube-button"
               href="${bacEscapeHTML(item.link)}"
               target="_blank"
               rel="noopener noreferrer">
                Mở nội dung ▶
            </a>
        </div>
    `).join("");
}

window.hienThiLinkHocTapBBB11 = hienThiLinkHocTapBBB11;


/* Cho phép các hàm được gọi từ menu và HTML của website. */
window.bacPage = bacPage;
window.hienThiLoiBac = hienThiLoiBac;
window.chonVideoBacBBB11 = chonVideoBacBBB11;



function questionPage() {
    return `
        <div class="page-box">
            <h2>MỖI TUẦN MỘT CÂU HỎI</h2>

            <p>
                Chương trình tìm hiểu kiến thức hằng tuần
                dành cho cán bộ, chiến sĩ Đại đội 11.
            </p>

            <div class="list-item">
                <h3>ĐĂNG CÂU HỎI MỚI</h3>

                <input id="weeklyTitle"
                    placeholder="Chủ đề câu hỏi">

                <textarea id="weeklyQuestion"
                    placeholder="Nhập nội dung câu hỏi..."></textarea>

                <input id="weeklyA" placeholder="Đáp án A">
                <input id="weeklyB" placeholder="Đáp án B">
                <input id="weeklyC" placeholder="Đáp án C">
                <input id="weeklyD" placeholder="Đáp án D">

                <label>Đáp án chính xác:</label>

                <select id="weeklyCorrect">
                    <option value="A">Đáp án A</option>
                    <option value="B">Đáp án B</option>
                    <option value="C">Đáp án C</option>
                    <option value="D">Đáp án D</option>
                </select>

                <label>Ngày bắt đầu:</label>
                <input type="date" id="weeklyStart">

                <label>Ngày kết thúc:</label>
                <input type="date" id="weeklyEnd">

                <button class="action-button"
                    onclick="themCauHoiTuan()">
                    ĐĂNG CÂU HỎI
                </button>
            </div>

            <div class="list-item">
                <h3>CÂU HỎI TUẦN NÀY</h3>
                <div id="weeklyActive"></div>
            </div>

            <div class="list-item">
                <h3>LỊCH SỬ CÂU HỎI</h3>
                <div id="weeklyHistory"></div>
            </div>

            <div class="list-item">
                <h3>LỊCH SỬ THAM GIA</h3>
                <div id="weeklyResults"></div>
            </div>
        </div>
    `;
}

// LẤY DANH SÁCH CÂU HỎI
function layCauHoiTuan() {
    try {
        const data = JSON.parse(
            localStorage.getItem("bbb11_weekly") || "[]"
        );

        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

// THÊM CÂU HỎI
function themCauHoiTuan() {
    const title = document.getElementById("weeklyTitle").value.trim();
    const question = document.getElementById("weeklyQuestion").value.trim();

    const answers = {
        A: document.getElementById("weeklyA").value.trim(),
        B: document.getElementById("weeklyB").value.trim(),
        C: document.getElementById("weeklyC").value.trim(),
        D: document.getElementById("weeklyD").value.trim()
    };

    const correct = document.getElementById("weeklyCorrect").value;
    const start = document.getElementById("weeklyStart").value;
    const end = document.getElementById("weeklyEnd").value;

    if (!title || !question ||
        Object.values(answers).some(x => !x) ||
        !start || !end) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    if (end < start) {
        alert("Ngày kết thúc phải sau ngày bắt đầu!");
        return;
    }

    const danhSach = layCauHoiTuan();

    danhSach.push({
        id: Date.now().toString(),
        title,
        question,
        answers,
        correct,
        start,
        end,
        createdAt: new Date().toISOString()
    });

    localStorage.setItem(
        "bbb11_weekly",
        JSON.stringify(danhSach)
    );

    alert("Đã đăng câu hỏi thành công!");

    showPage("question");
}

// LẤY LỊCH SỬ THAM GIA
function layKetQuaTuan() {
    try {
        const data = JSON.parse(
            localStorage.getItem("bbb11_weekly_results") || "[]"
        );

        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

// HIỂN THỊ CÂU HỎI
function hienThiCauHoiTuan() {
    const active = document.getElementById("weeklyActive");
    const history = document.getElementById("weeklyHistory");
    const results = document.getElementById("weeklyResults");

    if (!active) return;

    const danhSach = layCauHoiTuan();

    const homNay = new Date().toLocaleDateString("en-CA");

    const dangMo = danhSach.filter(item =>
        item.start <= homNay && item.end >= homNay
    );

    const daKetThuc = danhSach.filter(item =>
        item.end < homNay
    );

    if (!dangMo.length) {
        active.innerHTML = "<p>Hiện chưa có câu hỏi đang áp dụng.</p>";
    } else {
        active.innerHTML = dangMo.map(item => {
            const daTraLoi = layKetQuaTuan().some(
                result => result.questionId === item.id
            );

            return `
                <div class="question">
                    <h3>${escapeHTML(item.title)}</h3>

                    <p>${escapeHTML(item.question)}</p>

                    <p>Thời gian:
                        ${escapeHTML(item.start)}
                        đến
                        ${escapeHTML(item.end)}
                    </p>

                    ${daTraLoi ? `
                        <p>Bạn đã tham gia câu hỏi này.</p>
                    ` : `
                        ${["A","B","C","D"].map(key => `
                            <label>
                                <input type="radio"
                                    name="weekly_${item.id}"
                                    value="${key}">
                                ${key}. ${escapeHTML(item.answers[key])}
                            </label>
                        `).join("")}

                        <button class="action-button"
                            onclick="traLoiCauHoiTuan('${item.id}')">
                            GỬI CÂU TRẢ LỜI
                        </button>
                    `}
                </div>
            `;
        }).join("");
    }

    if (history) {
        history.innerHTML = daKetThuc.length
            ? daKetThuc.map(item => `
                <div class="list-item">
                    <strong>${escapeHTML(item.title)}</strong>
                    <p>Đã kết thúc: ${escapeHTML(item.end)}</p>
                </div>
            `).join("")
            : "<p>Chưa có câu hỏi đã kết thúc.</p>";
    }

    if (results) {
        const ketQua = layKetQuaTuan();

        results.innerHTML = ketQua.length
            ? ketQua.map(item => `
                <div class="list-item">
                    <p>${escapeHTML(item.title)}</p>
                    <p>Đáp án đã chọn: ${escapeHTML(item.answer)}</p>
                    <p>Kết quả: ${item.correct ? "Đúng" : "Chưa đúng"}</p>
                </div>
            `).join("")
            : "<p>Chưa có lượt tham gia.</p>";
    }
}

// TRẢ LỜI CÂU HỎI
function traLoiCauHoiTuan(id) {
    const item = layCauHoiTuan().find(
        question => question.id === id
    );

    if (!item) {
        alert("Không tìm thấy câu hỏi!");
        return;
    }

    const homNay = new Date().toLocaleDateString("en-CA");

    if (homNay < item.start || homNay > item.end) {
        alert("Câu hỏi đã hết thời gian tham gia!");
        return;
    }

    const daTraLoi = layKetQuaTuan().some(
        result => result.questionId === id
    );

    if (daTraLoi) {
        alert("Bạn đã trả lời câu hỏi này!");
        return;
    }

    const selected = document.querySelector(
        `input[name="weekly_${id}"]:checked`
    );

    if (!selected) {
        alert("Vui lòng chọn một đáp án!");
        return;
    }

    const answer = selected.value;
    const dung = answer === item.correct;

    const ketQua = layKetQuaTuan();

    ketQua.push({
        id: Date.now().toString(),
        questionId: id,
        title: item.title,
        answer,
        correct: dung,
        ngay: new Date().toLocaleString("vi-VN")
    });

    localStorage.setItem(
        "bbb11_weekly_results",
        JSON.stringify(ketQua)
    );

    alert(dung ? "Chính xác! Bạn đã trả lời đúng." :
        "Chưa chính xác. Hãy tiếp tục cố gắng!");

    showPage("question");
}




function scorePage() {
    return `
        <div class="page-box">
            <h2>CHẤM ĐIỂM THI ĐUA BBB11</h2>

            <p>
                Theo dõi, đánh giá kết quả rèn luyện
                và thi đua của cán bộ, chiến sĩ Đại đội 11.
            </p>

            <div class="list-item">
                <h3>NHẬP ĐIỂM THI ĐUA</h3>

                <input id="scoreName"
                    placeholder="Họ và tên thành viên">

                <input id="scoreCode"
                    placeholder="Mã số thành viên">

                <input id="scoreWeek"
                    type="week">

                <select id="scoreType">
                    <option value="plus">Điểm cộng</option>
                    <option value="minus">Điểm trừ</option>
                </select>

                <input id="scoreValue"
                    type="number"
                    min="0"
                    max="100"
                    step="0.5"
                    placeholder="Số điểm">

                <textarea id="scoreReason"
                    placeholder="Lý do cộng hoặc trừ điểm..."></textarea>

                <button class="action-button"
                    onclick="themDiemThiDua()">
                    LƯU KẾT QUẢ
                </button>
            </div>

            <div class="list-item">
                <h3>TÌM KIẾM THÀNH VIÊN</h3>

                <input id="scoreSearch"
                    placeholder="Nhập tên hoặc mã số..."
                    oninput="hienThiDiemThiDua()">
            </div>

            <div class="stats-grid">
                <div class="stat-card">
                    <i class="fa-solid fa-users"></i>
                    <h3 id="scoreTotalMembers">0</h3>
                    <p>Thành viên</p>
                </div>

                <div class="stat-card">
                    <i class="fa-solid fa-plus"></i>
                    <h3 id="scoreTotalPlus">0</h3>
                    <p>Tổng điểm cộng</p>
                </div>

                <div class="stat-card">
                    <i class="fa-solid fa-minus"></i>
                    <h3 id="scoreTotalMinus">0</h3>
                    <p>Tổng điểm trừ</p>
                </div>

                <div class="stat-card">
                    <i class="fa-solid fa-chart-line"></i>
                    <h3 id="scoreTotalResult">0</h3>
                    <p>Điểm ròng</p>
                </div>
            </div>

            <h3>DANH SÁCH KẾT QUẢ THI ĐUA</h3>

            <div class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>STT</th>
                            <th>Họ và tên</th>
                            <th>Mã số</th>
                            <th>Điểm cộng</th>
                            <th>Điểm trừ</th>
                            <th>Điểm ròng</th>
                            <th>Chi tiết</th>
                        </tr>
                    </thead>

                    <tbody id="scoreTableBody"></tbody>
                </table>
            </div>

            <h3>LỊCH SỬ CHẤM ĐIỂM</h3>

            <div id="scoreHistory"></div>
        </div>
    `;
}

// LẤY DỮ LIỆU
function layDuLieuDiem() {
    try {
        const data = JSON.parse(
            localStorage.getItem("bbb11_scores") || "[]"
        );

        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

// LƯU DỮ LIỆU
function luuDuLieuDiem(data) {
    localStorage.setItem(
        "bbb11_scores",
        JSON.stringify(data)
    );
}

// THÊM ĐIỂM THI ĐUA
function themDiemThiDua() {
    const name = document
        .getElementById("scoreName").value.trim();

    const code = document
        .getElementById("scoreCode").value.trim();

    const week = document
        .getElementById("scoreWeek").value;

    const type = document
        .getElementById("scoreType").value;

    const value = Number(
        document.getElementById("scoreValue").value
    );

    const reason = document
        .getElementById("scoreReason").value.trim();

    if (!name || !code || !week || !reason) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    if (!Number.isFinite(value) || value <= 0 || value > 100) {
        alert("Số điểm phải lớn hơn 0 và không quá 100!");
        return;
    }

    const danhSach = layDuLieuDiem();

    danhSach.push({
        id: Date.now().toString(),
        name,
        code,
        week,
        type,
        value,
        reason,
        date: new Date().toLocaleString("vi-VN")
    });

    luuDuLieuDiem(danhSach);

    alert("Đã lưu điểm thi đua!");

    showPage("score");
}

// TÍNH ĐIỂM
function tinhTongDiem(danhSach) {
    const ketQua = {};

    danhSach.forEach(item => {
        if (!ketQua[item.code]) {
            ketQua[item.code] = {
                name: item.name,
                code: item.code,
                plus: 0,
                minus: 0
            };
        }

        if (item.type === "plus") {
            ketQua[item.code].plus += Number(item.value);
        } else {
            ketQua[item.code].minus += Number(item.value);
        }
    });

    return Object.values(ketQua).map(item => ({
        ...item,
        total: item.plus - item.minus
    }));
}

// HIỂN THỊ KẾT QUẢ
function hienThiDiemThiDua() {
    const tbody = document.getElementById("scoreTableBody");

    if (!tbody) return;

    const keyword = (
        document.getElementById("scoreSearch")?.value || ""
    ).toLowerCase().trim();

    const allScores = layDuLieuDiem();

    const members = tinhTongDiem(allScores);

    const filtered = members.filter(item =>
        item.name.toLowerCase().includes(keyword) ||
        item.code.toLowerCase().includes(keyword)
    );

    const plus = allScores
        .filter(item => item.type === "plus")
        .reduce((sum, item) => sum + Number(item.value), 0);

    const minus = allScores
        .filter(item => item.type === "minus")
        .reduce((sum, item) => sum + Number(item.value), 0);

    document.getElementById("scoreTotalMembers").textContent =
        members.length;

    document.getElementById("scoreTotalPlus").textContent =
        plus;

    document.getElementById("scoreTotalMinus").textContent =
        minus;

    document.getElementById("scoreTotalResult").textContent =
        plus - minus;

    tbody.innerHTML = filtered.length
        ? filtered.map((item, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${escapeHTML(item.name)}</td>
                <td>${escapeHTML(item.code)}</td>
                <td>${item.plus}</td>
                <td>${item.minus}</td>
                <td><strong>${item.total}</strong></td>
                <td>
                    <button class="btn-edit"
                        onclick="xemLichSuDiem('${item.code}')">
                        XEM
                    </button>
                </td>
            </tr>
        `).join("")
        : `<tr><td colspan="7">Chưa có dữ liệu thi đua.</td></tr>`;

    hienThiLichSuDiem();
}

// XEM LỊCH SỬ
function xemLichSuDiem(code) {
    const danhSach = layDuLieuDiem().filter(
        item => item.code === code
    );

    const khung = document.getElementById("scoreHistory");

    if (!khung) return;

    khung.innerHTML = danhSach.map(item => `
        <div class="list-item">
            <h3>${escapeHTML(item.name)}</h3>

            <p>Tuần: ${escapeHTML(item.week)}</p>

            <p>
                Loại:
                ${item.type === "plus" ? "Điểm cộng" : "Điểm trừ"}
            </p>

            <p>Số điểm: ${item.value}</p>

            <p>Lý do: ${escapeHTML(item.reason)}</p>

            <p>Ngày ghi nhận: ${escapeHTML(item.date)}</p>

            <button class="btn-delete"
                onclick="xoaDiemThiDua('${item.id}')">
                XÓA
            </button>
        </div>
    `).join("");

    khung.scrollIntoView({ behavior: "smooth" });
}

// HIỂN THỊ LỊCH SỬ TẤT CẢ
function hienThiLichSuDiem() {
    const khung = document.getElementById("scoreHistory");

    if (!khung) return;

    const danhSach = layDuLieuDiem();

    if (!danhSach.length) {
        khung.innerHTML = "<p>Chưa có lịch sử chấm điểm.</p>";
        return;
    }

    khung.innerHTML = danhSach.slice().reverse().map(item => `
        <div class="list-item">
            <strong>${escapeHTML(item.name)}</strong>

            <p>Mã số: ${escapeHTML(item.code)}</p>
            <p>Tuần: ${escapeHTML(item.week)}</p>

            <p>
                ${item.type === "plus" ? "Điểm cộng" : "Điểm trừ"}:
                ${item.value}
            </p>

            <p>Lý do: ${escapeHTML(item.reason)}</p>
            <p>Ngày: ${escapeHTML(item.date)}</p>

            <button class="btn-delete"
                onclick="xoaDiemThiDua('${item.id}')">
                XÓA
            </button>
        </div>
    `).join("");
}

// XÓA ĐIỂM
function xoaDiemThiDua(id) {
    if (!confirm("Bạn có chắc muốn xóa bản ghi này?")) return;

    const danhSach = layDuLieuDiem().filter(
        item => item.id !== id
    );

    luuDuLieuDiem(danhSach);

    showPage("score");
}



function rankingPage() {
    return `
        <div class="page-box">

            <h2>🏆 BẢNG TIN THI ĐUA BBB11</h2>

            <p>
                Bảng tổng hợp thành tích thi đua
                của cán bộ, chiến sĩ Đại đội 11.
            </p>

            <div class="notice-card">
                <h3>THI ĐUA - KHEN THƯỞNG</h3>
                <p>
                    Đoàn kết, thi đua, quyết tâm hoàn thành
                    tốt mọi nhiệm vụ được giao.
                </p>
            </div>

            <div class="management-toolbar">

                <select id="rankingWeek"
                    onchange="hienThiBangXepHang()">
                    <option value="all">Tất cả các tuần</option>
                </select>

                <input id="rankingSearch"
                    placeholder="Tìm kiếm thành viên..."
                    oninput="hienThiBangXepHang()">

                <button class="action-button"
                    onclick="hienThiBangXepHang()">
                    LÀM MỚI
                </button>

            </div>

            <h3>🏅 TOP 3 THÀNH VIÊN XUẤT SẮC</h3>

            <div id="rankingTop"
                class="stats-grid">
            </div>

            <h3>📊 BẢNG XẾP HẠNG THI ĐUA</h3>

            <div class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Hạng</th>
                            <th>Họ và tên</th>
                            <th>Mã số</th>
                            <th>Điểm cộng</th>
                            <th>Điểm trừ</th>
                            <th>Điểm ròng</th>
                        </tr>
                    </thead>

                    <tbody id="rankingTable">
                    </tbody>
                </table>
            </div>

            <div id="rankingSummary"
                class="notice-card">
            </div>

        </div>
    `;
}

// LẤY DỮ LIỆU ĐIỂM
function layDuLieuXepHang() {
    try {
        const data = JSON.parse(
            localStorage.getItem("bbb11_scores") || "[]"
        );

        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

// TÍNH ĐIỂM XẾP HẠNG
function tinhXepHang(week = "all") {

    const danhSach = layDuLieuXepHang();

    const duLieu = week === "all"
        ? danhSach
        : danhSach.filter(item => item.week === week);

    const ketQua = {};

    duLieu.forEach(item => {

        if (!ketQua[item.code]) {
            ketQua[item.code] = {
                name: item.name,
                code: item.code,
                plus: 0,
                minus: 0
            };
        }

        if (item.type === "plus") {
            ketQua[item.code].plus += Number(item.value);
        } else {
            ketQua[item.code].minus += Number(item.value);
        }
    });

    return Object.values(ketQua)
        .map(item => ({
            ...item,
            total: item.plus - item.minus
        }))
        .sort((a, b) =>
            b.total - a.total ||
            a.name.localeCompare(b.name, "vi")
        );
}

// HIỂN THỊ BẢNG XẾP HẠNG
function hienThiBangXepHang() {

    const table = document.getElementById("rankingTable");
    const top = document.getElementById("rankingTop");
    const summary = document.getElementById("rankingSummary");

    if (!table || !top || !summary) return;

    const week = document.getElementById("rankingWeek")?.value || "all";

    const keyword = (
        document.getElementById("rankingSearch")?.value || ""
    ).toLowerCase().trim();

    const danhSach = tinhXepHang(week);

    const filtered = danhSach.filter(item =>
        item.name.toLowerCase().includes(keyword) ||
        item.code.toLowerCase().includes(keyword)
    );

    // TOP 3
    const medals = ["🥇", "🥈", "🥉"];

    const top3 = danhSach.slice(0, 3);

    top.innerHTML = top3.length
        ? top3.map((item, index) => `
            <div class="stat-card">
                <h3>${medals[index]} HẠNG ${index + 1}</h3>

                <h4>${escapeHTML(item.name)}</h4>

                <p>Mã số: ${escapeHTML(item.code)}</p>

                <h3>${item.total} điểm</h3>
            </div>
        `).join("")
        : "<p>Chưa có dữ liệu xếp hạng.</p>";

    // BẢNG XẾP HẠNG
    table.innerHTML = filtered.length
        ? filtered.map((item, index) => `
            <tr>
                <td>
                    <strong>${danhSach.indexOf(item) + 1}</strong>
                </td>

                <td>${escapeHTML(item.name)}</td>

                <td>${escapeHTML(item.code)}</td>

                <td>${item.plus}</td>

                <td>${item.minus}</td>

                <td>
                    <strong>${item.total}</strong>
                </td>
            </tr>
        `).join("")
        : `<tr>
            <td colspan="6">Chưa có dữ liệu phù hợp.</td>
        </tr>`;

    // TỔNG HỢP
    const tongDiem = danhSach.reduce(
        (sum, item) => sum + item.total, 0
    );

    summary.innerHTML = `
        <h3>THỐNG KÊ THI ĐUA</h3>

        <p>Tổng số thành viên: ${danhSach.length}</p>

        <p>Tổng điểm ròng: ${tongDiem}</p>

        <p>Thời gian thống kê:
            ${week === "all"
                ? "Tất cả các tuần"
                : escapeHTML(week)}
        </p>
    `;
}

// KHỞI TẠO BỘ LỌC TUẦN
function khoiTaoLocXepHang() {

    const select = document.getElementById("rankingWeek");

    if (!select) return;

    const danhSach = layDuLieuXepHang();

    const weeks = [...new Set(
        danhSach.map(item => item.week).filter(Boolean)
    )].sort().reverse();

    select.innerHTML = `
        <option value="all">Tất cả các tuần</option>
        ${weeks.map(week => `
            <option value="${escapeHTML(week)}">
                ${escapeHTML(week)}
            </option>
        `).join("")}
    `;

    hienThiBangXepHang();
}


// ======================================
// 9. CÁC HÀM TẠM CHO TRANG QUẢN LÝ
// ======================================


function hienThiDiemDanh() {}
function hienThiHoatDong() {}
function hienThiDiemThiDua() {}
function hienThiBangXepHang() {}

// ======================================
// 10. KHỞI ĐỘNG
// ======================================

// ======================================
// KIỂM TRA ĐĂNG NHẬP BBB11
// ======================================

window.kiemTraDangNhap = async function () {

    const loginPage = document.getElementById("loginPage");

    // Lấy ứng dụng chính, không lấy .app bên trong loginPage
    const app = document.querySelector("body > .app");

    if (!loginPage || !app) {
        console.error("Không tìm thấy giao diện đăng nhập hoặc ứng dụng!");
        return;
    }

    const daDangNhap =
        typeof bbb11CurrentUser !== "undefined" &&
        bbb11CurrentUser &&
        typeof bbb11CurrentRole !== "undefined" &&
        bbb11CurrentRole;

    if (daDangNhap) {
        loginPage.classList.add("hidden");
        app.classList.remove("hidden");
    } else {
        loginPage.classList.remove("hidden");
        app.classList.add("hidden");
    }
};


// ======================================
// KHỞI ĐỘNG BBB11
// ======================================

document.addEventListener("DOMContentLoaded", async function () {

    try {
        await window.kiemTraDangNhap();
    } catch (error) {
        console.error("Lỗi khởi động BBB11:", error);
    }

});




function locHienThiNghiQuyetBBB11() {
    const danhSach = typeof danhSachNghiQuyetBBB11 !== "undefined"
        ? danhSachNghiQuyetBBB11
        : [];

    const namChon = document.getElementById("locNamNQ")?.value || "Tất cả";
    const chuDeChon = document.getElementById("locChuDeNQ")?.value || "Tất cả";
    const noiHienThi = document.getElementById("resolutionList");

    if (!noiHienThi) return;

    function layNam(item) {
        const match = String(item.date || "").match(
            /\d{2}\/\d{2}\/(\d{4})/
        );
        return match ? match[1] : "Chưa xác minh";
    }

    function layChuDe(item) {
        const text = (
            (item.title || "") + " " +
            (item.description || "")
        ).toLowerCase();

        if (/765|1657|1659|huấn luyện|đào tạo/.test(text))
            return "Huấn luyện, giáo dục và đào tạo";
        if (/1652|1656|3488|57-nq\/tw|khoa học|kỹ thuật|công nghệ|chuyển đổi số/.test(text))
            return "Khoa học, kỹ thuật và công nghệ";
        if (/1658|1661|hậu cần|tài chính/.test(text))
            return "Hậu cần, tài chính";
        if (/847|676|1161|76\/ct-bqp|bộ đội cụ hồ|tư tưởng|kỷ luật/.test(text))
            return "Chính trị, tư tưởng và kỷ luật";
        if (/29-nq\/tw|30-nq\/tw|31-nq\/tw|đại hội.*xiii|xây dựng đảng|hệ thống chính trị/.test(text))
            return "Xây dựng Đảng và hệ thống chính trị";
        if (/05-nq\/tw|44-nq\/tw|quốc phòng|bảo vệ tổ quốc|quân sự/.test(text))
            return "Quân sự, quốc phòng và bảo vệ Tổ quốc";

        return "Văn bản khác, đang xác minh";
    }

    const daGap = new Set();

    const ketQua = danhSach.filter(item => {
        const khoa = (item.title || "").trim().toLowerCase();

        if (!khoa || daGap.has(khoa)) return false;
        daGap.add(khoa);

        return (namChon === "Tất cả" || layNam(item) === namChon) &&
            (chuDeChon === "Tất cả" || layChuDe(item) === chuDeChon);
    });

    document.getElementById("demNghiQuyetBBB11").textContent =
        "Có " + ketQua.length + " tài liệu phù hợp.";

    noiHienThi.innerHTML = ketQua.map((item, index) => `
        <div class="list-item">
            <h3>${index + 1}. ${escapeHTML(item.title || "Chưa có tiêu đề")}</h3>
            <p><b>Năm ban hành:</b> ${escapeHTML(layNam(item))}</p>
            <p><b>Phân loại:</b> ${escapeHTML(layChuDe(item))}</p>
            <p>${escapeHTML(item.description || "")}</p>
            ${item.url ? `
                <a href="${escapeHTML(item.url)}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="action-button"
                   style="display:inline-block;text-decoration:none">
                    📖 XEM TÀI LIỆU
                </a>
            ` : "<p>Chưa có đường dẫn tài liệu.</p>"}
        </div>
    `).join("") || "<p>Không có tài liệu phù hợp.</p>";
}


// =============================================
// KHO HỌC TẬP NGHỊ QUYẾT BBB11
// =============================================

const danhSachNghiQuyetBBB11 = [
 {
    title: "Chỉ thị số 676-CT/QUTW về tăng cường lãnh đạo, chỉ đạo phát huy giá trị văn hóa Bộ đội Cụ Hồ thời kỳ mới",
    date: "20/06/2026",
    agency: "Ban Thường vụ Quân ủy Trung ương",
    description: "Tăng cường lãnh đạo, chỉ đạo phát huy giá trị văn hóa Bộ đội Cụ Hồ trong thời kỳ mới.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Giữ gìn và phát huy giá trị văn hóa Bộ đội Cụ Hồ.
    - Tăng cường giáo dục chính trị, tư tưởng cho cán bộ, chiến sĩ.
    - Xây dựng phẩm chất đạo đức, lối sống trong sáng.
    - Phát huy tinh thần trách nhiệm, ý chí tự lực, tự cường.
    - Xây dựng môi trường văn hóa quân sự lành mạnh.
    - Gắn phát huy phẩm chất Bộ đội Cụ Hồ với thực hiện nhiệm vụ.
    - Kiên quyết đấu tranh với những biểu hiện suy thoái về đạo đức, lối sống.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/Chi-thi-676%20QUTW.pdf"
  },
  {
    title: "Chỉ thị số 899-CT/QUTW về đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong Đảng bộ Quân đội và toàn quân",
    date: "",
    agency: "Ban Thường vụ Quân ủy Trung ương",
    description: "Đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong Đảng bộ Quân đội và toàn quân.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Tăng cường lãnh đạo, chỉ đạo việc học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh.
    - Phát huy phẩm chất, giá trị văn hóa Bộ đội Cụ Hồ thời kỳ mới.
    - Nêu cao trách nhiệm nêu gương của cán bộ, đảng viên, nhất là cán bộ chủ trì.
    - Đổi mới công tác tuyên truyền, giáo dục; ứng dụng công nghệ số và trí tuệ nhân tạo trong xây dựng học liệu số.
    - Tăng cường kiểm tra, giám sát việc thực hiện nhiệm vụ chính trị.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/899.pdf"
},

{
    title: "Nghị quyết số 18-NQ/TW về xây dựng xã hội kỷ cương, an toàn, văn minh, hài hòa, phát triển",
    date: "28/07/2026",
    agency: "Ban Chấp hành Trung ương Đảng",
    description: "Xây dựng xã hội kỷ cương, an toàn, văn minh, hài hòa, phát triển; lấy con người làm trung tâm, bảo đảm cuộc sống an toàn, hạnh phúc và phát triển toàn diện cho Nhân dân.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Nâng cao nhận thức và trách nhiệm của cả hệ thống chính trị, các tổ chức và toàn dân trong xây dựng xã hội kỷ cương, an toàn, văn minh.
    - Hoàn thiện hệ thống pháp luật, tăng cường kỷ luật, kỷ cương và nâng cao ý thức chấp hành pháp luật.
    - Chủ động phòng ngừa, đấu tranh với tội phạm, tệ nạn xã hội và các hành vi vi phạm pháp luật.
    - Bảo đảm an ninh con người, trật tự, an toàn xã hội và môi trường sống lành mạnh.
    - Phát triển kinh tế gắn với tiến bộ, công bằng xã hội, bảo vệ môi trường và nâng cao chất lượng cuộc sống.
    - Nâng cao chất lượng giáo dục, y tế, việc làm, an sinh xã hội và đời sống văn hóa của Nhân dân.
    - Phát huy vai trò của gia đình, cộng đồng và các tổ chức xã hội trong xây dựng nếp sống văn minh.
    - Tăng cường ứng dụng khoa học, công nghệ và chuyển đổi số trong quản lý xã hội.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/NQ%2018.pdf"
},

{
    title: "Nghị quyết số 19-NQ/TW ngày 28/07/2026 về đổi mới mô hình phát triển Việt Nam",
    date: "28/07/2026",
    agency: "Ban Chấp hành Trung ương Đảng",
    description: "Đổi mới toàn diện mô hình phát triển Việt Nam, nâng cao năng suất, chất lượng, hiệu quả và sức cạnh tranh của nền kinh tế; phát huy nguồn lực con người, khoa học, công nghệ, đổi mới sáng tạo và bảo đảm phát triển nhanh, bền vững.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Đổi mới tư duy và mô hình phát triển đất nước, hướng tới mục tiêu Việt Nam trở thành quốc gia phát triển, có thu nhập cao vào năm 2045.
    - Lấy con người làm trung tâm, chủ thể, mục tiêu và động lực của sự phát triển.
    - Phát triển kinh tế gắn với tiến bộ, công bằng xã hội, bảo vệ môi trường và bảo đảm an sinh xã hội.
    - Đẩy mạnh khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số, nâng cao năng suất lao động.
    - Phát huy văn hóa, con người Việt Nam và khát vọng cống hiến, tự lực, tự cường dân tộc.
    - Nâng cao năng lực tự chủ chiến lược, sức cạnh tranh và khả năng thích ứng của nền kinh tế.
    - Đổi mới quản trị quốc gia theo hướng kiến tạo, hiện đại, hiệu lực và hiệu quả.
    - Kết hợp chặt chẽ phát triển kinh tế - xã hội với bảo đảm quốc phòng, an ninh và bảo vệ Tổ quốc.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/NQ%2019.pdf"
},

{
    title: "Nghị quyết số 20-NQ/TW về xây dựng và phát triển Việt Nam trở thành quốc gia biển mạnh",
    date: "28/07/2026",
    agency: "Ban Chấp hành Trung ương Đảng",
    description: "Phát huy tiềm năng, lợi thế của biển; phát triển kinh tế biển bền vững gắn với bảo vệ môi trường, bảo đảm quốc phòng, an ninh và chủ quyền biển, đảo của Tổ quốc.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Nâng cao nhận thức về vị trí, vai trò và tầm quan trọng chiến lược của biển đối với sự nghiệp xây dựng và bảo vệ Tổ quốc.
    - Phát triển kinh tế biển theo hướng xanh, bền vững, hiện đại, có năng suất và sức cạnh tranh cao.
    - Phát triển các ngành kinh tế biển trọng điểm, nâng cao hiệu quả khai thác tài nguyên và tiềm năng biển, đảo.
    - Đẩy mạnh khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số trong quản lý, khai thác và phát triển kinh tế biển.
    - Tăng cường bảo vệ môi trường biển, phục hồi hệ sinh thái, bảo tồn đa dạng sinh học và chủ động ứng phó với biến đổi khí hậu.
    - Phát triển kết cấu hạ tầng ven biển, cảng biển, vận tải biển và tăng cường kết nối các vùng kinh tế.
    - Kết hợp chặt chẽ phát triển kinh tế biển với củng cố quốc phòng, an ninh và bảo vệ vững chắc chủ quyền biển, đảo.
    - Nâng cao đời sống vật chất, tinh thần của Nhân dân vùng biển, đảo; xây dựng cộng đồng ven biển phát triển bền vững.
    - Mở rộng hợp tác quốc tế về biển trên cơ sở tôn trọng luật pháp quốc tế, bảo vệ lợi ích quốc gia, dân tộc.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/NQ%2020.pdf"
},

{
    title: "Nghị quyết số 21-NQ/TW về quan điểm, định hướng sửa đổi Luật Đất đai và các luật có liên quan",
    date: "28/07/2026",
    agency: "Ban Chấp hành Trung ương Đảng",
    description: "Tiếp tục hoàn thiện thể chế, chính sách pháp luật về đất đai theo hướng đồng bộ, minh bạch, khả thi; khơi thông nguồn lực đất đai phục vụ phát triển kinh tế - xã hội, bảo đảm quyền và lợi ích hợp pháp của người sử dụng đất.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Hoàn thiện hệ thống pháp luật về đất đai, bảo đảm đồng bộ với các luật có liên quan.
    - Tháo gỡ những khó khăn, vướng mắc trong quy hoạch, kế hoạch sử dụng đất và quản lý đất đai.
    - Đổi mới cơ chế thu hồi đất, bồi thường, hỗ trợ, tái định cư, bảo đảm quyền và lợi ích hợp pháp của người dân.
    - Hoàn thiện cơ chế giao đất, cho thuê đất, chuyển mục đích sử dụng đất và đấu giá quyền sử dụng đất.
    - Đổi mới chính sách tài chính đất đai, định giá đất theo nguyên tắc công khai, minh bạch và phù hợp với thực tiễn.
    - Nâng cao hiệu lực, hiệu quả quản lý nhà nước; tăng cường thanh tra, kiểm tra và phòng, chống tham nhũng, lãng phí, tiêu cực trong quản lý đất đai.
    - Xây dựng cơ sở dữ liệu đất đai đồng bộ, đẩy mạnh chuyển đổi số và cải cách thủ tục hành chính.
    - Khơi thông nguồn lực đất đai cho phát triển nhanh, bền vững, đồng thời bảo vệ môi trường và bảo đảm quốc phòng, an ninh.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/NQ%2021.pdf"
},

{
    title: "Nghị quyết số 22-NQ/TW về Chiến lược An ninh quốc gia",
    date: "28/07/2026",
    agency: "Ban Chấp hành Trung ương Đảng",
    description: "Tăng cường bảo vệ an ninh quốc gia trong tình hình mới; chủ động nhận diện, phòng ngừa và xử lý các nguy cơ, thách thức an ninh truyền thống và phi truyền thống; bảo vệ lợi ích quốc gia, dân tộc và giữ vững môi trường hòa bình, ổn định để phát triển đất nước.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Nâng cao nhận thức, trách nhiệm của cấp ủy, tổ chức đảng, cán bộ, đảng viên và Nhân dân về nhiệm vụ bảo vệ an ninh quốc gia.
    - Chủ động nghiên cứu, dự báo tình hình, nhận diện sớm các nguy cơ, thách thức đối với an ninh quốc gia.
    - Kết hợp chặt chẽ phát triển kinh tế, văn hóa, xã hội với bảo đảm quốc phòng, an ninh.
    - Củng cố thế trận an ninh nhân dân gắn với thế trận quốc phòng toàn dân và thế trận lòng dân vững chắc.
    - Nâng cao hiệu quả phòng ngừa, phát hiện, đấu tranh với các hành vi xâm phạm an ninh quốc gia và trật tự, an toàn xã hội.
    - Tăng cường bảo vệ an ninh chính trị nội bộ, an ninh kinh tế, an ninh mạng, an ninh dữ liệu và các lĩnh vực trọng yếu.
    - Chủ động ứng phó với các thách thức an ninh phi truyền thống, bảo đảm an toàn cho người dân và hoạt động phát triển đất nước.
    - Nâng cao năng lực phối hợp giữa các cơ quan, lực lượng chức năng; đẩy mạnh ứng dụng khoa học, công nghệ trong bảo vệ an ninh quốc gia.
    - Mở rộng hợp tác quốc tế về an ninh trên cơ sở bảo đảm độc lập, chủ quyền, lợi ích quốc gia, dân tộc.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/NQ%2022.pdf"
},

{
    title: "Nghị quyết số 23-NQ/TW về công tác người Việt Nam ở nước ngoài",
    date: "02/08/2026",
    agency: "Bộ Chính trị",
    description: "Tiếp tục đổi mới, nâng cao hiệu quả công tác người Việt Nam ở nước ngoài; phát huy nguồn lực, trí tuệ và vai trò của cộng đồng người Việt Nam ở nước ngoài trong xây dựng, phát triển và bảo vệ Tổ quốc.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Nâng cao nhận thức và tăng cường sự lãnh đạo của Đảng đối với công tác người Việt Nam ở nước ngoài.
    - Xây dựng cộng đồng người Việt Nam ở nước ngoài đoàn kết, phát triển, gắn bó với quê hương, đất nước.
    - Phát huy tiềm năng, trí tuệ, nguồn lực của người Việt Nam ở nước ngoài phục vụ phát triển đất nước.
    - Giữ gìn tiếng Việt, bản sắc văn hóa dân tộc và truyền thống đoàn kết dân tộc.
    - Hoàn thiện cơ chế, chính sách và tăng cường kết nối cộng đồng người Việt Nam ở nước ngoài.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/Nghi%20quyet%20So%2023%20.pdf"
},
{
    title: "Nghị quyết số 24-NQ/TW về phát huy tính tiên phong, gương mẫu, tinh thần đổi mới, dám nghĩ, dám làm, dám chịu trách nhiệm của đội ngũ cán bộ, đảng viên trong kỷ nguyên mới",
    date: "22/08/2026",
    agency: "Bộ Chính trị",
    description: "Phát huy tính tiên phong, gương mẫu, tinh thần đổi mới, dám nghĩ, dám làm, dám chịu trách nhiệm vì lợi ích chung của đội ngũ cán bộ, đảng viên trong kỷ nguyên mới.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Nâng cao nhận thức và trách nhiệm của cấp ủy, tổ chức đảng, cán bộ, đảng viên về tinh thần tiên phong, gương mẫu và đổi mới sáng tạo.
    - Khắc phục tình trạng e ngại, sợ sai, né tránh, đùn đẩy trách nhiệm trong thực hiện nhiệm vụ.
    - Hoàn thiện cơ chế, chính sách nhằm khuyến khích, trọng dụng và bảo vệ cán bộ năng động, sáng tạo vì lợi ích chung.
    - Tăng cường kiểm soát quyền lực, quản trị rủi ro, bảo đảm công khai, minh bạch và trách nhiệm giải trình.
    - Đánh giá cán bộ dựa trên kết quả thực chất, hiệu quả công việc và khả năng giải quyết những vấn đề khó khăn.
    - Phát huy vai trò nêu gương của người đứng đầu, xây dựng đội ngũ cán bộ có bản lĩnh, năng lực và tinh thần trách nhiệm.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/nq24.pdf"
},
{
    title: "Nghị quyết số 25-NQ/TW về Chiến lược công tác tư tưởng trong bối cảnh mới",
    date: "22/08/2026",
    agency: "Bộ Chính trị",
    description: "Đổi mới và nâng cao chất lượng, hiệu quả công tác tư tưởng; củng cố nền tảng tư tưởng, nâng cao năng lực định hướng nhận thức và đáp ứng yêu cầu công tác tư tưởng trong bối cảnh mới.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Nâng cao nhận thức, trách nhiệm của cấp ủy, tổ chức đảng và cán bộ, đảng viên về vai trò của công tác tư tưởng.
    - Đổi mới nội dung, phương thức công tác tư tưởng phù hợp với tình hình mới.
    - Chủ động nắm bắt tình hình tư tưởng, dư luận xã hội và định hướng thông tin.
    - Nâng cao hiệu quả tuyên truyền, giáo dục chính trị, tư tưởng trong môi trường số.
    - Tăng cường đấu tranh phản bác thông tin sai lệch, góp phần bảo vệ nền tảng tư tưởng của Đảng.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/Nghi%20quyet%20So%2025.pdf"
},

{
    title: "Nghị quyết số 26-NQ/TW về phát triển du lịch Việt Nam trở thành ngành kinh tế mũi nhọn trong kỷ nguyên mới",
    date: "22/08/2026",
    agency: "Bộ Chính trị",
    description: "Phát triển du lịch Việt Nam trở thành ngành kinh tế mũi nhọn, tạo động lực tăng trưởng mới, nâng cao chất lượng dịch vụ, sức cạnh tranh và quảng bá hình ảnh đất nước.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Nâng cao nhận thức về vị trí, vai trò của du lịch trong phát triển kinh tế - xã hội.
    - Phát triển du lịch theo hướng chuyên nghiệp, hiện đại, bền vững và có sức cạnh tranh quốc tế.
    - Đổi mới sản phẩm du lịch, nâng cao chất lượng dịch vụ và trải nghiệm của du khách.
    - Đẩy mạnh ứng dụng khoa học, công nghệ, chuyển đổi số và chuyển đổi xanh trong lĩnh vực du lịch.
    - Tăng cường liên kết vùng, liên kết ngành và huy động hiệu quả các nguồn lực phát triển du lịch.
    - Bảo tồn, phát huy giá trị văn hóa, di sản và tài nguyên thiên nhiên gắn với phát triển du lịch.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/nq26.pdf"
},

{
    title: "Nghị quyết số 27-NQ/TW về phát triển các vùng và tổ chức không gian phát triển quốc gia trong giai đoạn mới",
    date: "28/08/2026",
    agency: "Bộ Chính trị",
    description: "Phát triển các vùng kinh tế - xã hội đồng bộ, tăng cường liên kết vùng, phát huy tiềm năng và lợi thế từng địa phương, tổ chức không gian phát triển quốc gia hiệu quả, bền vững.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Nâng cao nhận thức về vai trò của liên kết vùng và tổ chức không gian phát triển quốc gia.
    - Phát huy tiềm năng, lợi thế của từng vùng kinh tế - xã hội và địa phương.
    - Phát triển kết cấu hạ tầng kinh tế - xã hội hiện đại, đồng bộ, tăng cường kết nối liên vùng.
    - Thúc đẩy khoa học, công nghệ, đổi mới sáng tạo, chuyển đổi số và chuyển đổi xanh.
    - Kết hợp chặt chẽ phát triển kinh tế - xã hội với bảo đảm quốc phòng, an ninh và bảo vệ môi trường.
    - Nâng cao hiệu quả phối hợp giữa các địa phương, huy động và sử dụng hiệu quả các nguồn lực phát triển.
    - Tăng cường kiểm tra, giám sát và trách nhiệm của các cấp trong tổ chức thực hiện nghị quyết.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/nq27.pdf"
},

{
    title: "Nghị quyết số 29-NQ/TW về tiếp tục đổi mới, hoàn thiện phương thức lãnh đạo, cầm quyền của Đảng trong kỷ nguyên mới",
    date: "15/10/2026",
    agency: "Ban Chấp hành Trung ương Đảng",
    description: "Tiếp tục đổi mới phương thức lãnh đạo, cầm quyền của Đảng theo hướng khoa học, dân chủ, pháp quyền và hiện đại; nâng cao hiệu lực, hiệu quả hoạt động của hệ thống chính trị.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Đổi mới tư duy, thống nhất nhận thức và nâng cao hiệu quả phương thức lãnh đạo, cầm quyền của Đảng.
    - Nâng cao chất lượng hoạch định chủ trương, ban hành nghị quyết và tổ chức thực hiện.
    - Phân định rõ chức năng, nhiệm vụ, thẩm quyền và trách nhiệm của từng tổ chức, cá nhân.
    - Đổi mới công tác tuyên truyền, giáo dục chính trị, tư tưởng; phát huy dân chủ và quyền làm chủ của Nhân dân.
    - Tăng cường kiểm tra, giám sát, kiểm soát quyền lực; phòng, chống tham nhũng, lãng phí và tiêu cực.
    - Phát huy vai trò tiên phong, gương mẫu, trách nhiệm nêu gương của cán bộ, đảng viên.
    - Đẩy mạnh cải cách hành chính trong Đảng, chuyển đổi số và ứng dụng dữ liệu trong công tác lãnh đạo, điều hành.
    - Nâng cao chất lượng đội ngũ cán bộ, xây dựng hệ thống chính trị tinh gọn, hoạt động hiệu năng, hiệu lực, hiệu quả.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/nq29.pdf"
},

{
    title: "Nghị quyết số 30-NQ/TW về tiếp tục xây dựng đội ngũ cán bộ các cấp và đổi mới căn bản, toàn diện công tác cán bộ đáp ứng yêu cầu phát triển đất nước trong kỷ nguyên mới",
    date: "15/10/2026",
    agency: "Ban Chấp hành Trung ương Đảng",
    description: "Tiếp tục xây dựng đội ngũ cán bộ các cấp có phẩm chất, năng lực, uy tín; đổi mới căn bản, toàn diện công tác cán bộ, đáp ứng yêu cầu phát triển đất nước trong kỷ nguyên mới.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Nâng cao nhận thức, trách nhiệm của cấp ủy, tổ chức đảng và người đứng đầu về vị trí, vai trò then chốt của công tác cán bộ.
    - Xây dựng đội ngũ cán bộ có bản lĩnh chính trị vững vàng, đạo đức cách mạng, năng lực chuyên môn và tinh thần phụng sự Tổ quốc, phục vụ Nhân dân.
    - Đổi mới công tác tuyển chọn, quy hoạch, đào tạo, bồi dưỡng, luân chuyển, bố trí và sử dụng cán bộ.
    - Đánh giá cán bộ thực chất, khách quan, dựa trên phẩm chất, năng lực, kết quả công việc, hiệu quả thực hiện nhiệm vụ và uy tín.
    - Phát hiện, thu hút, trọng dụng nhân tài; khuyến khích cán bộ đổi mới, sáng tạo, dám nghĩ, dám làm và dám chịu trách nhiệm vì lợi ích chung.
    - Tăng cường kiểm soát quyền lực, kiểm tra, giám sát; phòng, chống tham nhũng, lãng phí, tiêu cực trong công tác cán bộ.
    - Đẩy mạnh chuyển đổi số, chuẩn hóa và quản lý dữ liệu cán bộ, nâng cao hiệu quả quản trị đội ngũ.
    - Kịp thời thay thế cán bộ không đáp ứng yêu cầu nhiệm vụ; xây dựng đội ngũ kế cận có chất lượng, bảo đảm tính kế thừa và phát triển.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/nq30.pdf"
},

{
    title: "Nghị quyết số 31-NQ/TW về tăng cường xây dựng, chỉnh đốn Đảng và hệ thống chính trị trong sạch, vững mạnh toàn diện, đáp ứng yêu cầu phát triển của đất nước trong kỷ nguyên mới",
    date: "15/10/2026",
    agency: "Ban Chấp hành Trung ương Đảng",
    description: "Tăng cường xây dựng, chỉnh đốn Đảng và hệ thống chính trị trong sạch, vững mạnh toàn diện; nâng cao năng lực lãnh đạo, sức chiến đấu và hiệu quả hoạt động, đáp ứng yêu cầu phát triển đất nước trong kỷ nguyên mới.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Nâng cao năng lực tự đổi mới, tự chỉnh đốn và tự hoàn thiện của Đảng.
    - Tăng cường xây dựng Đảng về chính trị, tư tưởng, đạo đức, tổ chức và cán bộ.
    - Nâng cao chất lượng tổ chức cơ sở đảng, sinh hoạt chi bộ và chất lượng đội ngũ đảng viên.
    - Đổi mới phương thức lãnh đạo, nâng cao chất lượng ban hành chủ trương và hiệu quả tổ chức thực hiện.
    - Hoàn thiện cơ chế phân công, phân cấp, phân quyền gắn với kiểm soát quyền lực và trách nhiệm giải trình.
    - Đẩy mạnh phòng, chống tham nhũng, lãng phí, tiêu cực; chủ động phát hiện và xử lý vi phạm từ sớm.
    - Xây dựng đội ngũ cán bộ có bản lĩnh chính trị, đạo đức trong sáng, năng lực thực tiễn và tinh thần trách nhiệm.
    - Phát huy vai trò nêu gương của cán bộ, đảng viên; thực hiện tự phê bình, phê bình và khắc phục khuyết điểm thực chất.
    - Đẩy mạnh chuyển đổi số, ứng dụng khoa học và công nghệ trong công tác xây dựng Đảng và quản lý hệ thống chính trị.
    - Lấy hiệu quả công việc, chất lượng phục vụ Nhân dân và niềm tin của Nhân dân làm thước đo quan trọng.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/nq31.pdf"
},

{
    title: "Nghị quyết số 105/NQ-CP về tiếp tục xây dựng, hoàn thiện tổ chức bộ máy của hệ thống chính trị trong thời gian tới",
    date: "08/04/2026",
    agency: "Chính phủ",
    description: "Ban hành Chương trình hành động của Chính phủ thực hiện Kết luận số 210-KL/TW ngày 12/11/2025 về tiếp tục xây dựng, hoàn thiện tổ chức bộ máy của hệ thống chính trị.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Tiếp tục rà soát, sắp xếp tổ chức bộ máy theo hướng tinh gọn, hoạt động hiệu năng, hiệu lực, hiệu quả.
    - Hoàn thiện chức năng, nhiệm vụ, quyền hạn của các cơ quan, đơn vị; khắc phục tình trạng chồng chéo hoặc bỏ sót nhiệm vụ.
    - Đẩy mạnh phân cấp, phân quyền gắn với trách nhiệm của người đứng đầu và tăng cường kiểm tra, giám sát.
    - Tiếp tục sắp xếp các cơ quan, đơn vị sự nghiệp công lập và tổ chức bên trong phù hợp với yêu cầu thực tiễn.
    - Cải cách thủ tục hành chính, đẩy mạnh chuyển đổi số và nâng cao chất lượng phục vụ Nhân dân.
    - Bố trí, quản lý và sử dụng hiệu quả nguồn lực, tài sản công và cơ sở vật chất.
    - Tăng cường phối hợp giữa các bộ, ngành, địa phương trong tổ chức thực hiện.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/nq105%20(1).pdf"
},

{
    title: "Nghị định số 244/2026/NĐ-CP quy định chi tiết việc phát ngôn và cung cấp thông tin cho báo chí của các cơ quan hành chính nhà nước",
    date: "26/06/2026",
    agency: "Chính phủ",
    description: "Quy định về người phát ngôn, hình thức phát ngôn, chế độ cung cấp thông tin cho báo chí và trách nhiệm của các cơ quan hành chính nhà nước trong việc cung cấp thông tin chính xác, kịp thời, công khai.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Nắm vững quy định về người phát ngôn và trách nhiệm cung cấp thông tin cho báo chí của cơ quan hành chính nhà nước.
    - Thực hiện đúng các hình thức phát ngôn, gồm tổ chức họp báo, đăng tải thông tin trên các kênh chính thức, trả lời phỏng vấn, gửi thông cáo báo chí và cung cấp thông tin bằng văn bản.
    - Bảo đảm cung cấp thông tin chính xác, kịp thời, đầy đủ và đúng thẩm quyền.
    - Thực hiện nghiêm chế độ cung cấp thông tin định kỳ và phát ngôn trong các trường hợp đột xuất, bất thường.
    - Chủ động phối hợp giữa các cơ quan, đơn vị trong xử lý thông tin liên quan đến nhiều lĩnh vực hoặc địa phương.
    - Khi phát hiện thông tin báo chí sai sự thật thuộc lĩnh vực quản lý, thực hiện phản hồi bằng văn bản, nêu rõ căn cứ và đề nghị cải chính theo quy định.
    - Nâng cao trách nhiệm của người phát ngôn, người được ủy quyền phát ngôn và các đơn vị liên quan.
    - Bảo đảm việc cung cấp thông tin tuân thủ quy định pháp luật, góp phần nâng cao tính minh bạch và hiệu quả quản lý nhà nước.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/244nq.pdf"
},

   {
    title: "Chỉ thị số 1161-CT/QUTW về tăng cường lãnh đạo, chỉ đạo công tác quản lý tư tưởng, chấp hành kỷ luật, pháp luật trong toàn quân",
    date: "03/11/2026",
    agency: "Ban Thường vụ Quân ủy Trung ương",
    description: "Tăng cường công tác quản lý tư tưởng, chấp hành kỷ luật, pháp luật trong toàn quân.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Tăng cường sự lãnh đạo, chỉ đạo của cấp ủy, chỉ huy các cấp.
    - Chủ động nắm bắt và quản lý tình hình tư tưởng bộ đội.
    - Kịp thời định hướng tư tưởng và giải quyết các vấn đề phát sinh.
    - Nâng cao ý thức chấp hành pháp luật Nhà nước, kỷ luật Quân đội.
    - Phát huy vai trò, trách nhiệm của cán bộ chủ trì.
    - Tăng cường xây dựng chính quy, duy trì nghiêm kỷ luật.
    - Chủ động phòng ngừa vi phạm và bảo đảm an toàn trong đơn vị.
    - Xây dựng cơ quan, đơn vị vững mạnh toàn diện.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/d3.%20Nq%201161.pdf"
  },
   
  {
    title: "Chỉ thị số 76/CT-BQP về tăng cường công tác giáo dục chính trị, quản lý tư tưởng, duy trì kỷ luật và bảo đảm an toàn trong Quân đội nhân dân Việt Nam",
    date: "28/04/2026",
    agency: "Bộ trưởng Bộ Quốc phòng",
    description: "Tăng cường giáo dục chính trị, quản lý tư tưởng, duy trì kỷ luật và bảo đảm an toàn trong toàn quân.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Nâng cao chất lượng công tác giáo dục chính trị.
    - Tăng cường quản lý và định hướng tư tưởng bộ đội.
    - Duy trì nghiêm nền nếp chính quy, chấp hành kỷ luật.
    - Nâng cao ý thức chấp hành pháp luật Nhà nước.
    - Phát huy trách nhiệm của cấp ủy, chỉ huy và cán bộ quản lý.
    - Chủ động phát hiện, ngăn ngừa các nguy cơ mất an toàn.
    - Tăng cường kiểm tra, giám sát việc thực hiện nhiệm vụ.
    - Xây dựng đơn vị vững mạnh toàn diện, an toàn.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/NQ%20%20CT%2076_c.pdf"
 },

  {
 
  
    title: "Nghị quyết số 847-NQ/QUTW về phát huy phẩm chất Bộ đội Cụ Hồ",
    date: "28/12/2021",
    agency: "Quân ủy Trung ương",
    description: "Phát huy phẩm chất cao đẹp Bộ đội Cụ Hồ, kiên quyết chống chủ nghĩa cá nhân trong tình hình mới.",
    content: `
    NỘI DUNG HỌC TẬP:

    - Giữ gìn và phát huy phẩm chất Bộ đội Cụ Hồ.
    - Tuyệt đối trung thành với Đảng, Tổ quốc và Nhân dân.
    - Nêu cao tinh thần trách nhiệm trong thực hiện nhiệm vụ.
    - Kiên quyết đấu tranh chống chủ nghĩa cá nhân.
    - Xây dựng đoàn kết nội bộ, chấp hành nghiêm kỷ luật.
    - Tích cực tu dưỡng, rèn luyện đạo đức, lối sống.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/NQ%20847.pdf"
  },
  

{
    title: "Chỉ thị số 07-CT/TW",
    date: "13/07/2026",
    agency: "Bộ Chính trị",
    description: "Về đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong giai đoạn phát triển mới.",
    content: `
NỘI DUNG HỌC TẬP:

1. Nhận thức sâu sắc giá trị tư tưởng, đạo đức, phương pháp và phong cách Hồ Chí Minh.

2. Chuyển mạnh từ học tập và làm theo sang học tập và thực hành, gắn với chức trách, nhiệm vụ của từng cán bộ, đảng viên và quân nhân.

3. Rèn luyện đạo đức cách mạng, nâng cao tinh thần trách nhiệm, ý thức nêu gương và thực hiện nói đi đôi với làm.

4. Vận dụng phương pháp Hồ Chí Minh vào thực tiễn công tác; phát huy tính chủ động, sáng tạo, dám nghĩ, dám làm, dám chịu trách nhiệm.

5. Kiên quyết khắc phục bệnh hình thức, giáo điều, né tránh trách nhiệm; lấy kết quả thực hiện nhiệm vụ làm thước đo.

6. Chủ động đấu tranh với các quan điểm sai trái, bảo vệ nền tảng tư tưởng của Đảng và nâng cao cảnh giác trước thông tin xấu độc trên không gian mạng.

YÊU CẦU THỰC HIỆN:

Mỗi cán bộ, chiến sĩ liên hệ nội dung Chỉ thị với chức trách, nhiệm vụ được giao; xây dựng kế hoạch tu dưỡng, rèn luyện và thực hành bằng những việc làm cụ thể, thiết thực.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/chi-thi07.pdf"
},

    {
        title: "Thông tư 177/2026/TT-BQP",
        date: "29/10/2026",
        agency: "Bộ Quốc phòng",
        description: "Quy định về giao dịch điện tử thuộc lĩnh vực bảo hiểm xã hội trong Bộ Quốc phòng.",
        content: `
NỘI DUNG HỌC TẬP:

1. Phạm vi điều chỉnh: Giao dịch điện tử thuộc lĩnh vực bảo hiểm xã hội trong Bộ Quốc phòng.

2. Đối tượng áp dụng: Người lao động, thân nhân người lao động và các cơ quan, đơn vị, doanh nghiệp có liên quan theo quy định.

3. Thực hiện giao dịch điện tử trong việc tạo lập, quản lý, sử dụng sổ bảo hiểm xã hội và giải quyết các chế độ bảo hiểm xã hội.

4. Bảo đảm việc xác thực, quản lý, lưu trữ và xử lý hồ sơ điện tử theo quy định.

5. Chấp hành các yêu cầu về an toàn thông tin, bảo vệ bí mật quân sự và bí mật nhà nước.

Thông tư gồm 4 chương, 15 điều.
        `,
        url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/177%20BQP..pdf"
    },
    {
        title: "Thông tư 176/2026/TT-BQP",
        date: "29/10/2026",
        agency: "Bộ Quốc phòng",
        description: "Sửa đổi, bổ sung một số điều về chế độ trợ cấp một lần khi thôi phục vụ trong Quân đội đối với sĩ quan, quân nhân chuyên nghiệp, công nhân và viên chức quốc phòng.",
        content: `
NỘI DUNG HỌC TẬP:

1. Nắm những nội dung sửa đổi, bổ sung liên quan đến chế độ, chính sách đối với sĩ quan thôi phục vụ tại ngũ.

2. Tìm hiểu quy định về tiền lương và thời gian công tác để tính hưởng chế độ.

3. Nắm nguyên tắc xác định thời gian công tác có đóng bảo hiểm xã hội bắt buộc và thời gian được tính quy đổi theo quy định.

4. Tìm hiểu cách tính các khoản trợ cấp theo từng trường hợp được văn bản quy định.

5. Nâng cao trách nhiệm trong việc thực hiện, hướng dẫn và giải quyết chế độ, chính sách đúng quy định.

Thông tư gồm 3 chương, 20 điều.
        `,
        url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/176%20-%20BQP..pdf"
    },
    {
        title: "Thông tư 173/2026/TT-BQP",
        date: "28/10/2026",
        agency: "Bộ Quốc phòng",
        description: "Sửa đổi, bổ sung một số quy định về tính tuổi quân; tuyển chọn, tuyển dụng; tuyển chọn và gọi công dân nhập ngũ; quản lý quân nhân và quân nhân dự bị.",
        content: `
NỘI DUNG HỌC TẬP:

1. Nắm các nội dung sửa đổi về xác nhận tuổi quân và giấy tờ liên quan đến thời gian phục vụ trong Quân đội.

2. Tìm hiểu những nội dung sửa đổi về tuyển chọn, tuyển dụng quân nhân chuyên nghiệp, công nhân và viên chức quốc phòng.

3. Nắm các quy định sửa đổi về tuyển chọn và gọi công dân nhập ngũ, trách nhiệm phối hợp giữa các cơ quan, đơn vị và địa phương.

4. Tìm hiểu các nội dung liên quan đến cấp, quản lý, sử dụng giấy chứng minh, thẻ; phong, thăng, giáng cấp bậc và thực hiện xuất ngũ.

5. Nắm những nội dung sửa đổi về hình thức, nội dung và thời gian sinh hoạt của quân nhân dự bị.

Thông tư gồm 8 chương, 28 điều.
        `,
        url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/173-BQP.%20...pdf"
    },
    {
        title: "Thông tư 166/2026/TT-BQP",
        date: "19/10/2026",
        agency: "Bộ Quốc phòng",
        description: "Hướng dẫn, quản lý thu, chi bảo hiểm xã hội, bảo hiểm thất nghiệp và bảo hiểm y tế trong Bộ Quốc phòng.",
        content: `
NỘI DUNG HỌC TẬP:

1. Nắm phạm vi điều chỉnh và các đối tượng áp dụng trong công tác quản lý thu, chi bảo hiểm xã hội, bảo hiểm thất nghiệp và bảo hiểm y tế.

2. Tìm hiểu quy định về mức đóng, phương thức đóng, trách nhiệm đóng, truy thu, truy đóng và hoàn trả.

3. Nắm quy định về lập và chấp hành dự toán thu, chi các quỹ bảo hiểm.

4. Tìm hiểu công tác kế toán, quyết toán và công khai tài chính theo quy định của Thông tư.

5. Nâng cao trách nhiệm của cơ quan, đơn vị và cá nhân liên quan trong quản lý, thực hiện các chế độ bảo hiểm.

Thông tư gồm 4 chương, 19 điều.
        `,
        url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/166-BQP..pdf"
    },
    
{
    title: "Chỉ thị 3089/CT-QĐ",
    date: "08/07/2026",
    agency: "Quân đoàn 34",
    description: "Về tăng cường công tác giáo dục chính trị, quản lý tư tưởng, chấp hành pháp luật, kỷ luật và bảo đảm an toàn trong Quân đoàn.",
    content: `
NỘI DUNG HỌC TẬP:

1. Tăng cường sự lãnh đạo, chỉ đạo của cấp ủy, tổ chức đảng và trách nhiệm của người chỉ huy trong giáo dục chính trị, quản lý tư tưởng, chấp hành pháp luật, kỷ luật và bảo đảm an toàn.

2. Đẩy mạnh giáo dục chính trị, tư tưởng, đạo đức cách mạng; nâng cao ý thức tự giác chấp hành pháp luật Nhà nước, kỷ luật Quân đội và quy định của đơn vị.

3. Duy trì nghiêm chế độ chính quy; chủ động nắm bắt tình hình tư tưởng, quản lý các mối quan hệ của quân nhân và kịp thời phát hiện, ngăn ngừa vi phạm.

4. Nâng cao trách nhiệm nêu gương của cán bộ, nhất là cán bộ chủ trì, chủ chốt các cấp; sâu sát, gần gũi bộ đội và xử lý kịp thời các vấn đề phát sinh.

5. Tăng cường kiểm tra, giám sát, rút kinh nghiệm; biểu dương tập thể, cá nhân thực hiện tốt và xử lý nghiêm các hành vi vi phạm, che giấu khuyết điểm.

6. Mỗi cán bộ, chiến sĩ nâng cao ý thức tự giác tu dưỡng, rèn luyện, làm chủ bản thân, giữ gìn phẩm chất Bộ đội Cụ Hồ và bảo đảm an toàn trong mọi hoạt động.
    `,
    url: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents/Ct.3089.pdf"
},


];

// =====================================================
// BBB11 - HỌC TẬP NGHỊ QUYẾT
// BẢN GHÉP THỐNG NHẤT
// =====================================================

// 1. KIỂM TRA DỮ LIỆU VÀ HÀM HỖ TRỢ
// Giữ nguyên danhSachNghiQuyetBBB11 đã khai báo trong dự án.

if (typeof window.escapeHTML !== "function") {
    window.escapeHTML = function (value) {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];
        });
    };
}

function layNamNghiQuyetBBB11(vanBan) {
    const ngay = String(vanBan?.date || "").match(
        /\d{2}\/\d{2}\/(\d{4})/
    );

    return ngay ? ngay[1] : "Chưa xác minh";
}

function layChuDeNghiQuyetBBB11(vanBan) {
    const noiDung = (
        (vanBan?.title || "") + " " +
        (vanBan?.description || "")
    ).toLowerCase();

    if (/765|1657|1659|huấn luyện|đào tạo/.test(noiDung))
        return "Huấn luyện, giáo dục và đào tạo";

    if (/1652|1656|3488|57-nq\/tw|khoa học|kỹ thuật|công nghệ/.test(noiDung))
        return "Khoa học, kỹ thuật và công nghệ";

    if (/1658|1661|hậu cần|tài chính/.test(noiDung))
        return "Hậu cần, tài chính";

    if (/847|676|1161|76\/ct-bqp|bộ đội cụ hồ|tư tưởng|kỷ luật/.test(noiDung))
        return "Chính trị, tư tưởng và kỷ luật";

    if (/29-nq\/tw|30-nq\/tw|31-nq\/tw|đại hội.*xiii|xây dựng đảng|hệ thống chính trị/.test(noiDung))
        return "Xây dựng Đảng và hệ thống chính trị";

    if (/05-nq\/tw|44-nq\/tw|quốc phòng|bảo vệ tổ quốc/.test(noiDung))
        return "Quân sự, quốc phòng và bảo vệ Tổ quốc";

    return "Văn bản khác, đang xác minh";
}

function locNghiQuyetBBB11(nam, chuDe) {
    if (!Array.isArray(window.danhSachNghiQuyetBBB11)) {
        return [];
    }

    return window.danhSachNghiQuyetBBB11.filter(function (vanBan) {
        const dungNam =
            !nam ||
            nam === "Tất cả" ||
            layNamNghiQuyetBBB11(vanBan) === nam;

        const dungChuDe =
            !chuDe ||
            chuDe === "Tất cả" ||
            layChuDeNghiQuyetBBB11(vanBan) === chuDe;

        return dungNam && dungChuDe;
    });
}

// Hỗ trợ dữ liệu được khai báo bằng let/const trong script hiện tại.
// Nếu mảng đã được khai báo ở phạm vi toàn cục, hàm dưới đây
// lấy dữ liệu từ chính mảng đó.
function layDuLieuNghiQuyetBBB11() {
    if (typeof danhSachNghiQuyetBBB11 !== "undefined" &&
        Array.isArray(danhSachNghiQuyetBBB11)) {
        return danhSachNghiQuyetBBB11;
    }

    if (Array.isArray(window.danhSachNghiQuyetBBB11)) {
        return window.danhSachNghiQuyetBBB11;
    }

    return null;
}

let nghiQuyetDangXemBBB11 = 0;

// 2. GIAO DIỆN TRANG NGHỊ QUYẾT (ĐÃ TỐI ƯU GỌN CHO ĐIỆN THOẠI)

window.resolutionPage = function () {
    return `
        <div class="page-box resolution-app resolution-unit-theme">

            <section class="res-hero-banner manual-hero-banner">
                <img
                    src="https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/admin@gmali.com/hoc-tap-nghi-quyet.png"
                    alt="Giáo dục chính trị - Học tập nghị quyết"
                    class="manual-banner-image"
                >

                <p class="res-hero-desc">
                    Kho học tập nghị quyết, chỉ thị và văn kiện
                    phục vụ giáo dục chính trị tại đơn vị.
                </p>
            </section>

            <div class="notice-card res-purpose-box">
                <h3>🎖️ MỤC ĐÍCH HỌC TẬP</h3>
                <p>
                    Nâng cao nhận thức chính trị, trách nhiệm,
                    phẩm chất đạo đức và ý thức chấp hành kỷ luật.
                </p>
            </div>

            <!-- CẢNH BÁO AN TOÀN THÔNG TIN -->
            <div id="bbb11ResolutionSecurityNotice"></div>

            <!-- CHỈ HIỆN DANH SÁCH SAU KHI XÁC NHẬN -->
            <div id="bbb11ResolutionDocuments" style="display:none;">

                <div class="res-section-bar">
                    <h3>📖 DANH SÁCH NGHỊ QUYẾT</h3>
                </div>

                <div id="resolutionList" class="res-list-grid"></div>

              
<!-- KHUNG 1: XEM TÀI LIỆU NGHỊ QUYẾT -->
<div id="resolutionReaderPanel" class="resolution-reader-card res-panel">

    <div class="res-panel-head">
        <h3>📖 KHUNG 1 — XEM TÀI LIỆU</h3>
        <button type="button"
                id="btnToggleReaderSize"
                class="action-button res-btn-expand"
                onclick="window.bbb11MoRongKhungDoc()">
            🔍 Phóng to khung
        </button>
    </div>

    <h4 id="resolutionReaderTitle">Chưa chọn nghị quyết</h4>

    <p id="resolutionReaderDescription" class="res-reader-desc">
        Chọn một nghị quyết trong danh sách phía trên để xem.
    </p>

    <div id="resolutionReaderContent" class="res-reader-summary">
        <p>Vui lòng chọn tài liệu cần đọc.</p>
    </div>

    <div class="resolution-reader-actions res-actions">
        <button type="button"
                class="action-button res-btn-primary"
                onclick="window.taiLaiNghiQuyet()">
            🔄 Tải lại
        </button>

        <button type="button"
                class="action-button res-btn-secondary"
                onclick="window.moNghiQuyetBenNgoai()">
            🌐 Mở văn bản gốc
        </button>
    </div>

    <iframe id="resolutionReader"
            class="res-iframe"
            title="Khung 1 - Xem tài liệu nghị quyết"
            src="about:blank"
            loading="lazy">
    </iframe>

    <p id="resolutionReaderNote" class="res-note">
        Tài liệu được hiển thị tại khung này.
    </p>
</div>



<!-- KHUNG 2: TRÌNH CHIẾU NGHỊ QUYẾT -->
<div class="resolution-web-box res-panel bbb11-pdf-slideshow">

    <h3>📽️ KHUNG 2 — TRÌNH CHIẾU NGHỊ QUYẾT</h3>

    <label for="bbb11PdfSlideSelect">Chọn nghị quyết:</label>
    <select id="bbb11PdfSlideSelect"
            onchange="window.bbb11ChonNghiQuyetTrinhChieu(this.value)"
            style="width:100%;padding:10px;margin:10px 0;">
    </select>

    <div class="bbb11-pdf-slide-toolbar">
        <button type="button"
                class="action-button"
                onclick="window.bbb11ChuyenPDF(-1)">
            ← Trước
        </button>

        <span id="bbb11PdfSlideCounter">Chưa có tài liệu</span>

        <button type="button"
                class="action-button"
                onclick="window.bbb11ChuyenPDF(1)">
            Tiếp →
        </button>
    </div>

    <!-- Khung trình chiếu PDF duy nhất -->
    <iframe id="resolutionWebFrame"
            class="res-iframe bbb11-pdf-slide-frame"
            src="about:blank"
            title="Trình chiếu nghị quyết"
            style="width:100%;height:650px;border:1px solid #ddd;border-radius:8px;"
            loading="lazy">
    </iframe>

    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
        <button type="button"
                class="action-button"
                onclick="window.bbb11MoVanBanGoc()">
            🌐 Mở văn bản gốc
        </button>
    </div>

    <p id="resolutionWebNote" class="res-note">
        Chọn nghị quyết để trình chiếu.
    </p>

</div>

    `;
};

// Hàm phóng to / thu nhỏ khung đọc nghị quyết trên màn hình điện thoại
window.bbb11MoRongKhungDoc = function () {
    const panel = document.getElementById("resolutionReaderPanel");
    const btn = document.getElementById("btnToggleReaderSize");
    if (!panel) return;

    const expanded = panel.classList.toggle("res-panel-expanded");
    document.body.style.overflow = expanded ? "hidden" : "";

    if (btn) {
        btn.textContent = expanded ? "🔽 Thu gọn khung" : "🔍 Phóng to khung";
    }
};
// 3. HIỂN THỊ CẢNH BÁO AN TOÀN THÔNG TIN

window.hienThiCanhBaoNghiQuyet = function () {
    const notice = document.getElementById(
        "bbb11ResolutionSecurityNotice"
    );

    const documents = document.getElementById(
        "bbb11ResolutionDocuments"
    );

    if (!notice || !documents) {
        console.error(
            "BBB11: Không tìm thấy khu vực cảnh báo hoặc tài liệu nghị quyết."
        );
        return;
    }

    documents.style.display = "none";

    notice.innerHTML = `
        <div class="notice-card" style="
            margin:20px 0;
            padding:22px;
            border:2px solid #c62828;
            border-radius:12px;
            background:#fff8e1;
            color:#222;
        ">
            <h3 style="color:#b71c1c">
          
<div class="bbb11-security-warning">
    <h3>⚠️ CẢNH BÁO AN TOÀN THÔNG TIN ⚠️</h3>

    <p>
        Tài liệu phục vụ học tập, nghiên cứu và giáo dục chính trị
        tại đơn vị. Mỗi cán bộ, chiến sĩ phải chấp hành nghiêm
        quy định bảo mật.
    </p>

    <ul>
        <li>🔒 Không tự ý sao chép, chụp ảnh hoặc phát tán tài liệu.</li>
        <li>🛡️ Không đưa thông tin mật, bí mật quân sự lên mạng công cộng.</li>
        <li>🔑 Bảo vệ tài khoản, mật khẩu; đăng xuất sau khi sử dụng.</li>
        <li>🚨 Không mở đường dẫn, tệp lạ hoặc cung cấp thông tin cho người không rõ danh tính.</li>
        <li>💻 Không truy cập trái phép, sửa đổi hoặc xóa dữ liệu khi chưa được phép.</li>
        <li>📢 Báo cáo ngay khi phát hiện nguy cơ mất an toàn thông tin.</li>
    </ul>

    <p><strong>5 KHÔNG:</strong> Không tiết lộ, không chia sẻ mật khẩu,
    không mở tệp lạ, không phát tán tài liệu mật, không che giấu sự cố.</p>

    <p><strong>5 NÊN:</strong> Kiểm tra, bảo vệ, xác minh, chấp hành
    và báo cáo kịp thời.</p>

    <p><strong>
        KỶ LUẬT – TRÁCH NHIỆM – CẢNH GIÁC – BẢO MẬT
    </strong></p>

    <button type="button"
        class="action-button res-btn-primary"
        onclick="window.xacNhanCanhBaoNghiQuyet()">
        ✓ TÔI ĐÃ ĐỌC VÀ CHẤP HÀNH
    </button>



            <button type="button"
                class="action-button res-btn-secondary"
                onclick="window.quayLaiTuCanhBaoNghiQuyet()">
                Quay lại
            </button>
        </div>
    `;
};

// 4. XÁC NHẬN CẢNH BÁO


window.xacNhanCanhBaoNghiQuyet = function () {
    const notice = document.getElementById(
        "bbb11ResolutionSecurityNotice"
    );

    const documents = document.getElementById(
        "bbb11ResolutionDocuments"
    );

    if (!notice || !documents) {
        console.error(
            "BBB11: Không tìm thấy khung cảnh báo hoặc khu vực tài liệu nghị quyết."
        );
        return;
    }

    // Đóng cảnh báo và hiển thị khu vực tài liệu
    notice.innerHTML = "";
    documents.style.display = "block";

    // Hiển thị danh sách nghị quyết
    if (typeof window.hienThiTaiLieuNghiQuyet === "function") {
        window.hienThiTaiLieuNghiQuyet();
    } else {
        console.error(
            "BBB11: Chưa tải được hàm hienThiTaiLieuNghiQuyet."
        );
    }

    // Lấy dữ liệu nghị quyết
    const ds =
        typeof window.layDuLieuNghiQuyetBBB11 === "function"
            ? window.layDuLieuNghiQuyetBBB11()
            : [];

    // Nạp dữ liệu vào Khung 2 — Trình chiếu nghị quyết
    if (
        Array.isArray(ds) &&
        ds.length > 0 &&
        typeof window.bbb11NapDanhSachTrinhChieu === "function"
    ) {
        window.bbb11NapDanhSachTrinhChieu();
    } else {
        console.warn(
            "BBB11: Chưa có dữ liệu nghị quyết hoặc chưa tải được hàm trình chiếu."
        );
    }
};

// 5. QUAY LẠI TRANG CHÍNH

window.quayLaiTuCanhBaoNghiQuyet = function () {
    if (typeof window.showHome === "function") {
        window.showHome();
    } else {
        alert("Bạn có thể chọn một chức năng khác trên menu.");
    }
};

// 6. HIỂN THỊ DANH SÁCH NGHỊ QUYẾT
// Chỉ sử dụng MỘT hàm duy nhất.

window.hienThiTaiLieuNghiQuyet = function (danhSachLoc) {
    const list = document.getElementById("resolutionList");

    if (!list) {
        console.error("BBB11: Không tìm thấy resolutionList.");
        return;
    }

    const duLieu = layDuLieuNghiQuyetBBB11();

    if (!duLieu) {
        list.textContent =
            "Không tìm thấy dữ liệu nghị quyết. Hãy kiểm tra khai báo mảng dữ liệu.";
        console.error(
            "BBB11: danhSachNghiQuyetBBB11 chưa được khai báo hoặc không phải mảng."
        );
        return;
    }

    const danhSach = Array.isArray(danhSachLoc)
        ? danhSachLoc
        : duLieu;

    if (danhSach.length === 0) {
        list.innerHTML =
            "<p>Không tìm thấy nghị quyết phù hợp.</p>";
        return;
    }

    list.innerHTML = danhSach.map(function (item) {
        const indexGoc = duLieu.indexOf(item);

        return `
            <div class="list-item resolution-card">
                <h3>
                    📘 ${window.escapeHTML(item.title || "Nghị quyết chưa có tiêu đề")}
                </h3>

                <p>
                    <strong>Ngày ban hành:</strong>
                    ${window.escapeHTML(item.date || "Chưa cập nhật")}
                </p>

                <p>
                    <strong>Cơ quan:</strong>
                    ${window.escapeHTML(item.agency || "Chưa cập nhật")}
                </p>

                <p>
                    <strong>Chủ đề:</strong>
                    ${window.escapeHTML(layChuDeNghiQuyetBBB11(item))}
                </p>

                <p>
                    <strong>Trích yếu:</strong>
                    ${window.escapeHTML(item.description || "Chưa có trích yếu")}
                </p>

                <button type="button"
                    class="action-button"
                    onclick="window.chonNghiQuyetBBB11(${indexGoc})">
                    📖 XEM NỘI DUNG
                </button>
            </div>
        `;
    }).join("");
};

// 7. LỌC NGHỊ QUYẾT THEO NĂM VÀ CHỦ ĐỀ
// Có thể gọi từ các bộ lọc nếu giao diện đã có.

window.apDungLocNghiQuyetBBB11 = function (nam, chuDe) {
    const danhSach = locNghiQuyetBBB11(nam, chuDe);
    window.hienThiTaiLieuNghiQuyet(danhSach);
};

// 8. CHỌN NGHỊ QUYẾT ĐỂ ĐỌC


window.chonNghiQuyetBBB11 = function (index) {
    const ds = window.layDuLieuNghiQuyetBBB11();
    const item = ds[Number(index)];

    if (!item) {
        alert("Không tìm thấy nghị quyết!");
        return;
    }

    window.nghiQuyetDangXemBBB11 = Number(index);

    const title = document.getElementById("resolutionReaderTitle");
    const desc = document.getElementById("resolutionReaderDescription");
    const content = document.getElementById("resolutionReaderContent");
    const frame = document.getElementById("resolutionReader");
    const note = document.getElementById("resolutionReaderNote");

    if (title) title.textContent = "📖 " + item.title;
    if (desc) desc.textContent = item.description || "Tài liệu học tập nghị quyết.";
    if (content) content.textContent = item.content || "";

const url = (
    item.pdfUrl ||
    item.url ||
    ""
).trim();

    if (!url || !/^https?:\/\//i.test(url)) {
        if (frame) frame.src = "about:blank";
        if (note) note.textContent = "Văn bản này chưa có đường dẫn PDF.";
        return;
    }

    if (frame) {
        frame.src = url + (url.includes("#") ? "" : "#view=FitH");
        frame.style.display = "block";
        frame.style.width = "100%";
        frame.style.height = "650px";
    }

    if (note) note.textContent = "Đang mở: " + item.title;
};

window.taiLaiNghiQuyet = function () {
    window.chonNghiQuyetBBB11(
        window.nghiQuyetDangXemBBB11 || 0
    );
};

window.moNghiQuyetBenNgoai = function () {
    const ds = window.layDuLieuNghiQuyetBBB11();
    const item = ds[window.nghiQuyetDangXemBBB11];

    const url = item && (item.originalUrl || item.pdfUrl);

    if (!url) {
        alert("Văn bản chưa có đường dẫn!");
        return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
};

window.bbb11ChonNghiQuyetTrinhChieu = function (index) {
    const ds = window.layDuLieuNghiQuyetBBB11();

    const i = Number(index);

    const frame = document.getElementById("resolutionWebFrame");
    const counter = document.getElementById("bbb11PdfSlideCounter");
    const note = document.getElementById("resolutionWebNote");
    const select = document.getElementById("bbb11PdfSlideSelect");

    if (!Array.isArray(ds) || ds.length === 0) {
        if (frame) frame.src = "about:blank";
        if (counter) counter.textContent = "Chưa có tài liệu";
        if (note) note.textContent = "Danh sách văn bản đang trống.";
        return;
    }

    const item = ds[i];

    if (!Number.isInteger(i) || i < 0 || !item) {
        if (note) note.textContent = "Không tìm thấy văn bản được chọn.";
        return;
    }

    window.bbb11ViTriTrinhChieu = i;

    if (select) {
        select.value = String(i);
    }

    if (counter) {
        counter.textContent = (i + 1) + " / " + ds.length;
    }

    // Hỗ trợ cả hai tên thuộc tính pdfUrl và url
    const url = String(item.pdfUrl || item.url || "").trim();

    if (!url || !/^https?:\/\//i.test(url)) {
        if (frame) frame.src = "about:blank";

        if (note) {
            note.textContent =
                (item.title || "Văn bản được chọn") +
                " chưa có đường dẫn PDF hợp lệ.";
        }

        return;
    }

    if (frame) {
        frame.src = url + (url.includes("#") ? "" : "#view=FitH");
        frame.style.display = "block";
        frame.style.width = "100%";
        frame.style.height = "650px";
        frame.style.border = "none";
    }

    if (note) {
        note.textContent = "Đang trình chiếu: " + (item.title || "Văn bản");
    }
};

window.bbb11ChuyenPDF = function (buoc) {
    const ds = window.layDuLieuNghiQuyetBBB11();
    if (!ds.length) return;

    const viTri = Number(window.bbb11ViTriTrinhChieu || 0);
    const tiepTheo = (viTri + Number(buoc) + ds.length) % ds.length;

    window.bbb11ChonNghiQuyetTrinhChieu(tiepTheo);
   // Hỗ trợ cả hai tên thuộc tính pdfUrl và url
    const url = String(item.pdfUrl || item.url || "").trim();

    if (!url || !/^https?:\/\//i.test(url)) {
        if (frame) frame.src = "about:blank";

        if (note) {
            note.textContent =
                (item.title || "Văn bản được chọn") +
                " chưa có đường dẫn PDF hợp lệ.";
        }

        return;
    }

    if (frame) {
        frame.src = url + (url.includes("#") ? "" : "#view=FitH");
        frame.style.display = "block";
        frame.style.width = "100%";
        frame.style.height = "650px";
        frame.style.border = "none";
    }

    if (note) {
        note.textContent = "Đang trình chiếu: " + (item.title || "Văn bản");
    }
};

window.bbb11ChuyenPDF = function (buoc) {
    const ds = window.layDuLieuNghiQuyetBBB11();
    if (!ds.length) return;

    const viTri = Number(window.bbb11ViTriTrinhChieu || 0);
    const tiepTheo = (viTri + Number(buoc) + ds.length) % ds.length;

    window.bbb11ChonNghiQuyetTrinhChieu(tiepTheo);
};


window.bbb11MoVanBanGoc = function () {
    const ds = window.layDuLieuNghiQuyetBBB11();

    const index = Number(window.bbb11ViTriTrinhChieu || 0);
    const item = Array.isArray(ds) ? ds[index] : null;

    if (!item) {
        alert("Không tìm thấy nghị quyết đang chọn.");
        return;
    }

    const url = String(
        item.originalUrl ||
        item.sourceUrl ||
        item.pdfUrl ||
        item.url ||
        ""
    ).trim();

    if (
        !/^https:\/\/\S+$/i.test(url) ||
        /example\.com/i.test(url)
    ) {
        alert(
            "Nghị quyết \"" + (item.title || "chưa có tên") +
            "\" chưa có đường dẫn văn bản gốc hợp lệ. Vui lòng bổ sung URL thật trong dữ liệu."
        );
        return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
};



window.bbb11NapDanhSachTrinhChieu = function () {
    const select = document.getElementById("bbb11PdfSlideSelect");
    const ds = window.layDuLieuNghiQuyetBBB11();

    if (!select) {
        console.warn("BBB11: Không tìm thấy danh sách Khung 2.");
        return;
    }

    if (!Array.isArray(ds) || ds.length === 0) {
        select.innerHTML =
            '<option value="">Chưa có dữ liệu văn bản</option>';

        const frame = document.getElementById("resolutionWebFrame");
        const counter = document.getElementById("bbb11PdfSlideCounter");
        const note = document.getElementById("resolutionWebNote");

        if (frame) frame.src = "about:blank";
        if (counter) counter.textContent = "Chưa có tài liệu";
        if (note) note.textContent = "Không tìm thấy danh sách văn bản.";

        return;
    }

    select.innerHTML = "";

    ds.forEach(function (item, index) {
        const option = document.createElement("option");
        option.value = String(index);
        option.textContent = item.title || ("Tài liệu " + (index + 1));
        select.appendChild(option);
    });

    const viTri = Math.min(
        Math.max(Number(window.bbb11ViTriTrinhChieu) || 0, 0),
        ds.length - 1
    );

    window.bbb11ChonNghiQuyetTrinhChieu(viTri);
};



window.bbb11MoVanBanGoc = function () {
    const ds = window.layDuLieuNghiQuyetBBB11();

    const index = Number(window.bbb11ViTriTrinhChieu || 0);
    const item = Array.isArray(ds) ? ds[index] : null;

    if (!item) {
        alert("Không tìm thấy nghị quyết đang chọn.");
        return;
    }

    const url = String(
        item.originalUrl ||
        item.sourceUrl ||
        item.pdfUrl ||
        item.url ||
        ""
    ).trim();

    if (
        !/^https:\/\/\S+$/i.test(url) ||
        /example\.com/i.test(url)
    ) {
        alert(
            "Nghị quyết \"" + (item.title || "chưa có tên") +
            "\" chưa có đường dẫn văn bản gốc hợp lệ. Vui lòng bổ sung URL thật trong dữ liệu."
        );
        return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
};



window.bbb11NapDanhSachTrinhChieu = function () {
    const select = document.getElementById("bbb11PdfSlideSelect");
    const ds = window.layDuLieuNghiQuyetBBB11();

    if (!select) {
        console.warn("BBB11: Không tìm thấy danh sách Khung 2.");
        return;
    }

    if (!Array.isArray(ds) || ds.length === 0) {
        select.innerHTML =
            '<option value="">Chưa có dữ liệu văn bản</option>';

        const frame = document.getElementById("resolutionWebFrame");
        const counter = document.getElementById("bbb11PdfSlideCounter");
        const note = document.getElementById("resolutionWebNote");

        if (frame) frame.src = "about:blank";
        if (counter) counter.textContent = "Chưa có tài liệu";
        if (note) note.textContent = "Không tìm thấy danh sách văn bản.";

        return;
    }

    select.innerHTML = "";

    ds.forEach(function (item, index) {
        const option = document.createElement("option");
        option.value = String(index);
        option.textContent = item.title || ("Tài liệu " + (index + 1));
        select.appendChild(option);
    });

    const viTri = Math.min(
        Math.max(Number(window.bbb11ViTriTrinhChieu) || 0, 0),
        ds.length - 1
    );

    window.bbb11ChonNghiQuyetTrinhChieu(viTri);
};


// 9. TẢI LẠI NGHỊ QUYẾT ĐANG XEM

window.taiLaiNghiQuyet = function () {
    window.chonNghiQuyetBBB11(nghiQuyetDangXemBBB11);
};

// 10. MỞ VĂN BẢN GỐC

window.moNghiQuyetBenNgoai = function () {
    const duLieu = layDuLieuNghiQuyetBBB11();

    const item = duLieu
        ? duLieu[nghiQuyetDangXemBBB11]
        : null;

    const url = typeof item?.url === "string"
        ? item.url.trim()
        : "";

    if (!item || !/^https?:\/\/\S+$/i.test(url)) {
        alert("Tài liệu chưa có đường dẫn hợp lệ!");
        return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
};

// 11. GHI NHẬN LỖI PROMISE ĐỂ HỖ TRỢ KIỂM TRA

window.addEventListener("unhandledrejection", function (event) {
    console.error("BBB11 - LỖI PROMISE:", event.reason);
});

// 12. KIỂM TRA TẢI MÃ
console.log("BBB11: Đã nạp mã học tập nghị quyết.");
console.log("resolutionPage:", typeof window.resolutionPage);
console.log(
    "hienThiTaiLieuNghiQuyet:",
    typeof window.hienThiTaiLieuNghiQuyet
);
console.log(
    "hienThiCanhBaoNghiQuyet:",
    typeof window.hienThiCanhBaoNghiQuyet
);

 
/* =========================================
   TRANG QUẢN LÝ THÀNH VIÊN BBB11
   ========================================= */


function membersPage() {
    return `
        <div class="page-box">
            <h2>👥 QUẢN LÝ THÀNH VIÊN BBB11</h2>

            <div class="form-group">
                <label for="tvHoTen">Họ và tên thành viên *</label>
                <input
                    type="text"
                    id="tvHoTen"
                    placeholder="Nhập họ và tên thành viên"
                    required
                >
            </div>

            <div class="form-group">
                <label for="ma_so">Mã số thành viên *</label>
                <input
                    type="text"
                    id="ma_so"
                    name="ma_so"
                    placeholder="Ví dụ: BBB11-001"
                    required
                >
            </div>

            <div class="form-group">
                <label for="tvTrungDoi">Trung đội *</label>
                <input
                    type="text"
                    id="tvTrungDoi"
                    placeholder="Nhập trung đội"
                    required
                >
            </div>

            <button
                type="button"
                class="action-button"
                onclick="themThanhVien()">
                ➕ Thêm thành viên
            </button>

            <hr>

            <input
                type="search"
                id="timThanhVien"
                placeholder="Tìm theo họ tên hoặc trung đội"
                oninput="timKiemThanhVienBBB11()"
            >

            <div id="danhSachThanhVien">
                Đang tải danh sách thành viên...
            </div>
        </div>
    `;
}


/* ==========================================
   BBB11 - KHO TÀNG ÂM NHẠC QUÂN ĐỘI
   ========================================== */
(function () {

    "use strict";

    // Dán link YouTube của từng bài vào thuộc tính link.
    // Ví dụ: link: "https://www.youtube.com/watch?v=MA_VIDEO_ID"

    const BAI_HAT_QUAN_DOI = [
        { ten: "Vì nhân dân quên mình", nhom: "Nhạc quân đội", link: "https://www.youtube.com/watch?v=-SNck1Oc6PM&list=RD-SNck1Oc6PM&start_radio=1" },
        { ten: "Tiến bước dưới quân kỳ", nhom: "Nhạc hành khúc", link: "https://www.youtube.com/watch?v=XlhBEHQ-Vrc&list=RDXlhBEHQ-Vrc&start_radio=1" },
        { ten: "Hát mãi khúc quân hành", nhom: "Nhạc quân đội", link: "https://www.youtube.com/watch?v=WhmT-eMT9mY&list=RDWhmT-eMT9mY&start_radio=1" },
        { ten: "Màu áo chú bộ đội", nhom: "Nhạc về người lính", link: "https://www.youtube.com/watch?v=hAqIT4Qks8o&list=RDhAqIT4Qks8o&start_radio=1" },
        { ten: "Bác đang cùng chúng cháu hành quân", nhom: "Nhạc cách mạng", link: "https://www.youtube.com/watch?v=6ZLlLhHRg48&list=RD6ZLlLhHRg48&start_radio=1" },
        { ten: "Đường chúng ta đi", nhom: "Nhạc cách mạng", link: "https://www.youtube.com/watch?v=fxcuE6g7vLw&list=RDfxcuE6g7vLw&start_radio=1" },
        { ten: "Trường Sơn Đông Trường Sơn Tây", nhom: "Nhạc cách mạng", link:" https://www.youtube.com/watch?v=lY6w0Z8Hm9c&list=RDlY6w0Z8Hm9c&start_radio=1" },
        { ten: "Cô gái mở đường", nhom: "Nhạc cách mạng", link: "https://www.youtube.com/watch?v=TrGz8VOrWwQ&list=RDTrGz8VOrWwQ&start_radio=1" },
        { ten: "Năm anh em trên một chiếc xe tăng", nhom: "Nhạc hành khúc", link: "https://www.youtube.com/watch?v=MyoBKVQofb8&utm_source=chatgpt.com" },
        { ten: "Tiếng chày trên sóc Bom Bo", nhom: "Nhạc cách mạng", link: "https://www.youtube.com/watch?v=88V3DwJP8KU&list=RD88V3DwJP8KU&start_radio=1" },
        { ten: "Đất nước trọn niềm vui", nhom: "Nhạc cách mạng", link: "https://www.youtube.com/watch?v=lT4gYpIHdr4&list=RDlT4gYpIHdr4&start_radio=1" },
        { ten: "Như có Bác Hồ trong ngày vui đại thắng", nhom: "Nhạc cách mạng", link: "https://www.youtube.com/watch?v=KdW-JHLHpQQ&list=RDKdW-JHLHpQQ&start_radio=1" },
        { ten: "Tổ quốc gọi tên mình", nhom: "Nhạc về Tổ quốc", link: "https://www.youtube.com/watch?v=Nw65sK9VfYU&list=RDNw65sK9VfYU&start_radio=1" },
        { ten: "Giai điệu Tổ quốc", nhom: "Nhạc về Tổ quốc", link: "https://www.youtube.com/watch?v=M2eZUv9ckJg&list=RDM2eZUv9ckJg&start_radio=1" },
        { ten: "Khúc quân ca Trường Sa", nhom: "Nhạc về người lính", link: "https://www.youtube.com/watch?v=J3tONLXI5Oo&list=RDJ3tONLXI5Oo&start_radio=1" },
        { ten: "Hành khúc ngày và đêm", nhom: "Nhạc hành khúc", link: "https://www.youtube.com/watch?v=IrripNEcYco&list=RDIrripNEcYco&start_radio=1" },
        { ten: "Chào em cô gái Lam Hồng", nhom: "Nhạc cách mạng", link: "https://www.youtube.com/watch?v=XRaQrYkdXxo&list=RDXRaQrYkdXxo&start_radio=1" },
        { ten: "Tiến quân ca", nhom: "Quốc ca", link: "https://www.youtube.com/watch?v=CqC-QMjgsmo&list=RDCqC-QMjgsmo&start_radio=1" },
        { ten: "Thanh niên làm theo lời Bác", nhom: "Sinh hoạt tập thể", link: "https://www.youtube.com/watch?v=nqejlZymL6Y&list=RDnqejlZymL6Y&start_radio=1" },
        { ten: "Lên đàng", nhom: "Sinh hoạt tập thể", link: "https://www.youtube.com/watch?v=IftlbxhKb3I&list=RDIftlbxhKb3I&start_radio=1" }
    ];

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (c) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[c];
        });
    }

    function layVideoId(link) {
        try {
            const url = new URL(link);
            const host = url.hostname.replace(/^www\./, "");
            let id = "";

            if (host === "youtu.be") {
                id = url.pathname.split("/").filter(Boolean)[0] || "";
            } else if (
                ["youtube.com", "m.youtube.com",
                 "music.youtube.com", "youtube-nocookie.com"].includes(host)
            ) {
                if (url.pathname === "/watch") {
                    id = url.searchParams.get("v") || "";
                } else {
                    const match = url.pathname.match(
                        /^\/(?:embed|shorts|live)\/([^/?]+)/
                    );
                    if (match) id = match[1];
                }
            }

            return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : "";
        } catch (e) {
            return "";
        }
    }

    
let baiDangPhat = -1;

window.musicPage = function () {
    const danhSach = Array.isArray(BAI_HAT_QUAN_DOI)
        ? BAI_HAT_QUAN_DOI
        : [];

    const cards = danhSach.map((bai, index) => `
        <article class="bbb11-music-item"
            data-search="${escapeHTML(
                (bai.ten + " " + bai.nhom).toLocaleLowerCase("vi")
            )}">

            <div class="bbb11-track-number">
                ${String(index + 1).padStart(2, "0")}
            </div>

            <div class="bbb11-track-icon">
                <i class="fa-solid fa-music"></i>
            </div>

            <div class="bbb11-track-info">
                <h4>${escapeHTML(bai.ten)}</h4>
                <p>
                    <i class="fa-solid fa-microphone-lines"></i>
                    ${escapeHTML(bai.nhom)}
                </p>
            </div>

            <button class="bbb11-play-btn"
                type="button"
                onclick="window.phatBaiHatBBB11(${index})"
                aria-label="Nghe ${escapeHTML(bai.ten)}">
                <i class="fa-solid fa-play"></i>
                <span>NGHE NGAY</span>
            </button>
        </article>
    `).join("");

    return `
    <div class="page-box bbb11-music-app">

        <header class="bbb11-music-hero">
            <img
                src="https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/admin@gmali.com/kho-tan-am-nhac.png"
                alt="Kho tàng âm nhạc quân đội"
                class="bbb11-music-banner">

            <div class="bbb11-hero-overlay"></div>

            <div class="bbb11-hero-content">
                <span class="bbb11-hero-tag">
                    <i class="fa-solid fa-star"></i>
                    TIỂU ĐOÀN 3 · ĐẠI ĐỘI 11
                </span>

                <h2>KHO TÀNG<br>
                    <span>ÂM NHẠC QUÂN ĐỘI</span>
                </h2>

                <p>
                    Giai điệu truyền thống · Khúc hát người lính
                </p>

                <div class="bbb11-hero-stats">
                    <div>
                        <i class="fa-solid fa-compact-disc"></i>
                        <span>
                            <strong>${danhSach.length}</strong>
                            <small>BÀI HÁT</small>
                        </span>
                    </div>

                    <div>
                        <i class="fa-solid fa-headphones"></i>
                        <span>
                            <strong>BBB11</strong>
                            <small>TRỰC TUYẾN</small>
                        </span>
                    </div>
                </div>
            </div>
        </header>

        <section class="bbb11-player-panel">
            <div class="bbb11-section-heading">
                <div class="bbb11-heading-icon">
                    <i class="fa-solid fa-circle-play"></i>
                </div>
                <div>
                    <span class="bbb11-eyebrow">MUSIC PLAYER</span>
                    <h3>Trình phát âm nhạc</h3>
                </div>
                <span class="bbb11-live-indicator">
                    <span></span> BBB11
                </span>
            </div>

            <div class="bbb11-now-playing">
                <div class="bbb11-disc">
                    <i class="fa-solid fa-music"></i>
                </div>

                <div class="bbb11-now-info">
                    <span>ĐANG PHÁT</span>
                    <h4 id="bbb11NowPlaying">
                        Chưa chọn bài hát
                    </h4>
                    <p>Chọn một giai điệu để bắt đầu</p>
                </div>
            </div>

            <div class="bbb11-video-wrap">
                <iframe
                    id="bbb11MusicPlayer"
                    src="about:blank"
                    title="Trình phát âm nhạc BBB11"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen>
                </iframe>
            </div>

            <div class="bb11-player-footer">
                <div>
                    <i class="fa-solid fa-shield-halved"></i>
                    Âm vang truyền thống
                </div>

                <button type="button"
                    onclick="window.xoaNhacBB11()">
                    <i class="fa-solid fa-stop"></i>
                    DỪNG NHẠC
                </button>
            </div>
        </section>

        <section class="bb11-library">
            <div class="bb11-section-heading">
                <div class="bb11-heading-icon">
                    <i class="fa-solid fa-list-music"></i>
                </div>
                <div>
                    <span class="bb11-eyebrow">Giai điệu truyền thống · Khúc hát người lính</span>
                    <h3>Thư viện bài hát</h3>
                    <p>Khám phá những ca khúc cách mạng bất hủ</p>
                </div>
            </div>

            <div class="bb11-library-search">
                <i class="fa-solid fa-magnifying-glass"></i>
                <input
                    id="bbb11MusicSearch"
                    type="search"
                    placeholder="Tìm tên bài hát, nhạc sĩ..."
                    oninput="window.locBaiHat C11()">
                <span class="bb11-search-shortcut">
                    <i class="fa-solid fa-sliders"></i>
                </span>
            </div>

            <div class="bb11-library-meta">
                <span>
                    <i class="fa-solid fa-layer-group"></i>
                    DANH SÁCH PHÁT
                </span>
                <span class="bb11-song-count">
                    ${danhSach.length} BÀI HÁT
                </span>
            </div>

            <div id="bbb11MusicList" class="bbb11-music-list">
                ${cards}
            </div>

            <div id="bb11NoMusic" class="bbb11-no-music" hidden>
                <i class="fa-solid fa-music"></i>
                <h4>Không tìm thấy bài hát</h4>
                <p>Thử nhập tên bài hát khác nhé.</p>
            </div>
        </section>

        <footer class="bb11-music-bottom">
            <i class="fa-solid fa-star"></i>
            TIỂU ĐOÀN 3 · ĐẠI ĐỘI 11
            <span>•</span>
            ÂM NHẠC TRUYỀN THỐNG
        </footer>
    </div>`;
};

    window.phatBaiHatBBB11 = function (index) {
        const bai = BAI_HAT_QUAN_DOI[index];
        if (!bai) return;

        const id = layVideoId(bai.link);

        if (!id) {
            alert(
                'Bài "' + bai.ten + '" chưa có link YouTube hợp lệ.\n\n' +
                'Hãy điền link video vào thuộc tính link của bài hát trong mảng BAI_HAT_QUAN_DOI.'
            );
            return;
        }

        const player = document.getElementById("bbb11MusicPlayer");
        const title = document.getElementById("bbb11NowPlaying");

        if (!player) {
            alert("Không tìm thấy trình phát. Hãy mở lại trang Âm nhạc.");
            return;
        }

        baiDangPhat = index;
        player.src = "https://www.youtube-nocookie.com/embed/" +
            id + "?autoplay=1&rel=0";

        if (title) title.textContent = bai.ten;

        document.querySelectorAll(".bbb11-music-item").forEach((card, i) => {
            card.classList.toggle("is-playing", i === index);
        });

        player.scrollIntoView({ behavior: "smooth", block: "center" });
    };

    window.locBaiHatBBB11 = function () {
        const input = document.getElementById("bbb11MusicSearch");
        const list = document.getElementById("bbb11MusicList");
        const empty = document.getElementById("bbb11NoMusic");

        if (!input || !list) return;

        const keyword = input.value.trim().toLocaleLowerCase("vi");
        let visible = 0;

        list.querySelectorAll(".bbb11-music-item").forEach(card => {
            const show = card.dataset.search.includes(keyword);
            card.hidden = !show;
            if (show) visible++;
        });

        if (empty) empty.hidden = visible !== 0;
    };

    window.xoaNhacBBB11 = function () {
        const player = document.getElementById("bbb11MusicPlayer");
        const title = document.getElementById("bbb11NowPlaying");

        if (player) player.src = "about:blank";
        if (title) title.textContent = "Chọn một bài hát bên dưới để bắt đầu";

        baiDangPhat = -1;
        document.querySelectorAll(".bbb11-music-item").forEach(card => {
            card.classList.remove("is-playing");
        });
    };
  
/* =========================================
   TÀI LIỆU BBB11
   Thay link mẫu bằng link thật của bạn
   ========================================= */

const TAI_LIEU_BBB11 = {
    thanhvien: [
        {
            ten: "Danh sách thành viên BBB11",
            url: "DAN_LINK_TAI_LIEU_THANH_VIEN_VAO_DAY"
        }
    ],

    taikhoan: [
        {
            ten: "Tài liệu tài khoản BBB11",
            url: "DAN_LINK_TAI_LIEU_TAI_KHOAN_VAO_DAY"
        }
    ]
};

function taiTaiLieuBBB11(loai, index) {
    const danhSach = TAI_LIEU_BBB11[loai];

    if (!Array.isArray(danhSach) || !danhSach[index]) {
        alert("Không tìm thấy tài liệu.");
        return;
    }

    const taiLieu = danhSach[index];

    try {
        const url = new URL(taiLieu.url);

        if (url.protocol !== "https:") {
            alert("Đường link phải bắt đầu bằng https://");
            return;
        }

        window.open(url.href, "_blank", "noopener,noreferrer");
    } catch (error) {
        alert("Link tài liệu chưa hợp lệ. Vui lòng kiểm tra lại.");
        console.error(error);
    }
}

function hienThiLinkTaiLieuBBB11(loai, idPhanTu) {
    const noiDung = document.getElementById(idPhanTu);

    if (!noiDung) return;

    const danhSach = TAI_LIEU_BBB11[loai];

    if (!Array.isArray(danhSach) || danhSach.length === 0) {
        noiDung.textContent = "Chưa có tài liệu.";
        return;
    }

    noiDung.innerHTML = danhSach.map((taiLieu, index) => {
        const ten = String(taiLieu.ten || "Tài liệu")
            .replace(/[&<>"']/g, kyTu => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[kyTu]);

        return `
            <p>
                <button
                    type="button"
                    class="action-button"
                    onclick="taiTaiLieuBBB11('${loai}', ${index})">
                    📄 ${ten}
                </button>
            </p>
        `;
    }).join("");
}

function taiTaiLieuBBB11(loai, index) {
    const danhSach = TAI_LIEU_BBB11[loai];

    if (!Array.isArray(danhSach) || !danhSach[index]) {
        alert("Không tìm thấy tài liệu.");
        return;
    }

    const taiLieu = danhSach[index];

    // Riêng nghị quyết: hiển thị trong trang BBB11
    if (loai === "nghiQuyet" || loai === "resolution") {
        if (typeof window.chonNghiQuyetBBB11 === "function") {
            window.chonNghiQuyetBBB11(index);
        } else {
            alert("Chưa tìm thấy chức năng đọc nghị quyết trong trang.");
        }
        return;
    }

    // Các loại tài liệu khác vẫn mở liên kết như cũ
    try {
        const url = new URL(taiLieu.url);

        if (url.protocol !== "https:") {
            alert("Đường link phải bắt đầu bằng https://");
            return;
        }

        window.open(url.href, "_blank", "noopener,noreferrer");
    } catch (error) {
        alert("Link tài liệu chưa hợp lệ. Vui lòng kiểm tra lại.");
        console.error(error);
    }
}


function hienThiLinkTaiLieuBBB11(loai, idPhanTu) {
    const noiDung = document.getElementById(idPhanTu);
    if (!noiDung) return;

    const danhSach = TAI_LIEU_BBB11[loai];

    if (!Array.isArray(danhSach) || danhSach.length === 0) {
        noiDung.textContent = "Chưa có tài liệu.";
        return;
    }

    noiDung.innerHTML = danhSach.map((taiLieu, index) => {
        const ten = String(taiLieu.ten || "Tài liệu")
            .replace(/[&<>"']/g, kyTu => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[kyTu]);

        const loaiAnToan = String(loai).replace(/[^a-zA-Z0-9_-]/g, "");

        return `
            <div class="tai-lieu-item">
                <p>${ten}</p>
                <button
                    type="button"
                    class="action-button"
                    onclick="taiTaiLieuBBB11('${loaiAnToan}', ${index})">
                    📄 MỞ TÀI LIỆU
                </button>
            </div>
        `;
    }).join("");
}


"use strict";

// ============================================
// BBB11 - THƯ VIỆN ẢNH ĐƠN VỊ
// Ảnh được quản lý trực tiếp trong code
// Không cần Supabase
// ============================================

(function () {

    // ========================================
    // DANH SÁCH ẢNH CỦA ĐƠN VỊ
    // Thay đường dẫn bằng ảnh thật trong GitHub
    // ========================================

    const GALLERY_IMAGES = [
        {
            title: "Hoạt động Đại đội 11",
            album: "Hoạt động văn nghệ ",
            description: "Lễ Tuyên Thệ Chiến Sĩ Mới.",
            src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/anh-01.jpg.jpg"
        },
        {
            title: "Huấn luyện",
            album: "Kết Thúc 3 tiếng nổ CSM",
            description: "Hình ảnh huấn luyện của đơn vị.",
            src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/anh-02.jpg.jpg"
        },
        {
            title: "Học Tập Và Giao Lưu Văn Nghệ ",
            album: "Học tập và Sinh hoạt",
            description: "Hình ảnh học tập và  sinh hoạt Đại đội 11.",
            src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/anh-03.jpg.jpg"
        },
        {
            title: "Hoạt động tập thể",
            album: "Giao Lưu giữa Chiến Sĩ Cũ Và Chiến Sĩ Mới",
            description: "Hình ảnh hoạt động tập thể.",
            src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/anh-04.jpg.jpg"
        }
    ];

    // Mã hóa nội dung văn bản để hiển thị an toàn
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, c => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[c]);
    }

    // ========================================
    // GIAO DIỆN THƯ VIỆN ẢNH
    // ========================================

    window.galleryPage = function () {
        return `
        <section id="bbb11Gallery" class="bbb11-gallery">
            <style>
                .bbb11-gallery {
                    padding: 18px;
                    color: var(--text-color, inherit);
                }

                .bbb11-gallery h2 {
                    margin: 0 0 10px;
                }

                .bbb11-gallery .gallery-toolbar {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                    margin: 18px 0;
                }

                .bbb11-gallery input,
                .bbb11-gallery select {
                    box-sizing: border-box;
                    padding: 10px;
                    border: 1px solid #ccc;
                    border-radius: 8px;
                    font: inherit;
                    max-width: 100%;
                }

                .bbb11-gallery input {
                    flex: 1;
                    min-width: 180px;
                }

                .bbb11-gallery .gallery-grid {
                    display: grid;
                    grid-template-columns:
                        repeat(auto-fill, minmax(190px, 1fr));
                    gap: 15px;
                    margin-top: 18px;
                }

                .bbb11-gallery .gallery-card {
                    overflow: hidden;
                    border: 1px solid #ddd;
                    border-radius: 12px;
                    background: var(--card-bg, #fff);
                    color: var(--text-color, #222);
                    box-shadow: 0 2px 7px #0000000d;
                }

                .bbb11-gallery .gallery-photo {
                    display: block;
                    width: 100%;
                    height: 190px;
                    object-fit: cover;
                    cursor: pointer;
                    background: #eee;
                }

                .bbb11-gallery .gallery-info {
                    padding: 12px;
                }

                .bbb11-gallery .gallery-info h3 {
                    font-size: 16px;
                    margin: 0 0 8px;
                    overflow-wrap: anywhere;
                }

                .bbb11-gallery .gallery-desc {
                    font-size: 13px;
                    overflow-wrap: anywhere;
                }

                .bbb11-gallery .gallery-album {
                    display: inline-block;
                    background: #fee2e2;
                    color: #991b1b;
                    padding: 4px 8px;
                    border-radius: 6px;
                    font-size: 12px;
                }

                .bbb11-gallery .gallery-empty {
                    padding: 20px;
                    text-align: center;
                    opacity: .8;
                }

                .bbb11-gallery .gallery-lightbox {
                    position: fixed;
                    inset: 0;
                    z-index: 999999;
                    background: #000e;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 20px;
                }

                .bbb11-gallery .gallery-lightbox img {
                    max-width: 95vw;
                    max-height: 85vh;
                    object-fit: contain;
                }

                .bbb11-gallery .gallery-lightbox button {
                    position: absolute;
                    top: 15px;
                    right: 20px;
                    padding: 10px 14px;
                    border: 0;
                    border-radius: 8px;
                    cursor: pointer;
                }

                @media (max-width: 600px) {
                    .bbb11-gallery {
                        padding: 10px;
                    }

                    .bbb11-gallery .gallery-grid {
                        grid-template-columns:
                            repeat(2, minmax(0, 1fr));
                        gap: 9px;
                    }

                    .bbb11-gallery .gallery-photo {
                        height: 140px;
                    }
                }
            </style>
   
            
        




            <h2>🖼️ THƯ VIỆN ẢNH ĐẠI ĐỘI 11 </h2>
            <p>Hình ảnh hoạt động, huấn luyện và sinh hoạt Đại đội 11.</p>

            <div class="gallery-toolbar">
                <input id="bbb11GallerySearch"
                    type="search"
                    placeholder="Tìm kiếm hình ảnh..."
                    oninput="loadGallery()">

                <select id="bbb11GalleryAlbum"
                    onchange="loadGallery()">
                    <option value="">Tất cả album</option>
                </select>
            </div>

            <p id="bbb11GalleryStatus">Đang tải hình ảnh...</p>
            <div id="bbb11GalleryGrid" class="gallery-grid"></div>
        </section>`;
    };

    // ========================================
    // HIỂN THỊ ẢNH
    // ========================================

    window.loadGallery = function () {
        const root = document.getElementById("bbb11Gallery");
        if (!root) return;

        const grid = root.querySelector("#bbb11GalleryGrid");
        const status = root.querySelector("#bbb11GalleryStatus");
        const searchInput = root.querySelector("#bbb11GallerySearch");
        const albumSelect = root.querySelector("#bbb11GalleryAlbum");

        if (!grid || !status || !searchInput || !albumSelect) return;

        const previousAlbum = albumSelect.value;
        const albums = [...new Set(
            GALLERY_IMAGES.map(item => item.album).filter(Boolean)
        )].sort((a, b) => a.localeCompare(b, "vi"));

        albumSelect.innerHTML =
            '<option value="">Tất cả album</option>' +
            albums.map(album =>
                `<option value="${escapeHTML(album)}">${escapeHTML(album)}</option>`
            ).join("");

        if (albums.includes(previousAlbum)) {
            albumSelect.value = previousAlbum;
        }

        const keyword = searchInput.value.trim().toLowerCase();
        const selectedAlbum = albumSelect.value;

        const filtered = GALLERY_IMAGES.filter(item => {
            const text = [
                item.title,
                item.album,
                item.description
            ].join(" ").toLowerCase();

            return text.includes(keyword) &&
                (!selectedAlbum || item.album === selectedAlbum);
        });

        status.textContent = filtered.length
            ? `Có ${filtered.length} hình ảnh`
            : "Không tìm thấy hình ảnh phù hợp.";

        grid.innerHTML = filtered.map((item, index) => `
            <article class="gallery-card">
                <img
                    class="gallery-photo"
                    data-gallery-index="${index}"
                    src="${escapeHTML(item.src)}"
                    alt="${escapeHTML(item.title)}"
                    loading="lazy">

                <div class="gallery-info">
                    <h3>${escapeHTML(item.title)}</h3>

                    <span class="gallery-album">
                        ${escapeHTML(item.album || "Ảnh đơn vị")}
                    </span>

                    <p class="gallery-desc">
                        ${escapeHTML(item.description || "")}
                    </p>
                </div>
            </article>
        `).join("");

        grid.querySelectorAll("[data-gallery-index]").forEach(img => {
            img.onerror = function () {
                
                this.alt = "Không tải được ảnh. Hãy kiểm tra đường dẫn.";
                this.style.opacity = "0.45";
            };

            img.onclick = function () {
                openGalleryLightbox(filtered[Number(this.dataset.galleryIndex)]);
            };
        });
    };

    // ========================================
    // XEM ẢNH PHÓNG TO
    // ========================================

    function openGalleryLightbox(item) {
        if (!item) return;

        document.getElementById("bbb11GalleryLightbox")?.remove();

        const overlay = document.createElement("div");
        overlay.id = "bbb11GalleryLightbox";
        overlay.className = "gallery-lightbox";

        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.title || "";

        const close = document.createElement("button");
        close.type = "button";
        close.textContent = "✕ Đóng";
        close.setAttribute("aria-label", "Đóng ảnh");

        close.onclick = () => overlay.remove();

        overlay.onclick = event => {
            if (event.target === overlay) overlay.remove();
        };

        overlay.append(close, img);
        document.body.appendChild(overlay);
    }

    console.log("BBB11: Đã nạp thư viện ảnh từ code.");

})();


// ===============================
// TÀI LIỆU BBB11
// ===============================
function hienThiLinkTaiLieuBBB11() {
    const container = document.getElementById("taiLieuBBB11");

    if (!container) return;

    container.innerHTML = `
        <div class="page-box">
            <h2>TÀI LIỆU ĐẠI ĐỘI 11</h2>

            <p>Danh sách tài liệu BBB11.</p>

            <a href="DAN_LINK_GOOGLE_DRIVE"
               target="_blank"
               class="action-button">
                XEM TÀI LIỆU
            </a>
        </div>
    `;
}


// ===============================
// XỬ LÝ TRANG
// ===============================
function xuLyTrang() {
    console.log("Trang đã được tải thành công!");
}

function phatVideoTrongOBBB11(index) {
    const video = danhSachVideoBBB11[index];
    const player = document.getElementById("bacVideoPlayer");
    const link = document.getElementById("bacYoutubeLink");

    if (!video || !player) return;

    let videoId = video.id || "";
    let playlistId = "";

    try {
        const url = new URL(video.link);

        videoId = url.searchParams.get("v") || videoId;
        playlistId = url.searchParams.get("list") || "";

        if (url.hostname === "youtu.be") {
            videoId = url.pathname.slice(1) || videoId;
        }
    } catch (error) {
        console.error("Đường dẫn YouTube không hợp lệ:", error);
    }

    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
        if (playlistId) {
            player.src =
                "https://www.youtube-nocookie.com/embed/videoseries?list=" +
                encodeURIComponent(playlistId);
        } else {
            alert("Bài này chưa có đường dẫn video hợp lệ.");
            return;
        }
    } else {
        player.src =
            "https://www.youtube-nocookie.com/embed/" +
            videoId +
            (playlistId
                ? "?list=" + encodeURIComponent(playlistId) + "&autoplay=1"
                : "?autoplay=1");
    }

    player.title = video.title;

    if (link) {
        link.href = video.link;
        link.textContent = "▶ Mở video trên YouTube";
    }

    player.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

window.phatVideoTrongOBBB11 = phatVideoTrongOBBB11;


/* =====================================================
   BBB11 5.0 — TRUNG TÂM BÌNH DÂN HỌC VỤ SỐ
   Giao diện hiện đại | Responsive | Không sửa đăng nhập
===================================================== */

function binhDanHocVuSoPage() {
    const qlmsUrl = "https://qlms.bqp.vn/trang-chu?continue=%252F";
    const videoUrl = "https://www.youtube.com/embed/qpu_q5qalQI";

    return `
    <div class="page-box bdsv5">

        <style>
        .bdsv5 {
            --bd-red: #a71925;
            --bd-red-dark: #64121b;
            --bd-gold: #f3c969;
            --bd-ink: #19283d;
            --bd-muted: #64748b;
            --bd-line: #e5eaf2;
            color: var(--bd-ink);
            font-family: inherit;
            width: 100%;
            box-sizing: border-box;
        }

        .bdsv5 *, .bdsv5 *::before, .bdsv5 *::after {
            box-sizing: border-box;
        }

        .bdsv5 a { -webkit-tap-highlight-color: transparent; }

        .bdsv5 .bd-hero {
            position: relative;
            isolation: isolate;
            overflow: hidden;
            padding: clamp(25px, 5vw, 48px);
            border-radius: 24px;
            color: white;
            background:
                radial-gradient(ellipse at 90% 10%,
                    rgba(243,201,105,.24), transparent 35%),
                linear-gradient(125deg, #501019, #9d1826 56%, #c52d36);
            box-shadow: 0 18px 45px rgba(103,17,28,.2);
        }

        .bdsv5 .bd-hero::before {
            content: "";
            position: absolute;
            z-index: -1;
            width: 240px;
            height: 240px;
            right: -80px;
            bottom: -125px;
            border: 1px solid rgba(255,255,255,.19);
            border-radius: 50%;
            box-shadow:
                0 0 0 28px rgba(255,255,255,.035),
                0 0 0 58px rgba(255,255,255,.025);
        }

        .bdsv5 .bd-eyebrow {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 8px 12px;
            margin-bottom: 20px;
            border: 1px solid rgba(255,255,255,.25);
            border-radius: 30px;
            background: rgba(255,255,255,.09);
            color: #ffe9a7;
            font-size: 12px;
            font-weight: 800;
            letter-spacing: 1.2px;
        }

        .bdsv5 .bd-hero h2 {
            color: white;
            font-size: clamp(27px, 4vw, 43px);
            line-height: 1.2;
            letter-spacing: -.8px;
            margin: 0 0 16px;
            border: 0;
        }

        .bdsv5 .bd-hero h2 span { color: var(--bd-gold); }

        .bdsv5 .bd-hero p {
            max-width: 650px;
            margin: 0;
            color: rgba(255,255,255,.83);
            font-size: 15px;
            line-height: 1.9;
        }

        .bdsv5 .bd-hero-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            margin-top: 25px;
        }

        .bdsv5 .bd-btn {
            display: inline-flex;
            justify-content: center;
            align-items: center;
            gap: 10px;
            min-height: 48px;
            padding: 13px 19px;
            border: 1px solid transparent;
            border-radius: 12px;
            text-decoration: none;
            text-align: center;
            font-size: 14px;
            font-weight: 800;
            cursor: pointer;
            transition: transform .2s, box-shadow .2s,
                        background .2s;
        }

        .bdsv5 .bd-btn:hover {
            transform: translateY(-2px);
        }

        .bdsv5 .bd-btn-gold {
            background: linear-gradient(135deg, #ffe6a0, #edbd51);
            color: #50200e;
            box-shadow: 0 7px 20px rgba(0,0,0,.13);
        }

        .bdsv5 .bd-btn-light {
            color: white;
            background: rgba(255,255,255,.08);
            border-color: rgba(255,255,255,.35);
        }

        .bdsv5 .bd-section {
            margin-top: 28px;
        }

        .bdsv5 .bd-section-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
            margin-bottom: 16px;
        }

        .bdsv5 .bd-section-head h3 {
            display: flex;
            align-items: center;
            gap: 11px;
            margin: 0;
            padding: 0;
            border: 0;
            color: var(--bd-ink);
            font-size: clamp(18px, 2.5vw, 23px);
            line-height: 1.4;
        }

        .bdsv5 .bd-section-icon {
            display: inline-grid;
            place-items: center;
            flex: 0 0 43px;
            width: 43px;
            height: 43px;
            border-radius: 13px;
            color: var(--bd-red);
            background: #fff0ef;
            font-size: 18px;
        }

        .bdsv5 .bd-section-desc {
            margin: 7px 0 18px;
            color: var(--bd-muted);
            font-size: 14px;
            line-height: 1.8;
        }

        .bdsv5 .bd-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 15px;
        }

        .bdsv5 .bd-card {
            min-width: 0;
            padding: 21px;
            border: 1px solid var(--bd-line);
            border-radius: 17px;
            background: white;
            box-shadow: 0 5px 18px rgba(26,43,70,.045);
            transition: transform .22s, box-shadow .22s,
                        border-color .22s;
        }

        .bdsv5 .bd-card:hover {
            transform: translateY(-4px);
            border-color: #e9b7b7;
            box-shadow: 0 14px 30px rgba(26,43,70,.09);
        }

        .bdsv5 .bd-card-icon {
            display: grid;
            place-items: center;
            width: 49px;
            height: 49px;
            margin-bottom: 17px;
            border-radius: 15px;
            font-size: 21px;
        }

        .bdsv5 .bd-icon-red {
            background: #fff0ef;
            color: #b31f2c;
        }

        .bdsv5 .bd-icon-blue {
            background: #eaf3ff;
            color: #2164bd;
        }

        .bdsv5 .bd-icon-green {
            background: #e7f8ef;
            color: #16804a;
        }

        .bdsv5 .bd-card h4 {
            margin: 0 0 9px;
            color: var(--bd-ink);
            font-size: 16px;
            line-height: 1.5;
        }

        .bdsv5 .bd-card p {
            margin: 0 0 17px;
            color: var(--bd-muted);
            font-size: 13px;
            line-height: 1.8;
        }

        .bdsv5 .bd-card-link {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            color: var(--bd-red);
            font-size: 13px;
            font-weight: 800;
            text-decoration: none;
        }

        .bdsv5 .bd-card-link:hover { text-decoration: underline; }

        .bdsv5 .bd-panel {
            overflow: hidden;
            border: 1px solid var(--bd-line);
            border-radius: 19px;
            background: white;
            box-shadow: 0 8px 25px rgba(26,43,70,.055);
        }

        .bdsv5 .bd-panel-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
            padding: 17px 20px;
            border-bottom: 1px solid var(--bd-line);
            background: #fbfcfe;
        }

        .bdsv5 .bd-panel-title {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 15px;
            font-weight: 800;
        }

        .bdsv5 .bd-live {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            color: #16804a;
            font-size: 12px;
            font-weight: 800;
        }

        .bdsv5 .bd-live::before {
            content: "";
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #24b36b;
        }

        .bdsv5 .bd-frame {
            width: 100%;
            height: 720px;
            display: block;
            border: 0;
            background: #f1f5f9;
        }

        .bdsv5 .bd-notice {
            display: flex;
            align-items: flex-start;
            gap: 12px;
            margin-top: 13px;
            padding: 14px 16px;
            border: 1px solid #f0dca8;
            border-radius: 12px;
            background: #fffaf0;
            color: #77551b;
            font-size: 13px;
            line-height: 1.8;
        }

        .bdsv5 .bd-video {
            position: relative;
            width: 100%;
            aspect-ratio: 16 / 9;
            background: #101827;
        }

        .bdsv5 .bd-video iframe {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            border: 0;
        }

        .bdsv5 .bd-footer {
            margin-top: 26px;
            padding: 20px;
            border: 1px solid #f0dca8;
            border-radius: 16px;
            background: linear-gradient(120deg, #fff9e9, #fff);
            text-align: center;
        }

        .bdsv5 .bd-footer strong {
            display: block;
            margin-bottom: 7px;
            color: #7e2630;
            font-size: 15px;
        }

        .bdsv5 .bd-footer p {
            margin: 0;
            color: var(--bd-muted);
            font-size: 13px;
            line-height: 1.8;
        }

        .bdsv5 .bd-focus {
            scroll-margin-top: 25px;
        }

        @media (max-width: 760px) {
            .bdsv5 .bd-grid {
                grid-template-columns: 1fr;
            }

            .bdsv5 .bd-card {
                padding: 18px;
            }

            .bdsv5 .bd-frame {
                height: 600px;
            }

            .bdsv5 .bd-hero {
                border-radius: 18px;
            }
        }

        @media (max-width: 480px) {
            .bdsv5 .bd-hero-actions {
                flex-direction: column;
            }

            .bdsv5 .bd-hero-actions .bd-btn {
                width: 100%;
            }

            .bdsv5 .bd-frame {
                height: 520px;
            }

            .bdsv5 .bd-panel-head {
                padding: 14px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .bdsv5 *, .bdsv5 *::before, .bdsv5 *::after {
                animation: none !important;
                transition: none !important;
                scroll-behavior: auto !important;
            }
        }
        </style>

        <!-- KHU VỰC GIỚI THIỆU -->
        <section class="bd-hero">
            <div class="bd-eyebrow">
                <i class="fa-solid fa-shield-halved"></i>
                BBB11 DIGITAL LEARNING 5.0
            </div>

            <h2>
                BÌNH DÂN HỌC VỤ SỐ
                <br>
                <span>Làm chủ công nghệ — Vững bước tương lai</span>
            </h2>

            <p>
                Trung tâm học tập số Đại đội 11 — nơi cán bộ, chiến sĩ
                rèn luyện kỹ năng công nghệ, nâng cao kiến thức,
                chủ động học tập và thích ứng với môi trường số.
            </p>

            <div class="bd-hero-actions">
                <a class="bd-btn bd-btn-gold"
                   href="${qlmsUrl}"
                   target="_blank"
                   rel="noopener noreferrer">
                    <i class="fa-solid fa-graduation-cap"></i>
                    TRUY CẬP HỆ THỐNG QLMS
                </a>

                <a class="bd-btn bd-btn-light"
                   href="#bdsv5-video">
                    <i class="fa-solid fa-circle-play"></i>
                    HƯỚNG DẪN SỬ DỤNG
                </a>
            </div>
        </section>

        <!-- CÁC CHỨC NĂNG -->
        <section class="bd-section">
            <div class="bd-section-head">
                <h3>
                    <span class="bd-section-icon">
                        <i class="fa-solid fa-layer-group"></i>
                    </span>
                    Không gian học tập số
                </h3>
            </div>

            <p class="bd-section-desc">
                Lựa chọn khu vực phù hợp để bắt đầu học tập.
            </p>

            <div class="bd-grid">

                <article class="bd-card">
                    <div class="bd-card-icon bd-icon-red">
                        <i class="fa-solid fa-laptop-file"></i>
                    </div>
                    <h4>Hệ thống QLMS</h4>
                    <p>
                        Truy cập nền tảng học tập trực tuyến,
                        đăng nhập và thực hiện nội dung học tập
                        theo tài khoản được cấp.
                    </p>
                    <a class="bd-card-link"
                       href="${qlmsUrl}"
                       target="_blank"
                       rel="noopener noreferrer">
                        Vào hệ thống
                        <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                </article>

                <article class="bd-card">
                    <div class="bd-card-icon bd-icon-blue">
                        <i class="fa-solid fa-book-open"></i>
                    </div>
                    <h4>Học tập trực tuyến</h4>
                    <p>
                        Mở không gian QLMS ngay trong trang BBB11
                        nếu nền tảng cho phép hiển thị nhúng.
                    </p>
                    <a class="bd-card-link"
                       href="#bdsv5-qlms">
                        Mở khu vực học
                        <i class="fa-solid fa-arrow-down"></i>
                    </a>
                </article>

                <article class="bd-card">
                    <div class="bd-card-icon bd-icon-green">
                        <i class="fa-solid fa-circle-play"></i>
                    </div>
                    <h4>Video hướng dẫn</h4>
                    <p>
                        Theo dõi video hướng dẫn thao tác,
                        làm quen với nền tảng và cách học tập số.
                    </p>
                    <a class="bd-card-link"
                       href="#bdsv5-video">
                        Xem hướng dẫn
                        <i class="fa-solid fa-arrow-down"></i>
                    </a>
                </article>

            </div>
        </section>

        <!-- KHU VỰC QLMS -->
        <section class="bd-section bd-focus" id="bdsv5-qlms">
            <div class="bd-section-head">
                <h3>
                    <span class="bd-section-icon">
                        <i class="fa-solid fa-display"></i>
                    </span>
                    Cổng học tập trực tuyến
                </h3>
            </div>

            <div class="bd-panel">
                <div class="bd-panel-head">
                    <div class="bd-panel-title">
                        <i class="fa-solid fa-globe"
                           style="color:#a71925"></i>
                        Hệ thống QLMS — Bộ Quốc phòng
                    </div>
                    <span class="bd-live">CỔNG HỌC TẬP</span>
                </div>

                <iframe
                    class="bd-frame"
                    src="${qlmsUrl}"
                    title="Cổng học tập QLMS Bộ Quốc phòng"
                    loading="lazy"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allow="fullscreen">
                </iframe>
            </div>

            <div class="bd-notice">
                <i class="fa-solid fa-circle-info"
                   style="margin-top:4px"></i>
                <div>
                    <strong>Lưu ý khi truy cập:</strong>
                    Nếu hệ thống không hiển thị trong khung,
                    trình duyệt báo từ chối kết nối hoặc không cho
                    đăng nhập nhúng, hãy bấm nút bên dưới để mở QLMS
                    trong tab riêng. Đây là giới hạn có thể do chính
                    sách bảo mật của trang QLMS, không phải lỗi
                    giao diện BBB11.
                </div>
            </div>

            <div class="bd-hero-actions">
                <a class="bd-btn bd-btn-gold"
                   href="${qlmsUrl}"
                   target="_blank"
                   rel="noopener noreferrer">
                    <i class="fa-solid fa-up-right-from-square"></i>
                    MỞ QLMS TRONG TAB RIÊNG
                </a>
            </div>
        </section>

        <!-- VIDEO HƯỚNG DẪN -->
        <section class="bd-section bd-focus" id="bdsv5-video">
            <div class="bd-section-head">
                <h3>
                    <span class="bd-section-icon">
                        <i class="fa-brands fa-youtube"></i>
                    </span>
                    Hướng dẫn học tập số
                </h3>
            </div>

            <p class="bd-section-desc">
                Xem video để tìm hiểu cách sử dụng nền tảng học tập.
            </p>

            <div class="bd-panel">
                <div class="bd-video">
                    <iframe
                        src="${videoUrl}"
                        title="Video hướng dẫn Bình dân học vụ số"
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write;
                               encrypted-media; gyroscope;
                               picture-in-picture; web-share"
                        referrerpolicy="strict-origin-when-cross-origin"
                        allowfullscreen>
                    </iframe>
                </div>
            </div>

            <div class="bd-hero-actions">
                <a class="bd-btn bd-btn-gold"
                   href="https://www.youtube.com/watch?v=qpu_q5qalQI"
                   target="_blank"
                   rel="noopener noreferrer">
                    <i class="fa-brands fa-youtube"></i>
                    MỞ VIDEO TRÊN YOUTUBE
                </a>

                <a class="bd-btn"
                   style="background:#edf3fc;color:#24599d"
                   href="https://www.binhchungtangthietgiap.vn/huong-dan-su-dung-nen-tang-binh-dan-hoc-vu-so-qlms-cua-bo-quoc-phong-tren-internet"
                   target="_blank"
                   rel="noopener noreferrer">
                    <i class="fa-solid fa-book"></i>
                    ĐỌC HƯỚNG DẪN CHI TIẾT
                </a>
            </div>
        </section>

        <!-- CHÂN TRANG -->
        <footer class="bd-footer">
            <strong>
                <i class="fa-solid fa-star"></i>
                ĐẠI ĐỘI 11 — HỌC TẬP SỐ 5.0
            </strong>
            <p>
                Chủ động học tập · Rèn luyện kỹ năng số ·
                Nâng cao chất lượng huấn luyện
            </p>
        </footer>

    </div>
    `;
}

window.binhDanHocVuSoPage = binhDanHocVuSoPage;


/* ===== HIỆU ỨNG CHUYỂN ĐỘNG TRANG TẾT ===== */
window.initTetEffects = function () {
    const canvas = document.getElementById("tetEffectsCanvas");
    if (!canvas) return;

    // Dọn vòng hoạt ảnh cũ nếu mở lại trang Tết
    if (typeof window.__tetEffectsCleanup === "function") {
        window.__tetEffectsCleanup();
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    let lastTime = 0;
    let elapsed = 0;
    let fireworkTimer = 0;
    let sparkleTimer = 0;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const particles = [];
    const fireworks = [];
    const colors = ["#ffd96a", "#fff4c2", "#ffb347", "#ff765e"];

    function resize() {
        if (!canvas.isConnected) return;

        const rect = canvas.getBoundingClientRect();
        width = rect.width;
        height = rect.height;

        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function random(min, max) {
        return Math.random() * (max - min) + min;
    }

    function addSparkle(initial = false) {
        particles.push({
            x: random(0, width),
            y: initial ? random(0, height) : height + 5,
            vx: random(-7, 7),
            vy: random(-24, -8),
            size: random(0.7, 2),
            phase: random(0, Math.PI * 2),
            alpha: random(0.35, 0.9)
        });
    }

    function addFirework() {
        const x = random(width * 0.12, width * 0.88);
        const y = random(height * 0.08, height * 0.55);
        const color = colors[Math.floor(Math.random() * colors.length)];
        const bits = [];

        for (let i = 0; i < 28; i++) {
            const angle = Math.PI * 2 * i / 28;
            const speed = random(22, 75);

            bits.push({
                x: 0,
                y: 0,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                alpha: 1,
                size: random(0.8, 1.8)
            });
        }

        fireworks.push({
            x,
            y,
            age: 0,
            life: random(0.8, 1.2),
            color,
            bits
        });
    }

    function drawSparkles(dt) {
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];

            p.x += p.vx * dt + Math.sin(elapsed * 1.5 + p.phase) * 5 * dt;
            p.y += p.vy * dt;

            const twinkle = 0.45 + 0.55 *
                Math.abs(Math.sin(elapsed * 2.5 + p.phase));

            ctx.save();
            ctx.globalAlpha = p.alpha * twinkle;
            ctx.fillStyle = "#ffe6a0";
            ctx.shadowColor = "#ffc83d";
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            if (p.y < -10) {
                particles.splice(i, 1);
            }
        }
    }

    function drawFireworks(dt) {
        for (let i = fireworks.length - 1; i >= 0; i--) {
            const f = fireworks[i];
            f.age += dt;

            const fade = Math.max(0, 1 - f.age / f.life);

            for (const p of f.bits) {
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                p.vy += 22 * dt;

                ctx.save();
                ctx.globalAlpha = fade;
                ctx.fillStyle = f.color;
                ctx.shadowColor = f.color;
                ctx.shadowBlur = 7;
                ctx.beginPath();
                ctx.arc(
                    f.x + p.x,
                    f.y + p.y,
                    p.size,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
                ctx.restore();
            }

            if (f.age >= f.life) {
                fireworks.splice(i, 1);
            }
        }
    }

    function frame(now) {
        if (!canvas.isConnected) {
            cleanup();
            return;
        }

        const dt = lastTime
            ? Math.min((now - lastTime) / 1000, 0.04)
            : 0.016;

        lastTime = now;
        elapsed += dt;

        ctx.clearRect(0, 0, width, height);

        if (!reducedMotion) {
            fireworkTimer -= dt;
            sparkleTimer -= dt;

            if (fireworkTimer <= 0) {
                addFirework();
                fireworkTimer = random(0.7, 1.3);
            }

            if (sparkleTimer <= 0) {
                const maxParticles = width < 600 ? 32 : 65;

                if (particles.length < maxParticles) {
                    addSparkle();
                }

                sparkleTimer = 0.07;
            }
        }

        drawSparkles(dt);
        drawFireworks(dt);

        raf = requestAnimationFrame(frame);
    }

    function cleanup() {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
        particles.length = 0;
        fireworks.length = 0;

        if (window.__tetEffectsCleanup === cleanup) {
            window.__tetEffectsCleanup = null;
        }
    }

    resize();

    if (!reducedMotion) {
        for (let i = 0; i < (width < 600 ? 18 : 35); i++) {
            addSparkle(true);
        }
    }

    window.__tetEffectsCleanup = cleanup;
    window.addEventListener("resize", resize, { passive: true });
    raf = requestAnimationFrame(frame);
};


// ========================================
// CHỨC NĂNG XEM NỘI DUNG TRỰC TIẾP BBB11
// ========================================

function moKhungXemNoiDung(tieuDe, duongLink) {

    const viewer = document.getElementById("educationViewer");
    const frame = document.getElementById("educationViewerFrame");
    const title = document.getElementById("educationViewerTitle");

    if (!viewer || !frame || !title) return;

    title.textContent = "📖 " + tieuDe;
    frame.src = duongLink;

    viewer.style.display = "block";

    viewer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// ĐÓNG KHUNG XEM
function dongKhungXem() {

    const viewer = document.getElementById("educationViewer");
    const frame = document.getElementById("educationViewerFrame");

    if (!viewer || !frame) return;

    viewer.style.display = "none";
    frame.src = "about:blank";
}
// MỞ KHUNG XEM TÀI LIỆU
window.moKhungXem = function (link, tenTaiLieu) {

    const viewer = document.getElementById("educationViewer");
    const frame = document.getElementById("educationViewerFrame");
    const title = document.getElementById("educationViewerTitle");
    const openLink = document.getElementById("educationOpenNewTab");

    if (!viewer || !frame) {
        alert("Không tìm thấy khung xem tài liệu!");
        return;
    }

    try {
        const url = new URL(link);

        if (!["http:", "https:"].includes(url.protocol)) {
            alert("Đường dẫn tài liệu không hợp lệ!");
            return;
        }

        frame.src = url.href;
        openLink.href = url.href;

        title.textContent = "📖 " + tenTaiLieu;

        viewer.style.display = "block";

        viewer.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {
        alert("Đường dẫn tài liệu không hợp lệ!");
    }
};


// ĐÓNG KHUNG XEM
window.dongKhungXem = function () {

    const viewer = document.getElementById("educationViewer");
    const frame = document.getElementById("educationViewerFrame");

    if (viewer) {
        viewer.style.display = "none";
    }

    if (frame) {
        frame.src = "about:blank";
    }
};

/* ==========================================
   BBB11 - HIỆN / ẨN ẢNH NỀN TRUNG ĐOÀN 1
   ========================================== */



window.toggleAnhNenTrungDoan = function () {
    const home = document.getElementById("homePage");
    const button = document.getElementById("toggleRegimentBgBtn");
    const image = document.getElementById("restoreHomeImage");
    const values = document.getElementById("regimentValues");

    if (!home || !button || !image || !values) return;

    const dangAn = !home.classList.contains("home-content-hidden");

    home.classList.toggle("home-content-hidden", dangAn);
    home.classList.toggle("home-bg-enabled", !dangAn);

    image.style.display = dangAn ? "flex" : "none";
    values.style.display = dangAn ? "block" : "none";

    button.style.display = dangAn ? "none" : "inline-flex";

    button.innerHTML = dangAn
        ? '<i class="fa-solid fa-eye"></i> HIỆN LẠI TRANG CHỦ'
        : '<i class="fa-solid fa-eye-slash"></i> ẨN ẢNH VÀ ỨNG DỤNG';

    button.setAttribute("aria-pressed", String(!dangAn));
};

window.hienLaiTrangChuBBB11 = function () {
    const home = document.getElementById("homePage");
    const button = document.getElementById("toggleRegimentBgBtn");
    const image = document.getElementById("restoreHomeImage");
    const values = document.getElementById("regimentValues");

    if (!home) return;

    home.classList.remove("home-content-hidden");
    home.classList.add("home-bg-enabled");

    if (image) image.style.display = "none";
    if (values) values.style.display = "none";

    if (button) {
        button.style.display = "inline-flex";
        button.innerHTML =
            '<i class="fa-solid fa-eye-slash"></i> ẨN ẢNH VÀ ỨNG DỤNG';
        button.setAttribute("aria-pressed", "true");
    }
};



(function () {
    "use strict";

    const KEY = "bbb11_gaming_pro_v2";
    let currentCertificate = null;
    let gameToken = 0;

    // Mỗi câu: [câu hỏi, đáp án, vị trí đáp án đúng, giải thích]
    const matThu = [
        ["Quân đội nhân dân Việt Nam thành lập ngày nào?", ["22/12/1944", "19/08/1945", "02/09/1945", "30/04/1975"], 0, "Ngày 22/12/1944 là ngày thành lập Quân đội nhân dân Việt Nam."],
        ["Đội Việt Nam Tuyên truyền Giải phóng quân được thành lập tại đâu?", ["Pác Bó", "Khu rừng Trần Hưng Đạo, Cao Bằng", "Tân Trào", "Điện Biên"], 1, "Đội được thành lập tại khu rừng Trần Hưng Đạo, Cao Bằng."],
        ["Ai được giao tổ chức thành lập Đội Việt Nam Tuyên truyền Giải phóng quân?", ["Phạm Văn Đồng", "Trường Chinh", "Võ Nguyên Giáp", "Tôn Đức Thắng"], 2, "Đồng chí Võ Nguyên Giáp được giao tổ chức thành lập đội."],
        ["Quốc khánh Việt Nam là ngày nào?", ["19/05", "30/04", "22/12", "02/09"], 3, "Ngày 02/09/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập."],
        ["Chiến thắng Điện Biên Phủ diễn ra vào năm nào?", ["1954", "1946", "1968", "1975"], 0, "Chiến thắng Điện Biên Phủ kết thúc ngày 07/05/1954."],
        ["Ngày sinh Chủ tịch Hồ Chí Minh là ngày nào?", ["02/09/1945", "19/05/1890", "03/02/1930", "22/12/1944"], 1, "Chủ tịch Hồ Chí Minh sinh ngày 19/05/1890."],
        ["Chiến dịch Hồ Chí Minh toàn thắng vào ngày nào?", ["07/05/1954", "19/08/1945", "30/04/1975", "02/09/1945"], 2, "Chiến dịch Hồ Chí Minh kết thúc thắng lợi ngày 30/04/1975."],
        ["Ngày thành lập Đảng Cộng sản Việt Nam là ngày nào?", ["19/05/1890", "22/12/1944", "02/09/1945", "03/02/1930"], 3, "Đảng Cộng sản Việt Nam thành lập ngày 03/02/1930."],
        ["Chiến thắng Điện Biên Phủ gắn với vị tướng nào?", ["Võ Nguyên Giáp", "Nguyễn Sơn", "Nguyễn Chí Thanh", "Hoàng Văn Thái"], 0, "Đại tướng Võ Nguyên Giáp là Tổng chỉ huy Chiến dịch Điện Biên Phủ."],
        ["Bài học quan trọng khi giải mật thư là gì?", ["Đoán thật nhanh", "Đọc kỹ quy ước và kiểm tra dữ kiện", "Chọn ngẫu nhiên", "Bỏ qua hướng dẫn"], 1, "Cần phân tích dữ kiện, quy ước và kiểm tra đáp án."],
        ["Khi gặp dữ kiện mâu thuẫn trong câu đố, nên làm gì?", ["Chọn dữ kiện đầu tiên", "Bỏ toàn bộ câu hỏi", "Đối chiếu lại các dữ kiện", "Chọn đáp án dài nhất"], 2, "Đối chiếu dữ kiện giúp tránh kết luận vội vàng."],
        ["Phẩm chất nào giúp tập thể hoàn thành nhiệm vụ?", ["Làm việc riêng lẻ", "Né tránh trách nhiệm", "Cạnh tranh thiếu lành mạnh", "Đoàn kết và trách nhiệm"], 3, "Đoàn kết và trách nhiệm tạo nên sức mạnh tập thể."],
        ["Khi chưa hiểu rõ yêu cầu của nhiệm vụ, nên làm gì?", ["Hỏi lại để xác nhận", "Tự suy đoán", "Chờ đến hết giờ", "Bỏ qua nhiệm vụ"], 0, "Xác nhận yêu cầu giúp hạn chế sai sót."],
        ["Cách nào phù hợp để kiểm tra đáp án mật thư?", ["Chọn đáp án quen thuộc", "Đối chiếu với toàn bộ manh mối", "Bỏ qua kết quả", "Chỉ đọc một dòng"], 1, "Đáp án đúng cần phù hợp với các manh mối liên quan."],
        ["Tư duy logic giúp ích điều gì?", ["Làm việc thiếu kế hoạch", "Tăng sự nhầm lẫn", "Phân tích vấn đề có trình tự", "Tránh kiểm chứng"], 2, "Tư duy logic giúp xử lý thông tin có hệ thống."],
        ["Khi làm việc nhóm, thông tin quan trọng cần được xử lý thế nào?", ["Giữ riêng cho mình", "Truyền đạt tùy ý", "Không cần xác minh", "Chia sẻ đúng người, đúng nội dung"], 3, "Thông tin cần được trao đổi rõ ràng và phù hợp trách nhiệm."],
        ["Mục đích của việc rút kinh nghiệm sau nhiệm vụ là gì?", ["Cải thiện cách thực hiện lần sau", "Tìm người để đổ lỗi", "Bỏ qua sai sót", "Kéo dài công việc"], 0, "Rút kinh nghiệm giúp phát huy ưu điểm và khắc phục hạn chế."],
        ["Khi có nhiều phương án giải câu đố, nên chọn phương án nào?", ["Phương án nghe hay nhất", "Phương án phù hợp nhiều dữ kiện nhất", "Phương án ngắn nhất", "Phương án bất kỳ"], 1, "Cần dựa vào bằng chứng và tính nhất quán của dữ kiện."],
        ["Tính kỷ luật thể hiện rõ nhất qua hành động nào?", ["Chỉ làm khi được nhắc", "Tùy tiện thay đổi quy định", "Chấp hành quy định và hoàn thành nhiệm vụ", "Tránh nhận trách nhiệm"], 2, "Kỷ luật gắn với chấp hành quy định và thực hiện trách nhiệm."],
        ["Khi phát hiện câu trả lời của mình chưa chính xác, nên làm gì?", ["Che giấu kết quả", "Tranh luận bất kể đúng sai", "Bỏ cuộc ngay", "Thừa nhận, kiểm tra và sửa lại"], 3, "Thái độ cầu thị giúp học hỏi và tiến bộ."]
    ];

    const tieuDoi = [
        ["Có nhiều việc cần hoàn thành trong buổi sáng. Bạn nên làm gì trước?", ["Làm việc mình thích", "Xếp theo mức độ quan trọng và thời hạn", "Chờ người khác nhắc", "Làm tất cả cùng lúc"], 1, "Ưu tiên giúp sử dụng thời gian hiệu quả."],
        ["Thành viên chưa hiểu nhiệm vụ được giao. Bạn nên làm gì?", ["Phê bình ngay", "Bỏ mặc", "Giải thích lại và xác nhận đã hiểu", "Giao thêm việc"], 2, "Trao đổi rõ ràng giúp mọi người nắm đúng nhiệm vụ."],
        ["Kế hoạch có nguy cơ chậm tiến độ. Bạn nên làm gì?", ["Đánh giá nguyên nhân, báo cáo và đề xuất điều chỉnh", "Im lặng", "Tự ý bỏ việc", "Đổ lỗi cho đồng đội"], 0, "Chủ động đánh giá và báo cáo giúp xử lý vấn đề kịp thời."],
        ["Hai thành viên bất đồng khi phối hợp. Bạn nên làm gì?", ["Chọn phe ngay", "Lắng nghe hai bên và thống nhất cách làm", "Dừng mọi công việc", "Để mâu thuẫn kéo dài"], 1, "Lắng nghe khách quan giúp giải quyết bất đồng."],
        ["Nhận nhiệm vụ chưa rõ thời hạn. Bạn nên làm gì?", ["Tự đoán", "Bỏ qua", "Xác nhận yêu cầu và thời hạn", "Chờ sát giờ"], 2, "Cần làm rõ yêu cầu và thời hạn trước khi triển khai."],
        ["Sau khi hoàn thành công việc, nên làm gì?", ["Rời đi ngay", "Không cần kiểm tra", "Chuyển trách nhiệm cho người khác", "Kiểm tra kết quả và báo cáo"], 3, "Kiểm tra và báo cáo giúp bảo đảm công việc hoàn tất."],
        ["Một thành viên có dấu hiệu quá tải công việc. Bạn nên làm gì?", ["Trao đổi, đánh giá khối lượng và báo cáo để phân công phù hợp", "Tiếp tục giao việc", "Phớt lờ", "Phê bình trước tập thể"], 0, "Cần xem xét khối lượng công việc và điều phối phù hợp."],
        ["Khi kế hoạch thay đổi đột xuất, ưu tiên nào là phù hợp?", ["Tiếp tục kế hoạch cũ bất kể tình hình", "Cập nhật thông tin và điều chỉnh theo chỉ đạo", "Tự ý hủy nhiệm vụ", "Không thông báo cho ai"], 1, "Cần cập nhật tình hình và điều chỉnh theo thẩm quyền."],
        ["Muốn tổ chức công việc hiệu quả, cần có gì?", ["Chỉ dựa vào trí nhớ", "Không cần phân công", "Mục tiêu, thời hạn và trách nhiệm rõ ràng", "Thay đổi liên tục"], 2, "Mục tiêu và trách nhiệm rõ ràng giúp phối hợp tốt hơn."],
        ["Khi phát hiện sai sót trong báo cáo, bạn nên làm gì?", ["Giấu sai sót", "Đổ lỗi cho người khác", "Gửi nguyên bản", "Kiểm tra, sửa đúng và báo cáo theo quy định"], 3, "Thông tin chính xác là nền tảng của báo cáo đáng tin cậy."],
        ["Một thành viên có sáng kiến cải tiến công việc. Bạn nên làm gì?", ["Lắng nghe và xem xét tính khả thi", "Bác bỏ ngay", "Không cho trình bày", "Tự nhận sáng kiến"], 0, "Sáng kiến nên được đánh giá khách quan và phù hợp quy định."],
        ["Khi giao việc, điều gì giúp hạn chế hiểu nhầm?", ["Chỉ nói chung chung", "Nêu rõ nội dung, kết quả cần đạt và thời hạn", "Không cho đặt câu hỏi", "Giao việc qua lời đồn"], 1, "Yêu cầu rõ ràng giúp người nhận thực hiện đúng."],
        ["Khi thời gian hạn chế, cách làm nào phù hợp?", ["Làm việc không theo thứ tự", "Bỏ qua mọi kiểm tra", "Ưu tiên việc thiết yếu và theo dõi tiến độ", "Chờ người khác quyết định mọi việc"], 2, "Ưu tiên và theo dõi tiến độ giúp kiểm soát thời gian."],
        ["Khi xảy ra tình huống vượt quá thẩm quyền, nên làm gì?", ["Tự quyết mọi việc", "Không thông báo", "Trì hoãn vô thời hạn", "Báo cáo người có trách nhiệm và làm theo quy định"], 3, "Vấn đề vượt thẩm quyền cần được báo cáo đúng cấp."],
        ["Để duy trì tinh thần tập thể, cách nào hiệu quả?", ["Tôn trọng, phối hợp và hỗ trợ nhau", "Chỉ trích thường xuyên", "Giấu thông tin", "Chỉ ghi nhận lỗi"], 0, "Tôn trọng và hỗ trợ giúp tăng sự gắn kết."],
        ["Khi nhận góp ý về cách tổ chức công việc, nên làm gì?", ["Bỏ ngoài tai", "Lắng nghe và đánh giá để cải thiện", "Phản ứng ngay", "Tránh trao đổi"], 1, "Góp ý mang lại cơ hội điều chỉnh và tiến bộ."],
        ["Một nhiệm vụ có nhiều bước phụ thuộc nhau. Bạn nên làm gì?", ["Thực hiện ngẫu nhiên", "Bỏ bước khó", "Sắp xếp trình tự và xác định điểm kiểm tra", "Chờ đến phút cuối"], 2, "Trình tự rõ ràng giúp hạn chế việc phải làm lại."],
        ["Khi thông tin quan trọng chưa được xác minh, nên làm gì?", ["Khẳng định ngay", "Chuyển tiếp như sự thật", "Tự thêm chi tiết", "Xác minh nguồn trước khi sử dụng"], 3, "Xác minh giúp tránh truyền đạt thông tin sai lệch."],
        ["Biểu hiện của người có trách nhiệm là gì?", ["Chủ động thực hiện và báo cáo kết quả", "Tránh việc khó", "Chờ nhắc nhiều lần", "Đổ lỗi khi có sai sót"], 0, "Người có trách nhiệm chủ động thực hiện và chịu trách nhiệm về công việc."],
        ["Sau một ngày làm việc, cách nào giúp ngày tiếp theo hiệu quả hơn?", ["Không xem lại công việc", "Tổng kết kết quả và lập kế hoạch tiếp theo", "Để tồn đọng không kiểm tra", "Làm theo cảm hứng"], 1, "Tổng kết và lập kế hoạch giúp cải thiện hiệu quả."]
    ];

    function safeHTML(value) {
        return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
            return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
        });
    }

    function getData() {
        try {
            const d = JSON.parse(localStorage.getItem(KEY) || "{}");
            return {
                matThu: Number(d.matThu) || 0,
                tieuDoi: Number(d.tieuDoi) || 0,
                plays: Number(d.plays) || 0,
                best: Number(d.best) || 0
            };
        } catch (e) {
            return {matThu:0,tieuDoi:0,plays:0,best:0};
        }
    }

    function putData(d) {
        try { localStorage.setItem(KEY, JSON.stringify(d)); }
        catch (e) { console.warn("Không lưu được thành tích", e); }
    }

    function titleFor(percent) {
        if (percent >= 90) return {name:"CHIẾN BINH TRÍ TUỆ", icon:"🏆", level:"Huyền thoại"};
        if (percent >= 75) return {name:"CHIẾN SĨ ƯU TÚ", icon:"🥇", level:"Xuất sắc"};
        if (percent >= 60) return {name:"CHIẾN SĨ TRIỂN VỌNG", icon:"🥈", level:"Tiến bộ"};
        return {name:"NGƯỜI CHINH PHỤC", icon:"🎖️", level:"Hoàn thành"};
    }

    function addStyle() {
        if (document.getElementById("bbb11GamingUltimateCSS")) return;
        const s = document.createElement("style");
        s.id = "bbb11GamingUltimateCSS";
        s.textContent = `
        .bbb11-ultimate{--red:#fa4545;--gold:#ffd166;color:#f5f7ff!important;padding:clamp(16px,3vw,32px)!important;background:radial-gradient(ellipse at 0 0,#7c262744,transparent 45%),radial-gradient(ellipse at 100% 100%,#9b762522,transparent 40%),#10131c!important;border:1px solid #ffffff15!important;border-radius:24px!important;font-family:Segoe UI,Arial,sans-serif;box-shadow:0 20px 60px #0003!important}
        .bbb11-ultimate *{box-sizing:border-box}
        .bbb11-ultimate .hero{text-align:center;padding:12px 8px 25px;border-bottom:1px solid #ffffff18;margin-bottom:25px}
        .bbb11-ultimate .tag{display:inline-block;padding:8px 14px;color:var(--gold);border:1px solid #ffd16655;background:#ffd16612;border-radius:30px;font-size:11px;font-weight:900;letter-spacing:2px}
        .bbb11-ultimate h2{color:#fff!important;font-size:clamp(25px,4vw,38px);font-weight:900;margin:16px 0 10px}
        .bbb11-ultimate p{color:#c3cada!important;line-height:1.8}
        .bbb11-ultimate .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
        .bbb11-ultimate .card,.bbb11-ultimate .panel{min-width:0;padding:24px;color:#f5f7ff;background:linear-gradient(145deg,#252b3c,#171b27);border:1px solid #ffffff18;border-radius:18px;box-shadow:0 12px 30px #0002}
        .bbb11-ultimate .card{display:flex;flex-direction:column;align-items:flex-start;border-top:3px solid var(--gold);transition:transform .2s,border-color .2s}
        .bbb11-ultimate .card:hover{transform:translateY(-4px);border-color:#ffd16680}
        .bbb11-ultimate .gameicon{display:grid;place-items:center;width:62px;height:62px;border-radius:17px;background:#fa45451b;border:1px solid #ffd16635;font-size:32px;margin-bottom:18px}
        .bbb11-ultimate .label{color:var(--gold);font-size:11px;font-weight:900;letter-spacing:1.5px}
        .bbb11-ultimate h3{color:#fff!important;font-size:21px;line-height:1.5;margin:12px 0}
        .bbb11-ultimate .scorebox{padding:10px 12px;background:#ffd16612;border:1px solid #ffd16635;border-radius:10px;color:var(--gold);margin:8px 0 18px;font-size:13px}
        .bbb11-ultimate .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:45px;padding:12px 15px;margin-top:8px;color:#fff;background:linear-gradient(110deg,#ff4545,#b91f36);border:1px solid #ff766d;border-radius:11px;font-weight:900;font-size:13px;cursor:pointer;transition:filter .2s,transform .2s}
        .bbb11-ultimate .btn:hover{filter:brightness(1.13);transform:translateY(-2px)}
        .bbb11-ultimate .btn.secondary{background:#ffffff0a;border-color:#ffffff28}
        .bbb11-ultimate .nameinput{width:100%;padding:12px 14px;background:#111520;border:1px solid #ffffff2b;border-radius:10px;color:#fff;font-size:15px}
        .bbb11-ultimate .option{display:block;width:100%;text-align:left;padding:14px 16px;margin:10px 0;color:#edf0fa;background:#ffffff08;border:1px solid #ffffff20;border-radius:11px;cursor:pointer;line-height:1.6}
        .bbb11-ultimate .option:hover:not(:disabled){border-color:var(--gold);background:#ffd16612}
        .bbb11-ultimate .option:disabled{cursor:default;opacity:1}
        .bbb11-ultimate .progress{height:8px;overflow:hidden;background:#ffffff16;border-radius:20px;margin:15px 0 22px}
        .bbb11-ultimate .progress div{height:100%;background:linear-gradient(90deg,#ff4545,#ffd166);transition:width .3s}
        .bbb11-ultimate .feedback{padding:16px;margin-top:18px;background:#ffffff08;border:1px solid #ffffff20;border-radius:12px}
        .bbb11-ultimate .certificate{margin-top:24px;padding:clamp(20px,4vw,42px);text-align:center;color:#392716;background:linear-gradient(135deg,#fff9e9,#f7e4b2);border:5px double #b58b35;border-radius:12px}
        .bbb11-ultimate .certificate h2,.bbb11-ultimate .certificate h3{color:#7c241d!important}
        .bbb11-ultimate .certificate .recipient{font-family:Georgia,serif;font-size:clamp(24px,4vw,36px);font-weight:bold;color:#7c241d;overflow-wrap:anywhere}
        .bbb11-ultimate .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:20px 0}
        .bbb11-ultimate .stat{padding:14px 8px;background:#ffffff09;border:1px solid #ffffff16;border-radius:12px;text-align:center}
        .bbb11-ultimate .stat strong{display:block;font-size:22px;color:var(--gold);margin-bottom:5px}
        .bbb11-ultimate .footer{text-align:center;margin-top:25px;padding-top:20px;border-top:1px solid #ffffff18;color:#c3cada;font-size:11px;font-weight:800;letter-spacing:1.3px}
        @media(max-width:700px){.bbb11-ultimate .grid{grid-template-columns:1fr}.bbb11-ultimate .card,.bbb11-ultimate .panel{padding:18px}.bbb11-ultimate .stats{grid-template-columns:1fr}}
        @media(prefers-reduced-motion:reduce){.bbb11-ultimate *{transition:none!important}}
        @media print{body *{visibility:hidden!important}#bbb11CertificatePrint,#bbb11CertificatePrint *{visibility:visible!important}#bbb11CertificatePrint{position:absolute;left:0;top:0;width:100%;margin:0!important;box-shadow:none!important}}
        `;
        document.head.appendChild(s);
    }

    function mount(html) {
        const target = document.getElementById("pageContent") ||
                       document.getElementById("mainContent");
        if (!target) {
            alert("Không tìm thấy khu vực hiển thị mini game.");
            return false;
        }
        target.innerHTML = html;
        target.scrollIntoView({behavior:"smooth",block:"start"});
        return true;
    }

    function dashboard() {
        addStyle();
        const d = getData();
        const savedName = localStorage.getItem("bbb11_gaming_player_name") || "";
        mount(`
        <div class="page-box bbb11-ultimate">
            <div class="hero">
                <div class="tag">BBB11 · GAMING & HONOR SYSTEM</div>
                <h2>🎮 ĐẤU TRƯỜNG TRÍ TUỆ</h2>
                <p>Vượt thử thách · Khẳng định bản lĩnh · Nhận danh hiệu</p>
            </div>

            <label for="bbb11PlayerName">Tên người nhận bằng khen</label>
            <input class="nameinput" id="bbb11PlayerName" maxlength="80"
                placeholder="Nhập họ tên của bạn" value="${safeHTML(savedName)}">

            <div class="stats">
                <div class="stat"><strong>${d.plays}</strong>Lượt hoàn thành</div>
                <div class="stat"><strong>${d.best}%</strong>Thành tích tốt nhất</div>
                <div class="stat"><strong>${d.matThu+d.tieuDoi}</strong>Tổng điểm tích lũy</div>
            </div>

            <div class="grid">
                <div class="card">
                    <div class="gameicon">🧩</div>
                    <div class="label">THỬ THÁCH 01 · 20 CÂU</div>
                    <h3>Giải mã mật thư</h3>
                    <p>Kiến thức lịch sử, truyền thống, tư duy logic và xử lý dữ kiện.</p>
                    <div class="scorebox">🏆 Điểm tích lũy: <strong>${d.matThu}</strong></div>
                    <button class="btn" onclick="window.batDauMatThuBBB11()">▶ BẮT ĐẦU GIẢI MÃ</button>
                </div>
                <div class="card">
                    <div class="gameicon">🎯</div>
                    <div class="label">THỬ THÁCH 02 · 20 CÂU</div>
                    <h3>Một ngày làm tiểu đội trưởng</h3>
                    <p>Rèn luyện kỹ năng tổ chức, quản lý thời gian và phối hợp tập thể.</p>
                    <div class="scorebox">🏆 Điểm tích lũy: <strong>${d.tieuDoi}</strong></div>
                    <button class="btn" onclick="window.batDauTieuDoiBBB11()">▶ BẮT ĐẦU THỬ THÁCH</button>
                </div>
            </div>
            <div id="bbb11GameStage"></div>
            <div class="footer">★ ĐẠI ĐỘI 11 · HỌC TẬP VÀ RÈN LUYỆN</div>
        </div>`);
    }

    function start(game) {
        const token = ++gameToken;
        const questions = (game === "matThu" ? matThu : tieuDoi)
            .map(q => ({q:q[0],a:q[1],c:q[2],explain:q[3]}))
            .sort(() => Math.random() - 0.5);

        const input = document.getElementById("bbb11PlayerName");
        const existingName = input ? input.value.trim() :
            (localStorage.getItem("bbb11_gaming_player_name") || "");

        const player = existingName || "Chiến sĩ BBB11";

        try {
            localStorage.setItem("bbb11_gaming_player_name", player);
        } catch (e) {}

        let points = 0;
        let index = 0;
        let locked = false;

        const stage = document.getElementById("bbb11GameStage");
        if (!stage) {
            alert("Hãy mở danh mục Mini Game trước khi bắt đầu.");
            return;
        }

        function renderQuestion() {
            if (token !== gameToken) return;

            if (index >= questions.length) {
                finish();
                return;
            }

            locked = false;
            const item = questions[index];

            stage.innerHTML = `
                <div class="panel" style="margin-top:24px">
                    <div class="label">${game === "matThu" ? "🧩 GIẢI MÃ MẬT THƯ" : "🎯 THỬ THÁCH TIỂU ĐỘI TRƯỞNG"}</div>
                    <h3>Câu ${index+1}/${questions.length}</h3>
                    <p>Thí sinh: <strong>${safeHTML(player)}</strong> · Điểm lượt chơi: <strong>${points}</strong></p>
                    <div class="progress"><div style="width:${index/questions.length*100}%"></div></div>
                    <h3>${safeHTML(item.q)}</h3>
                    <div id="bbb11Options">
                        ${item.a.map((a,i)=>`<button type="button" class="option" data-index="${i}">${String.fromCharCode(65+i)}. ${safeHTML(a)}</button>`).join("")}
                    </div>
                    <div id="bbb11Feedback" aria-live="polite"></div>
                </div>`;

            stage.querySelectorAll("[data-index]").forEach(btn => {
                btn.addEventListener("click", () => {
                    if (locked || token !== gameToken) return;
                    locked = true;

                    const chosen = Number(btn.dataset.index);
                    const correct = chosen === item.c;
                    if (correct) points += 10;

                    stage.querySelectorAll("[data-index]").forEach(b => {
                        b.disabled = true;
                        const n = Number(b.dataset.index);
                        if (n === item.c) {
                            b.style.borderColor = "#4ade80";
                            b.style.background = "#14532d";
                        } else if (n === chosen) {
                            b.style.borderColor = "#f87171";
                            b.style.background = "#7f1d1d";
                        }
                    });

                    const feedback = document.getElementById("bbb11Feedback");
                    feedback.innerHTML = `
                        <div class="feedback">
                            <strong>${correct ? "✅ Chính xác! +10 điểm" : "💡 Chưa chính xác"}</strong>
                            <p>${safeHTML(item.explain)}</p>
                            <button class="btn" id="bbb11Next">${index+1 === questions.length ? "🏆 XEM KẾT QUẢ" : "CÂU TIẾP THEO →"}</button>
                        </div>`;

                    document.getElementById("bbb11Next").addEventListener("click", () => {
                        index++;
                        renderQuestion();
                    });
                });
            });
        }

        function finish() {
            if (token !== gameToken) return;

            const percent = Math.round(points / (questions.length * 10) * 100);
            const award = titleFor(percent);
            const d = getData();
            d[game] += points;
            d.plays++;
            d.best = Math.max(d.best, percent);
            putData(d);

            currentCertificate = {
                player:player,
                game:game === "matThu" ? "Giải mã mật thư" : "Một ngày làm tiểu đội trưởng",
                points:points,
                max:questions.length*10,
                percent:percent,
                award:award,
                date:new Date().toLocaleDateString("vi-VN")
            };

            stage.innerHTML = `
                <div class="panel" style="margin-top:24px;text-align:center">
                    <div style="font-size:54px">${award.icon}</div>
                    <div class="label">THỬ THÁCH ĐÃ HOÀN THÀNH</div>
                    <h3>${award.name}</h3>
                    <div class="stats">
                        <div class="stat"><strong>${points}</strong>Điểm đạt được</div>
                        <div class="stat"><strong>${percent}%</strong>Tỷ lệ chính xác</div>
                        <div class="stat"><strong>${questions.length}</strong>Số câu hỏi</div>
                    </div>
                    <p>${percent >= 90 ? "Thành tích xuất sắc! Bạn đã chinh phục thử thách." : percent >= 75 ? "Thành tích rất tốt! Hãy tiếp tục phát huy." : percent >= 60 ? "Bạn đã hoàn thành tốt và có thể tiến bộ hơn." : "Hoàn thành là bước đầu. Hãy luyện tập và thử sức lần nữa."}</p>
                    <button class="btn" onclick="window.xemBangKhenBBB11()">🎖️ XEM BẰNG KHEN</button>
                    <button class="btn secondary" onclick="window.moMiniGameBBB11()">↩ VỀ DANH MỤC GAME</button>
                </div>`;

            const scoreElement = document.getElementById(
                game === "matThu" ? "bbb11ScoreMatThu" : "bbb11ScoreTieuDoi"
            );
            if (scoreElement) scoreElement.textContent = d[game];
        }

        renderQuestion();
    }

    window.batDauMatThuBBB11 = () => start("matThu");
    window.batDauTieuDoiBBB11 = () => start("tieuDoi");

    window.xemBangKhenBBB11 = function () {
        if (!currentCertificate) {
            alert("Bạn cần hoàn thành một lượt chơi trước.");
            return;
        }

        const c = currentCertificate;
        const stage = document.getElementById("bbb11GameStage");
        if (!stage) return;

        stage.innerHTML = `
            <div class="certificate" id="bbb11CertificatePrint">
                <div style="font-size:45px">🏅</div>
                <div style="font-weight:bold;letter-spacing:3px">ĐẠI ĐỘI 11</div>
                <h2>GIẤY CHỨNG NHẬN THÀNH TÍCH</h2>
                <p>Trao tặng cho đồng chí</p>
                <div class="recipient">${safeHTML(c.player)}</div>
                <p>Đã hoàn thành thử thách: <strong>${safeHTML(c.game)}</strong></p>
                <div style="font-size:38px;margin:15px">${c.award.icon}</div>
                <h3>${c.award.name}</h3>
                <p>Điểm số: <strong>${c.points}/${c.max}</strong> · Tỷ lệ chính xác: <strong>${c.percent}%</strong></p>
                <p>Ngày hoàn thành: ${safeHTML(c.date)}</p>
                <p style="font-style:italic">Ghi nhận tinh thần học tập, rèn luyện và chinh phục thử thách.</p>
                <div style="margin-top:30px;border-top:1px solid #b58b35;padding-top:15px;font-weight:bold">
                    HỌC TẬP TỐT · RÈN LUYỆN TỐT · HOÀN THÀNH NHIỆM VỤ
                </div>
            </div>
            <button class="btn" onclick="window.inBangKhenBBB11()">🖨️ IN / LƯU PDF</button>
            <button class="btn secondary" onclick="window.moMiniGameBBB11()">↩ VỀ DANH MỤC GAME</button>
        `;

        stage.scrollIntoView({behavior:"smooth",block:"start"});
    };

    window.inBangKhenBBB11 = function () {
        if (!currentCertificate) return;
        const c = currentCertificate;
        const w = window.open("", "_blank");

        if (!w) {
            alert("Trình duyệt đã chặn cửa sổ in. Hãy cho phép cửa sổ bật lên rồi thử lại.");
            return;
        }

        w.document.write(`<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Bằng khen BBB11</title>
        <style>
        body{font-family:Georgia,serif;background:#fff9e9;padding:30px;color:#392716}
        .cert{max-width:850px;margin:0 auto;text-align:center;border:8px double #b58b35;padding:50px 30px}
        h1{color:#7c241d;font-size:32px}h2{color:#7c241d}
        .name{font-size:36px;color:#7c241d;font-weight:bold;margin:25px 0}
        .medal{font-size:60px}p{line-height:1.8}
        @media print{body{padding:0}.cert{max-width:none;min-height:80vh}}
        </style></head><body><div class="cert">
        <div class="medal">${c.award.icon}</div>
        <h2>ĐẠI ĐỘI 11</h2><h1>GIẤY CHỨNG NHẬN THÀNH TÍCH</h1>
        <p>Trao tặng cho đồng chí</p>
        <div class="name">${safeHTML(c.player)}</div>
        <p>Đã hoàn thành thử thách <strong>${safeHTML(c.game)}</strong></p>
        <h2>${c.award.name}</h2>
        <p>Điểm số: <strong>${c.points}/${c.max}</strong></p>
        <p>Tỷ lệ chính xác: <strong>${c.percent}%</strong></p>
        <p>Ngày hoàn thành: ${safeHTML(c.date)}</p>
        <p><em>Ghi nhận tinh thần học tập, rèn luyện và chinh phục thử thách.</em></p>
        <hr><p><strong>HỌC TẬP TỐT · RÈN LUYỆN TỐT · HOÀN THÀNH NHIỆM VỤ</strong></p>
        </div><script>window.onload=function(){window.print()}<\/script></body></html>`);
        w.document.close();
    };

    window.moMiniGameBBB11 = dashboard;

})();

/* ===== MINI GAME BBB11 ===== */

window.miniGamePage = function () {
    return `
        <section class="bbb11-game-page">
            <h2>
                <i class="fa-solid fa-gamepad"></i>
                MINI GAME BBB11
            </h2>

            <p>
                Khu huấn luyện mô phỏng, học tập lịch sử
                và rèn luyện kỹ năng ra quyết định.
            </p>

            <div class="bbb11-game-actions">
                <button type="button"
                        class="menu-btn"
                        onclick="moGameNgoaiBBB11()">
                    <i class="fa-solid fa-up-right-from-square"></i>
                    Mở game
                </button>
            </div>

            <div class="bbb11-game-frame">
                <iframe
                    src="https://giaimalichsu.thuvienquandoi.vn"
                    title="Mini game BBB11"
                    loading="lazy"
                    allowfullscreen>
                </iframe>
            </div>
        </section>
    `;
};

window.moGameNgoaiBBB11 = function () {
    window.open(
        "https://giaimalichsu.thuvienquandoi.vn",
        "_blank",
        "noopener,noreferrer"
    );
};

window.moMiniGameBBB11 = function () {
    if (typeof window.showPage !== "function") {
        alert("Lỗi: Không tìm thấy hàm showPage().");
        return;
    }

    window.showPage("minigame");
};

window.moGameNgoaiBBB11 = function () {
    window.open(
        "https://giaimalichsu.thuvienquandoi.vn",
        "_blank",
        "noopener,noreferrer"
    );
};

// ==========================================
// THU PHÓNG NGHỊ QUYẾT BBB11
// HỖ TRỢ ĐIỆN THOẠI VÀ MÁY TÍNH
// ==========================================

window.bbb11MucZoomNghiQuyet = 100;

window.bbb11DatZoom = function (value) {
    const zoom = Math.max(
        50,
        Math.min(200, Number(value) || 100)
    );

    window.bbb11MucZoomNghiQuyet = zoom;

    const range = document.getElementById("resolutionZoomRange");
    const label = document.getElementById("resolutionZoomLabel");
    const content = document.getElementById("resolutionReaderContent");

    if (range) range.value = zoom;
    if (label) label.textContent = zoom + "%";

    // Phóng to văn bản HTML
    if (content) {
        content.style.fontSize = (16 * zoom / 100) + "px";
        content.style.lineHeight = "1.6";
        content.style.maxWidth = "100%";
        content.style.boxSizing = "border-box";
        content.style.overflowWrap = "anywhere";
    }
};

window.bbb11DoiZoom = function (delta) {
    const range = document.getElementById("resolutionZoomRange");
    const current = range
        ? Number(range.value)
        : window.bbb11MucZoomNghiQuyet;

    window.bbb11DatZoom(current + delta);
};

// Đặt lại zoom
window.bbb11DatLaiZoomNghiQuyet = function () {
    window.bbb11DatZoom(100);
};

function aiGeneratorPage() {
  return `
    <div class="page-box" id="bbb11AIGenerator">
      <h2>
        <i class="fa-solid fa-brain"></i>
        AI TẠO CÂU HỎI BBB11
      </h2>

      <p>
        Nhập chủ đề để AI tự tạo 50 câu trắc nghiệm,
        kèm đáp án đúng và giải thích.
      </p>

      <label for="bbb11QuizTopic">Chủ đề cần ôn tập</label>

      <textarea
        id="bbb11QuizTopic"
        rows="3"
        maxlength="500"
        placeholder="Ví dụ: Kiến thức tin học cơ bản..."
        style="width:100%;box-sizing:border-box;margin:10px 0;padding:12px;"
      ></textarea>

      <button
        type="button"
        class="menu-btn"
        onclick="taoBoCauHoiBBB11()"
      >
        <i class="fa-solid fa-wand-magic-sparkles"></i>
        TẠO 50 CÂU HỎI
      </button>

      <p id="bbb11QuizStatus" role="status">
        Sẵn sàng tạo câu hỏi.
      </p>

      <div id="bbb11QuizResults"></div>

      <button
        type="button"
        class="menu-btn"
        id="bbb11QuizGrade"
        style="display:none"
        onclick="chamDiemBBB11()"
      >
        CHẤM ĐIỂM VÀ XEM ĐÁP ÁN
      </button>

      <p id="bbb11QuizScore"></p>
    </div>
  `;
}

window.aiGeneratorPage = aiGeneratorPage;

window.bbb11GeneratedQuestions = [];

function escapeBBB11HTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

async function taoBoCauHoiBBB11() {
  const topic = document
    .getElementById("bbb11QuizTopic")?.value.trim();

  const status = document.getElementById("bbb11QuizStatus");
  const results = document.getElementById("bbb11QuizResults");
  const gradeButton = document.getElementById("bbb11QuizGrade");
  const score = document.getElementById("bbb11QuizScore");

  if (!topic) {
    alert("Bạn hãy nhập chủ đề cần tạo câu hỏi.");
    return;
  }

  if (topic.length > 500) {
    alert("Chủ đề không được vượt quá 500 ký tự.");
    return;
  }

  const workerURL =
    "https://bbb11-ai-assistant.ngvu26714.workers.dev/";

  const questions = [];

  window.bbb11GeneratedQuestions = [];
  results.replaceChildren();
  score.textContent = "";
  gradeButton.style.display = "none";

  const button = document.querySelector(
    '#bbb11AIGenerator button[onclick="taoBoCauHoiBBB11()"]'
  );

  if (button) button.disabled = true;

  try {
    for (let batch = 0; batch < 5; batch++) {
      status.textContent =
        `Đang tạo câu hỏi: lượt ${batch + 1}/5...`;

      const response = await fetch(workerURL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          action: "generate_quiz",
          topic,
          batchIndex: batch
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || `Lỗi máy chủ: ${response.status}`
        );
      }

      if (!Array.isArray(data.questions) ||
          data.questions.length !== 10) {
        throw new Error(
          `Lượt ${batch + 1} không trả đủ 10 câu.`
        );
      }

      questions.push(...data.questions);

      status.textContent =
        `Đã tạo ${questions.length}/50 câu hỏi.`;
    }

    window.bbb11GeneratedQuestions = questions;
    hienThiCauHoiBBB11(questions);

    status.textContent =
      "Đã tạo xong 50 câu hỏi. Hãy chọn đáp án.";

    gradeButton.style.display = "block";

  } catch (error) {
    window.bbb11GeneratedQuestions = questions;

    status.textContent =
      error.message +
      (questions.length
        ? ` Đã nhận được ${questions.length} câu.`
        : "");

    if (questions.length) {
      hienThiCauHoiBBB11(questions);
      gradeButton.style.display = "block";
    }

    console.error("BBB11 Quiz:", error);

  } finally {
    if (button) button.disabled = false;
  }
}

function hienThiCauHoiBBB11(questions) {
  const results = document.getElementById("bbb11QuizResults");

  results.innerHTML = questions.map((q, index) => `
    <section class="page-box bbb11-ai-question"
      style="margin:16px 0;padding:16px;">

      <h3>
        Câu ${index + 1}. ${escapeBBB11HTML(q.question)}
      </h3>

      ${q.options.map(option => `
        <label style="
          display:flex;
          gap:10px;
          align-items:flex-start;
          padding:10px;
          cursor:pointer;
        ">
          <input
            type="radio"
            name="bbb11-ai-q-${index}"
            value="${option.label}"
          >
          <span>
            <strong>${option.label}.</strong>
            ${escapeBBB11HTML(option.text)}
          </span>
        </label>
      `).join("")}

      <div
        id="bbb11-ai-explain-${index}"
        style="display:none;margin-top:12px;padding:12px;"
      ></div>
    </section>
  `).join("");
}

function chamDiemBBB11() {
  const questions = window.bbb11GeneratedQuestions;
  let correct = 0;

  if (!questions.length) {
    alert("Chưa có câu hỏi để chấm.");
    return;
  }

  questions.forEach((q, index) => {
    const selected = document.querySelector(
      `input[name="bbb11-ai-q-${index}"]:checked`
    );

    const isCorrect = selected?.value === q.answer;

    if (isCorrect) correct++;

    const explanation = document.getElementById(
      `bbb11-ai-explain-${index}`
    );

    explanation.style.display = "block";
    explanation.textContent =
      `Đáp án đúng: ${q.answer}. ` +
      (isCorrect
        ? "Bạn trả lời đúng. "
        : "Bạn chưa trả lời đúng. ") +
      `Giải thích: ${q.explanation}`;
  });

  const unanswered = questions.filter((q, index) =>
    !document.querySelector(
      `input[name="bbb11-ai-q-${index}"]:checked`
    )
  ).length;

  document.getElementById("bbb11QuizScore").textContent =
    `Kết quả: ${correct}/${questions.length} câu đúng` +
    (unanswered ? `. Chưa trả lời: ${unanswered} câu.` : ".");
}

window.taoBoCauHoiBBB11 = taoBoCauHoiBBB11;
window.hienThiCauHoiBBB11 = hienThiCauHoiBBB11;
window.chamDiemBBB11 = chamDiemBBB11;

/* =====================================================
   BBB11 - TRUYỀN THỐNG QUÂN ĐỘI NHÂN DÂN VIỆT NAM
   Giao diện hiện đại - Video - Dòng thời gian lịch sử
===================================================== */

window.manualPage = function () {
    return `
    <div class="page-box tradition-modern">

        <style>
            .tradition-modern {
                --army: #173d2b;
                --army2: #24563b;
                --gold: #f4c95d;
                color: #f7f8f4;
                font-family: Arial, sans-serif;
            }

            .tradition-modern * {
                box-sizing: border-box;
            }

       
/* ẢNH BÌA TRUYỀN THỐNG QUÂN ĐỘI */
.tradition-modern .tradition-hero {
    position: relative;
    width: 100%;
    height: clamp(280px, 36vw, 500px);
    padding: 0;
    margin: 0 0 22px;
    overflow: hidden;
    border: none;
    border-radius: 20px;
    background: #173d2b;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16);
}

.tradition-modern .tradition-hero-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 40%;
    transition: transform 0.5s ease;
}

.tradition-modern .tradition-hero:hover .tradition-hero-image {
    transform: scale(1.025);
}

@media (max-width: 720px) {
    .tradition-modern .tradition-hero {
        height: 260px;
        border-radius: 13px;
    }
}

@media (max-width: 480px) {
    .tradition-modern .tradition-hero {
        height: 210px;
    }
}


            .tradition-stats {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 14px;
                margin: 18px 0 30px;
            }

            .tradition-stat {
                padding: 20px 14px;
                text-align: center;
                border-radius: 16px;
                background: #fff;
                color: #203b2b;
                border: 1px solid #e3e9e2;
            }

            .tradition-stat strong {
                display: block;
                color: #a67815;
                font-size: 25px;
                margin-bottom: 8px;
            }

            .tradition-stat span {
                font-size: 13px;
                line-height: 1.5;
            }

            .tradition-section {
                margin: 30px 0;
            }

            .tradition-heading {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 16px;
            }

            .tradition-heading .heading-icon {
                display: grid;
                place-items: center;
                width: 44px;
                height: 44px;
                flex-shrink: 0;
                border-radius: 13px;
                background: #e8f0e8;
                color: #1d5135;
                font-size: 20px;
            }

            .tradition-heading h2 {
                color: #1b432d;
                font-size: clamp(19px, 3vw, 25px);
                margin: 0 0 5px;
            }

            .tradition-heading p {
                color: #627166;
                margin: 0;
                font-size: 13px;
            }

            .tradition-video-layout {
                display: grid;
                grid-template-columns: minmax(0, 1.6fr) minmax(230px, 1fr);
                gap: 18px;
            }

            .tradition-player {
                overflow: hidden;
                border-radius: 18px;
                background: #101713;
                box-shadow: 0 12px 28px rgba(0,0,0,.15);
            }

            .tradition-player iframe {
                display: block;
                width: 100%;
                aspect-ratio: 16 / 9;
                border: 0;
            }

            .tradition-player-info {
                padding: 18px;
                color: #fff;
            }

            .tradition-player-info h3 {
                margin: 0 0 9px;
                color: var(--gold);
                font-size: 18px;
            }

            .tradition-player-info p {
                color: #d5ddd6;
                line-height: 1.7;
                font-size: 14px;
                margin: 0;
            }

            .tradition-video-list {
                display: grid;
                gap: 10px;
                align-content: start;
            }

            .tradition-video-btn {
                display: flex;
                align-items: center;
                gap: 12px;
                width: 100%;
                padding: 14px;
                text-align: left;
                cursor: pointer;
                border: 1px solid #dce5dc;
                border-radius: 13px;
                background: #fff;
                color: #20382a;
                transition: .2s ease;
            }

            .tradition-video-btn:hover {
                border-color: #b18b2d;
                background: #f8f5e9;
                transform: translateY(-2px);
            }

            .tradition-video-btn .play-icon {
                display: grid;
                place-items: center;
                width: 42px;
                height: 42px;
                flex-shrink: 0;
                color: #fff;
                background: #24563b;
                border-radius: 12px;
            }

            .tradition-video-btn strong {
                display: block;
                font-size: 14px;
                margin-bottom: 5px;
            }

            .tradition-video-btn small {
                color: #637367;
                line-height: 1.4;
            }

            .tradition-timeline {
                position: relative;
                display: grid;
                gap: 14px;
            }

            .tradition-event {
                display: grid;
                grid-template-columns: 105px minmax(0, 1fr);
                gap: 17px;
                padding: 20px;
                background: #fff;
                color: #26392c;
                border: 1px solid #e1e8df;
                border-radius: 16px;
                box-shadow: 0 5px 18px rgba(20,50,30,.05);
            }

            .tradition-event-date {
                align-self: start;
                padding: 12px 8px;
                text-align: center;
                color: #fff;
                background: #214d34;
                border-radius: 12px;
                font-weight: 800;
                line-height: 1.5;
            }

            .tradition-event h3 {
                color: #204b32;
                font-size: 17px;
                margin: 0 0 8px;
            }

            .tradition-event p {
                color: #59685d;
                font-size: 14px;
                line-height: 1.8;
                margin: 0;
            }

            .tradition-quote {
                padding: 25px;
                border-left: 5px solid #d2a83f;
                border-radius: 12px;
                color: #fff;
                background: linear-gradient(120deg, #173d2b, #2b6243);
                line-height: 1.9;
            }

            .tradition-quote strong {
                color: #f4d47c;
            }

            .tradition-note {
                margin-top: 14px;
                color: #6b766d;
                font-size: 12px;
                line-height: 1.7;
            }

            @media (max-width: 720px) {
                .tradition-video-layout {
                    grid-template-columns: 1fr;
                }

                .tradition-stats {
                    grid-template-columns: 1fr;
                }

                .tradition-event {
                    grid-template-columns: 78px minmax(0, 1fr);
                    gap: 12px;
                    padding: 13px;
                }

                .tradition-event-date {
                    font-size: 12px;
                }

                .tradition-hero {
                    padding: 25px 19px;
                }
            }
        </style>

        <!-- BANNER CHÍNH -->
        
<!-- BANNER ẢNH TRUYỀN THỐNG QUÂN ĐỘI -->
<section class="tradition-hero">
    <img
        class="tradition-hero-image"
        src="https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/admin@gmali.com/truyen-thong-quan-doi.jpg"
        alt="Truyền thống Quân đội nhân dân Việt Nam"
        loading="eager"
    >
</section>


        <!-- CÁC MỐC NỔI BẬT -->
        <section class="tradition-stats">
            <div class="tradition-stat">
                <strong>22/12/1944</strong>
                <span>Ngày thành lập Đội Việt Nam Tuyên truyền Giải phóng quân</span>
            </div>

            <div class="tradition-stat">
                <strong>1954</strong>
                <span>Chiến thắng Điện Biên Phủ</span>
            </div>

            <div class="tradition-stat">
                <strong>1975</strong>
                <span>Đại thắng mùa Xuân, giải phóng miền Nam</span>
            </div>
        </section>

        <!-- KHO VIDEO -->
       
<section class="tradition-section">
  <div class="tradition-section-heading">
    <span class="tradition-heading-icon">▶</span>
    <div>
      <h2>KHO VIDEO TRUYỀN THỐNG</h2>
      <p>Tìm hiểu lịch sử, chiến công và truyền thống Quân đội nhân dân Việt Nam</p>
    </div>
  </div>

  <div class="tradition-video-layout">
    <div class="tradition-player">
      <div class="tradition-player-frame">
        <iframe
          id="traditionVideoFrame"
          src="https://www.youtube-nocookie.com/embed/NHYb1Z9NYp0"
          title="Video truyền thống Quân đội nhân dân Việt Nam"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
          loading="lazy">
        </iframe>
      </div>

      <div class="tradition-player-info">
        <span class="tradition-video-label">VIDEO ĐANG PHÁT</span>
        <h3 id="traditionVideoTitle">TIẾN BƯỚC DƯỚI QUÂN KỲ</h3>
        <p id="traditionVideoDescription">
          Tìm hiểu quá trình chiến đấu, xây dựng và trưởng thành của Quân đội nhân dân Việt Nam.
        </p>
      </div>
    </div>

    <div class="tradition-video-panel">
      <div class="tradition-video-panel-heading">
        <h3>Danh sách video</h3>
        <span id="traditionVideoCount">0 video</span>
      </div>
      <div id="traditionVideoList" class="tradition-video-list"></div>
    </div>
  </div>
</section>

<section class="tradition-section tradition-history">
  <div class="tradition-section-heading">
    <span class="tradition-heading-icon">✦</span>
    <div>
      <h2>LỊCH SỬ HÌNH THÀNH VÀ PHÁT TRIỂN</h2>
      <p>Những dấu mốc quan trọng của Quân đội nhân dân Việt Nam</p>
    </div>
  </div>

  <div class="tradition-history-intro">
    Ngày 22 tháng 12 năm 1944, Đội Việt Nam Tuyên truyền Giải phóng quân
    được thành lập theo chỉ thị của lãnh tụ Hồ Chí Minh. Đây là tổ chức
    tiền thân trực tiếp của Quân đội nhân dân Việt Nam ngày nay.
  </div>

  <div class="tradition-history-timeline">
    <article class="tradition-history-item">
      <div class="tradition-history-date">1930–1941</div>
      <div class="tradition-history-content">
        <h3>Các tổ chức vũ trang cách mạng tiền thân</h3>
        <p>
          Trong phong trào đấu tranh cách mạng, nhiều đội tự vệ và lực lượng
          vũ trang được hình thành, từng bước tạo cơ sở cho sự ra đời của
          quân đội cách mạng.
        </p>
      </div>
    </article>

    <article class="tradition-history-item">
      <div class="tradition-history-date">22/12/1944</div>
      <div class="tradition-history-content">
        <h3>Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân</h3>
        <p>
          Đội được thành lập tại khu rừng Trần Hưng Đạo, tỉnh Cao Bằng,
          gồm 34 chiến sĩ, do đồng chí Võ Nguyên Giáp chỉ huy.
          Đây là ngày truyền thống của Quân đội nhân dân Việt Nam.
        </p>
      </div>
    </article>

    <article class="tradition-history-item">
      <div class="tradition-history-date">12/1944</div>
      <div class="tradition-history-content">
        <h3>Những chiến thắng đầu tiên</h3>
        <p>
          Hai trận Phai Khắt và Nà Ngần khẳng định khả năng chiến đấu
          của đội quân cách mạng non trẻ.
        </p>
      </div>
    </article>

    <article class="tradition-history-item">
      <div class="tradition-history-date">1945–1954</div>
      <div class="tradition-history-content">
        <h3>Kháng chiến chống thực dân Pháp</h3>
        <p>
          Lực lượng vũ trang cách mạng phát triển, tham gia bảo vệ chính
          quyền cách mạng và tiến hành cuộc kháng chiến trường kỳ.
          Chiến thắng Điện Biên Phủ ngày 7/5/1954 là mốc son lịch sử.
        </p>
      </div>
    </article>

    <article class="tradition-history-item">
      <div class="tradition-history-date">1954–1975</div>
      <div class="tradition-history-content">
        <h3>Đấu tranh giải phóng miền Nam, thống nhất đất nước</h3>
        <p>
          Quân đội cùng nhân dân tiến hành cuộc đấu tranh giải phóng miền Nam,
          bảo vệ miền Bắc, góp phần làm nên Đại thắng mùa Xuân năm 1975.
        </p>
      </div>
    </article>

    <article class="tradition-history-item">
      <div class="tradition-history-date">1975–nay</div>
      <div class="tradition-history-content">
        <h3>Xây dựng và bảo vệ Tổ quốc</h3>
        <p>
          Quân đội tiếp tục xây dựng lực lượng, bảo vệ độc lập, chủ quyền,
          toàn vẹn lãnh thổ; đồng thời tham gia phòng chống thiên tai,
          cứu hộ cứu nạn và thực hiện các nhiệm vụ quốc phòng.
        </p>
      </div>
    </article>
  </div>

  <div class="tradition-history-motto">
    TRUNG THÀNH VỚI ĐẢNG – HIẾU NGHĨA VỚI DÂN
  </div>
</section>
 </div>`;
};

/* Phát video được chọn ngay trên trang */
window.bbb11PlayHistoryVideo = function (videoId, title, description) {
    const frame = document.getElementById("traditionVideoFrame");
    const titleElement = document.getElementById("traditionVideoTitle");
    const descriptionElement = document.getElementById("traditionVideoDescription");

    // Chỉ chấp nhận mã video YouTube gồm 11 ký tự hợp lệ
    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
        console.error("Mã video YouTube không hợp lệ:", videoId);
        return;
    }

    if (frame) {
        frame.src =
            "https://www.youtube-nocookie.com/embed/" +
            videoId +
            "?autoplay=1";
    }

    if (titleElement) titleElement.textContent = title || "VIDEO TRUYỀN THỐNG";
    if (descriptionElement) {
        descriptionElement.textContent = description || "";
    }
};

/* ================================================
   BBB11 - KHO VIDEO TRUYỀN THỐNG MỞ RỘNG
================================================ */

window.BBB11_HISTORY_VIDEOS = [
    {
        id: "NHYb1Z9NYp0",
        title: "TIẾN BƯỚC DƯỚI QUÂN KỲ - TẬP 1",
        category: "PHIM TÀI LIỆU",
        description: "Chiến đấu giành độc lập, từ những ngày đầu hình thành đến các chặng đường đấu tranh giải phóng dân tộc."
    },
    {
        id: "xESYiezG3v8",
        title: "TIẾN BƯỚC DƯỚI QUÂN KỲ - TẬP 2",
        category: "PHIM TÀI LIỆU",
        description: "Sẵn sàng bảo vệ Tổ quốc, quá trình xây dựng và trưởng thành trong thời kỳ đất nước độc lập, thống nhất."
    },
    {
        id: "8n92eH_71M0",
        title: "LỊCH SỬ HÌNH THÀNH QUÂN ĐỘI",
        category: "LỊCH SỬ",
        description: "Khái quát sự ra đời và ý nghĩa Ngày thành lập Quân đội nhân dân Việt Nam 22/12."
    },
    {
        id: "2gtZpukMrn0",
        title: "LỊCH SỬ CÁCH MẠNG VIỆT NAM",
        category: "LỊCH SỬ",
        description: "Tìm hiểu bối cảnh lịch sử và tiến trình đấu tranh cách mạng của dân tộc."
    },
    {
        id: "cxKnRdHQIm4",
        title: "CHỦ TỊCH HỒ CHÍ MINH",
        category: "NHÂN VẬT LỊCH SỬ",
        description: "Tìm hiểu vai trò của Chủ tịch Hồ Chí Minh đối với sự ra đời, giáo dục và rèn luyện quân đội."
    },
    {
        id: "p6GGTkHS8wQ",
        title: "CHIẾN THẮNG ĐIỆN BIÊN PHỦ",
        category: "CHIẾN THẮNG LỊCH SỬ",
        description: "Tìm hiểu chiến dịch Điện Biên Phủ năm 1954 và ý nghĩa đối với lịch sử dân tộc."
    },
    {
        id: "iNiXDtewkrI",
        title: "QUÂN ĐỘI NHÂN DÂN VIỆT NAM",
        category: "TRUYỀN THỐNG",
        description: "Tìm hiểu truyền thống chiến đấu, xây dựng và trưởng thành của quân đội."
    }
];

/* Tạo danh sách video */
window.bbb11RenderHistoryVideos = function () {
    const list = document.getElementById("traditionVideoList");
    if (!list) return;

    list.innerHTML = window.BBB11_HISTORY_VIDEOS.map((video, index) => `
        <button
            type="button"
            class="tradition-video-btn"
            onclick="window.bbb11PlayHistoryVideo(
                '${video.id}',
                '${video.title.replace(/'/g, "\\'")}',
                '${video.description.replace(/'/g, "\\'")}'
            )">

            <span class="play-icon">
                <i class="fa-solid fa-play"></i>
            </span>

            <span>
                <strong>${index + 1}. ${video.title}</strong>
                <small>${video.category}</small>
            </span>
        </button>
    `).join("");
};

/* Phát video và cập nhật thông tin */
window.bbb11PlayHistoryVideo = function (videoId, title, description) {
    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) return;

    const frame = document.getElementById("traditionVideoFrame");
    const titleElement = document.getElementById("traditionVideoTitle");
    const descriptionElement = document.getElementById("traditionVideoDescription");

    if (frame) {
        frame.src =
            "https://www.youtube-nocookie.com/embed/" +
            videoId +
            "?autoplay=1&rel=0";
    }

    if (titleElement) titleElement.textContent = title;
    if (descriptionElement) descriptionElement.textContent = description;
};

/* Tự tạo danh sách sau khi giao diện được chèn vào trang */
window.bbb11InitHistoryVideos = function () {
    window.bbb11RenderHistoryVideos();
};

/* =========================================
   BBB11 - KHO VIDEO TRUYỀN THỐNG
========================================= */

window.BBB11_HISTORY_VIDEOS = [
  {
    id: "NHYb1Z9NYp0",
    title: "TIẾN BƯỚC DƯỚI QUÂN KỲ - TẬP 1",
    category: "PHIM TÀI LIỆU",
    description: "Tìm hiểu hành trình chiến đấu giành độc lập của quân đội."
  },
  {
    id: "xESYiezG3v8",
    title: "TIẾN BƯỚC DƯỚI QUÂN KỲ - TẬP 2",
    category: "PHIM TÀI LIỆU",
    description: "Tìm hiểu nhiệm vụ xây dựng và bảo vệ Tổ quốc."
  },
  {
    id: "8n92eH_71M0",
    title: "LỊCH SỬ HÌNH THÀNH QUÂN ĐỘI",
    category: "LỊCH SỬ",
    description: "Tìm hiểu sự ra đời của Quân đội nhân dân Việt Nam."
  },
  {
    id: "2gtZpukMrn0",
    title: "LỊCH SỬ CÁCH MẠNG VIỆT NAM",
    category: "LỊCH SỬ",
    description: "Những dấu mốc tiêu biểu trong lịch sử cách mạng."
  },
  {
    id: "cxKnRdHQIm4",
    title: "CHỦ TỊCH HỒ CHÍ MINH",
    category: "NHÂN VẬT LỊCH SỬ",
    description: "Tìm hiểu vai trò của Chủ tịch Hồ Chí Minh đối với quân đội."
  },
  {
    id: "p6GGTkHS8wQ",
    title: "CHIẾN THẮNG ĐIỆN BIÊN PHỦ",
    category: "CHIẾN THẮNG LỊCH SỬ",
    description: "Tìm hiểu chiến dịch Điện Biên Phủ năm 1954."
  },
  {
    id: "iNiXDtewkrI",
    title: "QUÂN ĐỘI NHÂN DÂN VIỆT NAM",
    category: "TRUYỀN THỐNG",
    description: "Truyền thống vẻ vang và quá trình trưởng thành của quân đội."
  }
];

window.bbb11PlayHistoryVideo = function (index) {
  const videos = window.BBB11_HISTORY_VIDEOS || [];
  const video = videos[index];

  if (!video) return;

  const frame = document.getElementById("traditionVideoFrame");
  const title = document.getElementById("traditionVideoTitle");
  const description = document.getElementById("traditionVideoDescription");

  if (frame) {
    frame.src =
      "https://www.youtube-nocookie.com/embed/" +
      video.id +
      "?autoplay=1&rel=0";
  }

  if (title) title.textContent = video.title;
  if (description) description.textContent = video.description;

  document.querySelectorAll(".tradition-video-btn").forEach((button, i) => {
    button.classList.toggle("active", i === index);
  });
};

window.bbb11InitHistoryVideos = function () {
  const list = document.getElementById("traditionVideoList");
  const count = document.getElementById("traditionVideoCount");
  const videos = window.BBB11_HISTORY_VIDEOS || [];

  if (!list) return;

  list.innerHTML = videos.map((video, index) => `
    <button
      type="button"
      class="tradition-video-btn ${index === 0 ? "active" : ""}"
      data-video-index="${index}"
      aria-label="Phát ${video.title}">
      <span class="tradition-video-play">▶</span>
      <span class="tradition-video-text">
        <strong>${index + 1}. ${video.title}</strong>
        <small>${video.category}</small>
      </span>
    </button>
  `).join("");

  list.querySelectorAll(".tradition-video-btn").forEach(button => {
    button.addEventListener("click", () => {
      window.bbb11PlayHistoryVideo(
        Number(button.dataset.videoIndex)
      );
    });
  });

  if (count) count.textContent = videos.length + " video";
};

/* =========================================
   TRANG TRUYỀN THỐNG QUÂN ĐỘI NHÂN DÂN VIỆT NAM
========================================= */

window.manualPage = function () {
    return `
        <div class="page-box tradition-modern">

            <style>
                .tradition-modern {
                    color: #24392c;
                    font-family: Arial, sans-serif;
                }

                .tradition-modern,
                .tradition-modern * {
                    box-sizing: border-box;
                }

                .tradition-modern .tradition-banner {
                    height: 300px;
                    overflow: hidden;
                    border-radius: 18px;
                    background: #173d2b;
                }

                .tradition-modern .tradition-banner img {
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: center;
                }

                .tradition-modern .history-intro {
                    margin: 22px 0;
                    padding: 22px;
                    border-radius: 15px;
                    background: #f3f7f1;
                    border: 1px solid #dfe8dc;
                }

                .tradition-modern h2 {
                    color: #19472f;
                    line-height: 1.4;
                }

                .tradition-modern .history-card {
                    margin: 14px 0;
                    padding: 20px;
                    border: 1px solid #e0e7df;
                    border-radius: 14px;
                    background: #fff;
                    box-shadow: 0 4px 14px #00000008;
                }

                .tradition-modern .history-date {
                    color: #a57b20;
                    font-size: 21px;
                    font-weight: bold;
                }

                .tradition-modern p {
                    line-height: 1.8;
                }

                .tradition-modern .history-video {
                    display: grid;
                    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
                    gap: 18px;
                }

                .tradition-modern .history-player {
                    width: 100%;
                    aspect-ratio: 16 / 9;
                    border: 0;
                    border-radius: 12px;
                    background: #111;
                }

                .tradition-modern .history-video-list {
                    display: grid;
                    gap: 10px;
                    align-content: start;
                }

                .tradition-modern .history-video-list button {
                    padding: 13px;
                    border: 1px solid #dce5dc;
                    border-radius: 10px;
                    background: #fff;
                    color: #19472f;
                    text-align: left;
                    cursor: pointer;
                    line-height: 1.6;
                }

                .tradition-modern .history-video-list button:hover {
                    background: #edf5ec;
                    border-color: #bda04e;
                }

                @media (max-width: 700px) {
                    .tradition-modern .tradition-banner {
                        height: 150px;
                        border-radius: 12px;
                    }

                    .tradition-modern .history-video {
                        grid-template-columns: 1fr;
                    }

                    .tradition-modern .history-card {
                        padding: 15px;
                    }
                }
            </style>

            <section class="tradition-banner">
                <img
                    src="https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/admin@gmali.com/truyen-thong-quan-doi.jpg"
                    alt="Truyền thống Quân đội nhân dân Việt Nam"
                >
            </section>

            <section class="history-intro">
                <h2>Hành trình lịch sử Quân đội nhân dân Việt Nam</h2>
                <p>
                    Tìm hiểu quá trình hình thành, chiến đấu, xây dựng
                    và trưởng thành của Quân đội nhân dân Việt Nam;
                    ghi nhớ những dấu mốc lịch sử và truyền thống
                    vẻ vang của các thế hệ cán bộ, chiến sĩ.
                </p>
            </section>

            <section class="history-card">
                <h2>Kho video lịch sử</h2>

                <div class="history-video">
                    <iframe
                        class="history-player"
                        id="bbb11HistoryPlayer"
                        src="https://www.youtube-nocookie.com/embed/NHYb1Z9NYp0"
                        title="Video lịch sử quân đội"
                        allowfullscreen
                        loading="lazy">
                    </iframe>

                    <div class="history-video-list">
                        <button onclick="window.bbb11PlayHistoryVideo('NHYb1Z9NYp0')">
                            ▶ Hành trình lịch sử quân đội
                        </button>

                        <button onclick="window.bbb11PlayHistoryVideo('2gtZpukMrn0')">
                            ▶ Lịch sử cách mạng Việt Nam
                        </button>

                        <button onclick="window.bbb11PlayHistoryVideo('cxKnRdHQIm4')">
                            ▶ Chủ tịch Hồ Chí Minh
                        </button>

                        <button onclick="window.bbb11PlayHistoryVideo('p6GGTkHS8wQ')">
                            ▶ Chiến thắng Điện Biên Phủ
                        </button>

                        <button onclick="window.bbb11PlayHistoryVideo('iNiXDtewkrI')">
                            ▶ Quân đội nhân dân Việt Nam
                        </button>
                    </div>
                </div>
            </section>

            <section class="history-card">
                <h2>Dòng thời gian lịch sử</h2>

                <article class="history-card">
                    <div class="history-date">22/12/1944</div>
                    <h3>Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân</h3>
                    <p>
                        Đội được thành lập tại Cao Bằng với 34 chiến sĩ,
                        là tổ chức tiền thân của Quân đội nhân dân Việt Nam.
                    </p>
                </article>

                <article class="history-card">
                    <div class="history-date">15/05/1945</div>
                    <h3>Thống nhất các lực lượng vũ trang</h3>
                    <p>
                        Các lực lượng vũ trang cách mạng được thống nhất
                        thành Việt Nam Giải phóng quân.
                    </p>
                </article>

                <article class="history-card">
                    <div class="history-date">1950</div>
                    <h3>Chiến dịch Biên giới</h3>
                    <p>
                        Chiến dịch Biên giới Thu – Đông giành thắng lợi,
                        góp phần tạo điều kiện phát triển lực lượng vũ trang.
                    </p>
                </article>

                <article class="history-card">
                    <div class="history-date">07/05/1954</div>
                    <h3>Chiến thắng Điện Biên Phủ</h3>
                    <p>
                        Chiến thắng có ý nghĩa quyết định đối với cuộc
                        kháng chiến chống thực dân Pháp.
                    </p>
                </article>

                <article class="history-card">
                    <div class="history-date">30/04/1975</div>
                    <h3>Giải phóng miền Nam, thống nhất đất nước</h3>
                    <p>
                        Cuộc Tổng tiến công và nổi dậy mùa Xuân năm 1975
                        kết thúc thắng lợi, mở ra thời kỳ đất nước thống nhất.
                    </p>
                </article>

                <article class="history-card">
                    <h3>Truyền thống hôm nay</h3>
                    <p>
                        Tiếp tục xây dựng quân đội cách mạng, chính quy,
                        tinh nhuệ, hiện đại; bảo vệ độc lập, chủ quyền
                        và giúp đỡ nhân dân.
                    </p>
                </article>
            </section>
        </div>
    `;
};

/* Phát video khi chọn trong danh sách */
window.bbb11PlayHistoryVideo = function (videoId) {
    const player = document.getElementById("bbb11HistoryPlayer");

    if (!player) return;

    player.src =
        "https://www.youtube-nocookie.com/embed/" +
        encodeURIComponent(videoId) +
        "?autoplay=1&rel=0";
};
    /* =====================================================
       1. DANH SÁCH VĂN BẢN
       Chỉ khai báo danh sách này một lần.
       Thay URL example.com bằng đường dẫn thật khi có.
       ===================================================== */

    window.bbb11DanhSachNghiQuyet = [
        {
            title: "Chỉ thị số 676",
            pdfUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/676.pdf",
            originalUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/676.pdf"
        },
        {
            title: "Chỉ thị số 899",
            
            pdfUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/6%20CT899.pdf",
            originalUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/6%20CT899.pdf"
        },
        {
            title: "Nghị quyết số 18",
            pdfUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/NQ18-NQ.pdf",
            originalUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/NQ18-NQ.pdf"
        },
        {
            title: "Nghị quyết số 19",
            pdfUrl: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/4/19-nqcp-2.signed.pdf",
            originalUrl: "https://vanban.chinhphu.vn/?docid=217975&orggroupid=2&pageid=27160"
        },
        {
            title: "Nghị quyết số 20",
            pdfUrl: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/4/20-nqcp.signed.pdf",
            originalUrl: "https://vanban.chinhphu.vn/?classid=509&docid=217976&pageid=27160"
        },
        {
            title: "Nghị quyết số 21",
            pdfUrl: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/4/21-nqcp.signed.pdf",
            originalUrl: "https://vanban.chinhphu.vn/?docid=217977&pageid=27160"
        },
        {
            title: "Nghị quyết số 22",
            pdfUrl: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/4/22-nqcp.signed.pdf",
            originalUrl: "https://vanban.chinhphu.vn/?classid=1&docid=217978&orggroupid=2&pageid=27160"
        },
        {
            title: "Nghị quyết số 23",
            pdfUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/Chuyen%20de23.pdf",
            originalUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/Chuyen%20de23.pdf"
        },
        {
            title: "Nghị quyết số 24",
            pdfUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/chuyen%20de%2024.pdf",
            originalUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/chuyen%20de%2024.pdf"
        },
        {
            title: "Nghị quyết số 25",
            pdfUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/1%20NQ%2025.pdf",
            originalUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/1%20NQ%2025.pdf"
        },
        {
            title: "Nghị quyết số 26",
            pdfUrl: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/5/26-nqcp.signed.pdf",
            originalUrl: "https://vanban.chinhphu.vn/?classid=1&docid=218026&orggroupid=2&pageid=27160"
        },
        {
            title: "Nghị quyết số 27",
            pdfUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/1.%2027.pdf",
            originalUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/1.%2027.pdf"
        },
        {
            title: "Nghị quyết số 28",
            pdfUrl: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/6/28-nqcp.signed.pdf",
            originalUrl: "https://vanban.chinhphu.vn/?docid=218385&pageid=27160"
        },
        {
            title: "Nghị quyết số 29",
            pdfUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/2.%20NQ%2029.pdf",
            originalUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/2.%20NQ%2029.pdf"
        },
        {
            title: "Nghị quyết số 30",
            pdfUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/3.%20NQ%2030.pdf",
            originalUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/3.%20NQ%2030.pdf"
        },
        {
            title: "Nghị quyết số 31",
            pdfUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/1.%20NQ%2031.pdf",
            originalUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/1.%20NQ%2031.pdf"
        },
        {
            title: "Nghị quyết số 105",
            pdfUrl: "",
            originalUrl: "https://example.com/nghi-quyet-105"
        },
        {
            title: "Nghị định số 244/2026",
            pdfUrl: "",
            originalUrl: "https://example.com/nghi-dinh-244-2026"
        },
        {
            title: "Chỉ thị số 1161",
            pdfUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/ChiThi1161.pdf",
            originalUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/ChiThi1161.pdf"
        },
        {
            title: "Chỉ thị số 76/CT",
            pdfUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/7.%2076.pdf",
            originalUrl: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20nghi%20quyet%20trinh%20chieu/7.%2076.pdf"
        },
        {
            title: "Nghị quyết số 847",
            pdfUrl: "",
            originalUrl: "https://example.com/nghi-quyet-847"
        },
        {
            title: "Chỉ thị số 07-CT/TW",
            pdfUrl: "",
            originalUrl: "https://example.com/chi-thi-07-ct-tw"
        },
        {
            title: "Thông tư số 177/2026",
            pdfUrl: "",
            originalUrl: "https://example.com/thong-tu-177-2026"
        },
        {
            title: "Thông tư số 176",
            pdfUrl: "",
            originalUrl: "https://example.com/thong-tu-176"
        },
        {
            title: "Thông tư số 173",
            pdfUrl: "",
            originalUrl: "https://example.com/thong-tu-173"
        },
        {
            title: "Thông tư số 166",
            pdfUrl: "",
            originalUrl: "https://example.com/thong-tu-166"
        },
        {
            title: "Chỉ thị số 3089",
            pdfUrl: "",
            originalUrl: "https://example.com/chi-thi-3089"
        }
    ];

    /* =====================================================
       2. BIẾN VỊ TRÍ VĂN BẢN ĐANG HIỂN THỊ
       ===================================================== */

    let viTriHienTai = 0;

    /* =====================================================
       3. HÀM LẤY DANH SÁCH VÀ CÁC THÀNH PHẦN HTML
       ===================================================== */

    function layDanhSach() {
        return Array.isArray(window.bbb11DanhSachNghiQuyet)
            ? window.bbb11DanhSachNghiQuyet
            : [];
    }

    function layThanhPhan() {
        return {
            select: document.getElementById("bbb11PdfSlideSelect"),
            frame: document.getElementById("resolutionWebFrame"),
            counter: document.getElementById("bbb11PdfSlideCounter"),
            note: document.getElementById("resolutionWebNote")
        };
    }

    function laLinkHopLe(url) {
        if (typeof url !== "string") {
            return false;
        }

        const link = url.trim();

        if (!/^https:\/\/\S+$/i.test(link)) {
            return false;
        }

        if (/example\.com/i.test(link)) {
            return false;
        }

        return true;
    }

    /* =====================================================
       4. CẬP NHẬT SỐ THỨ TỰ
       ===================================================== */

    function capNhatBoDem(ds) {
        const el = layThanhPhan();

        if (!el.counter) {
            return;
        }

        el.counter.textContent = ds.length > 0
            ? "Văn bản " + (viTriHienTai + 1) + "/" + ds.length
            : "Chưa có tài liệu";
    }

    /* =====================================================
       5. HIỂN THỊ VĂN BẢN THEO VỊ TRÍ
       ===================================================== */

    function hienThi(index) {
        const ds = layDanhSach();
        const el = layThanhPhan();

        if (!el.select || !el.frame) {
            console.warn(
                "BBB11 Khung 2: Chưa tìm thấy HTML Khung 2. " +
                "Hãy gọi bbb11NapDanhSachTrinhChieu() sau khi tạo HTML."
            );
            return;
        }

        if (ds.length === 0) {
            el.select.innerHTML =
                '<option value="">Chưa có tài liệu</option>';

            el.frame.src = "about:blank";

            if (el.note) {
                el.note.textContent = "Danh sách văn bản đang trống.";
            }

            capNhatBoDem(ds);
            return;
        }

        const viTri = Number(index);

        viTriHienTai = Number.isInteger(viTri)
            ? Math.max(0, Math.min(viTri, ds.length - 1))
            : 0;

        const item = ds[viTriHienTai];
        const pdfUrl = String(item.pdfUrl || "").trim();

        el.select.value = String(viTriHienTai);

        if (laLinkHopLe(pdfUrl)) {
            el.frame.style.display = "block";
            el.frame.style.width = "100%";
            el.frame.style.height = "650px";
            el.frame.src = pdfUrl + "#view=FitH";

            if (el.note) {
                el.note.textContent =
                    "Đang trình chiếu: " +
                    (item.title || "Văn bản");
            }
        } else {
            el.frame.src = "about:blank";

            if (el.note) {
                el.note.textContent =
                    (item.title || "Văn bản này") +
                    " chưa có đường dẫn PDF hợp lệ. " +
                    "Hãy cập nhật pdfUrl trong strip.js.";
            }
        }

        capNhatBoDem(ds);
    }

    /* =====================================================
       6. NẠP DANH SÁCH VÀO Ô CHỌN
       ===================================================== */

    window.bbb11NapDanhSachTrinhChieu = function () {
        const ds = layDanhSach();
        const el = layThanhPhan();

        if (!el.select) {
            console.warn(
                "BBB11 Khung 2: Không tìm thấy bbb11PdfSlideSelect."
            );
            return;
        }

        el.select.innerHTML = "";

        if (ds.length === 0) {
            const option = document.createElement("option");
            option.value = "";
            option.textContent = "Chưa có tài liệu";
            el.select.appendChild(option);

            hienThi(0);
            return;
        }

        ds.forEach(function (item, index) {
            const option = document.createElement("option");

            option.value = String(index);
            option.textContent =
                item.title || ("Văn bản " + (index + 1));

            el.select.appendChild(option);
        });

        hienThi(0);
    };

    /* =====================================================
       7. CHỌN VĂN BẢN
       ===================================================== */

    window.bbb11ChonNghiQuyetTrinhChieu = function (index) {
        hienThi(index);
    };

    /* =====================================================
       8. CHUYỂN VĂN BẢN TRƯỚC / TIẾP
       ===================================================== */

    window.bbb11ChuyenPDF = function (buoc) {
        const ds = layDanhSach();

        if (ds.length === 0) {
            return;
        }

        const soBuoc = Number(buoc) || 0;

        viTriHienTai =
            (viTriHienTai + soBuoc + ds.length) % ds.length;

        hienThi(viTriHienTai);
    };

    /* =====================================================
       9. MỞ VĂN BẢN GỐC TRONG TAB MỚI
       ===================================================== */

    window.bbb11MoVanBanGoc = function () {
        const ds = layDanhSach();
        const item = ds[viTriHienTai];

        if (!item) {
            alert("Không tìm thấy văn bản đang chọn.");
            return;
        }

        const url = String(
            item.originalUrl || item.sourceUrl || ""
        ).trim();

        if (!laLinkHopLe(url)) {
            alert(
                "Văn bản này chưa có link gốc hợp lệ. " +
                "Hãy cập nhật originalUrl trong strip.js."
            );
            return;
        }

        window.open(url, "_blank", "noopener,noreferrer");
    };

    /* =====================================================
       10. KHỞI TẠO
       ===================================================== */
function khoiTaoKhung2() {
    const el = layThanhPhan();

    if (el.select && el.frame) {
        window.bbb11NapDanhSachTrinhChieu();
    }
}

window.bbb11KhoiTaoKhung2 = khoiTaoKhung2;

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        khoiTaoKhung2,
        { once: true }
    );
} else {
    khoiTaoKhung2();
}



/* =====================================================
   BBB11 - XÁC MINH TRUY CẬP SAU ĐĂNG NHẬP
   - Mỗi lần đăng nhập đều xác minh
   - Có ô "Tôi không phải người máy"
   - Nhập đúng mã key mới được tiếp tục
   ===================================================== */

(function () {
    "use strict";

    const MA_KEY_DEMO = "ĐẠI ĐỘI 11";

    let daHienHop = false;
    let daXacMinh = false;
    let observer = null;

    function dangOTrangDangNhap() {
        const loginPage = document.getElementById("loginPage");
        return loginPage && !loginPage.classList.contains("hidden");
    }

    function hienThongBaoBaoMat() {
        const app = document.querySelector("body > .app");

        if (!app) return;

        // Khi đăng xuất, chuẩn bị xác minh cho lần đăng nhập tiếp theo
        if (dangOTrangDangNhap() || app.classList.contains("hidden")) {
            daHienHop = false;
            daXacMinh = false;
            return;
        }

        // Không tạo nhiều hộp xác minh
        if (daHienHop || daXacMinh) return;

        daHienHop = true;

        // Xóa hộp cũ nếu còn tồn tại
        document.getElementById("bbb11-security-overlay")?.remove();
        document.getElementById("bbb11-security-style")?.remove();

        const style = document.createElement("style");
        style.id = "bbb11-security-style";

        style.textContent = `
            #bbb11-security-overlay {
                position: fixed;
                inset: 0;
                z-index: 2147483000;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 18px;
                background: rgba(0, 0, 0, .80);
                font-family: Arial, sans-serif;
            }

            #bbb11-security-box {
                box-sizing: border-box;
                width: 100%;
                max-width: 550px;
                padding: 28px 26px;
                border: 2px solid #d9ad32;
                border-radius: 18px;
                background: #fffdf5;
                color: #183b2a;
                text-align: center;
                box-shadow: 0 15px 50px rgba(0,0,0,.35);
            }

            #bbb11-security-box h2 {
                margin: 10px 0;
                font-size: 25px;
            }

            #bbb11-security-box p {
                line-height: 1.6;
            }

            #bbb11-security-key {
                box-sizing: border-box;
                width: 100%;
                padding: 14px;
                margin: 10px 0;
                border: 1px solid #aaa;
                border-radius: 9px;
                font-size: 16px;
            }

            #bbb11-security-captcha {
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 14px;
                margin: 16px 0;
                border: 1px solid #ccc;
                border-radius: 9px;
                background: #fff;
                color: #222;
                text-align: left;
                cursor: pointer;
            }

            #bbb11-security-captcha input {
                width: 22px;
                height: 22px;
                flex-shrink: 0;
                cursor: pointer;
            }

            #bbb11-security-submit {
                width: 100%;
                padding: 15px;
                border: 0;
                border-radius: 9px;
                background: #174b32;
                color: #ffe58a;
                font-size: 15px;
                font-weight: bold;
                cursor: pointer;
            }

            #bbb11-security-submit:hover {
                background: #216541;
            }

            #bbb11-security-error {
                min-height: 20px;
                color: #c62828;
                font-size: 14px;
            }

            #bbb11-security-box .security-note {
                color: #777;
                font-size: 12px;
            }

            @media (max-width: 480px) {
                #bbb11-security-box {
                    padding: 22px 17px;
                }

                #bbb11-security-box h2 {
                    font-size: 21px;
                }
            }
        `;

        document.head.appendChild(style);

        const overlay = document.createElement("div");
        overlay.id = "bbb11-security-overlay";

        overlay.innerHTML = `
            <div id="bbb11-security-box"
                 role="dialog"
                 aria-modal="true"
                 aria-labelledby="bbb11-security-title">

                <div style="font-size:44px;">🛡️</div>

                <p><strong>THÔNG BÁO BẢO MẬT</strong></p>

                <h2 id="bbb11-security-title">
                    XÁC MINH TRUY CẬP
                </h2>

                <p>
                    Vui lòng hoàn thành bước xác minh
                    để tiếp tục vào Hệ Thống.
                </p>

                <p>
                    <strong>
                        Giao diện được bảo mật bởi :Tường lửa Firewall
                    </strong>
                </p>

                <label id="bbb11-security-captcha">
                    <input type="checkbox" id="bbb11-not-robot">
                    <span>Tôi không phải người máy</span>
                    <span style="margin-left:auto;font-size:23px;">🛡️</span>
                </label>

                <label for="bbb11-security-key">
                    Nhập mã key:
                </label>

                <input
                    id="bbb11-security-key"
                    type="password"
                    placeholder="Nhập mã xác minh"
                    autocomplete="off"
                >

                <p id="bbb11-security-error" aria-live="polite"></p>

                <button id="bbb11-security-submit" type="button">
                    XÁC MINH VÀ TIẾP TỤC
                </button>

                <p class="security-note">
                    Đây là giao diện xác minh bảo mật của hệ thống .
                </p>
            </div>
        `;

        document.body.appendChild(overlay);

        const input = overlay.querySelector("#bbb11-security-key");
        const checkbox = overlay.querySelector("#bbb11-not-robot");
        const error = overlay.querySelector("#bbb11-security-error");
        const button = overlay.querySelector("#bbb11-security-submit");

        function xacMinhKey() {
            if (!checkbox.checked) {
                error.textContent =
                    "Vui lòng tích ô Tôi không phải người máy.";
                checkbox.focus();
                return;
            }

            if (input.value.trim() !== MA_KEY_DEMO) {
                error.textContent =
                    "Mã key không đúng. Vui lòng nhập lại!";
                input.value = "";
                input.focus();
                return;
            }

            // Đánh dấu hoàn tất trước khi xóa hộp,
            // tránh MutationObserver mở lại ngay lập tức
            daXacMinh = true;
            daHienHop = true;

            overlay.remove();
            style.remove();
        }

        button.addEventListener("click", xacMinhKey);

        input.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                xacMinhKey();
            }
        });

        input.focus();
    }

    function khoiDongXacMinh() {
        if (!document.body) return;

        hienThongBaoBaoMat();

        if (observer) observer.disconnect();

        observer = new MutationObserver(function () {
            hienThongBaoBaoMat();
        });

        observer.observe(document.body, {
            subtree: true,
            childList: true,
            attributes: true,
            attributeFilter: ["class"]
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            khoiDongXacMinh,
            { once: true }
        );
    } else {
        khoiDongXacMinh();
    }
})();


/* =========================================================
   BBB11 - HỌC TẬP VÀ CÁC NỘI DUNG GIÁO DỤC
   4 danh mục | 5 bài học + 5 video mỗi danh mục
   1 khung xem nội dung + 1 khung trình chiếu PDF
   Không khai báo lại showPage()
   ========================================================= */

(function () {
    "use strict";

    const PDF_TRUYEN_THONG =
        "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20cac%20bai%20hoc%20CSM/3.%20csm.pdf";

    const VIDEO_TRUYEN_THONG =
        "https://www.youtube.com/watch?v=EdBCa_Okt0Q";

    // =====================================================
    // 1. DANH SÁCH BÀI HỌC VÀ VIDEO
    // Điền link PDF vào documents; link YouTube vào videos.
    // =====================================================

    const taoMuc = (titles, urls = []) =>
        titles.map((title, i) => ({
            title: title,
            url: urls[i] || ""
        }));

    

window.BBB11_TAI_LIEU_HOC_TAP = [
    // ==================================================
    // 1. QUÂN SỰ
    // ==================================================
    {
        id: "quan-su",
        title: "QUÂN SỰ",
        icon: "fa-crosshairs",
        description: "Bài học, giáo án, PowerPoint và video huấn luyện quân sự.",

        documents: taoMuc([
            "Bài : Bài: Quy đinh chung của điều lệnh QĐNDVN",
            "Bài 1: BÀI 1. CHẾ ĐỘ HỌC TẬP CÔNG TÁC",
            "Bài 2: BÀI 2. GIỚI THIỆU QUÂN HIỆU, CẤP HIỆU, PHÙ HIỆU, TRANG PHỤC QDNDVN",
            "Bài 3: BÀI 3 CHỨC TRÁCH QN, CHỨC TRÁCH CS",
            "Bài 4: BÀI 4. LỄ TIẾT TÁC PHONG QUÂN NHÂN, XƯNG HÔ CHÀO HỎI, 10 LỜI THỀ, 12 ĐIỀU KỈ LUẬT",
            "Bài 5: HC-KT Bài .cách sắp xếp balo, quy định quản lý"
        ], [
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20quan%20su/dieu%20lenh%20quan%20lys%20bo%20doi.pdf", // PDF BÀI  - DÁN LINK TẠI ĐÂY
             "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20quan%20su/che%20do%20hoc%20tap%20cong%20tac.pdf", // PDF BÀI 1 - DÁN LINK TẠI ĐÂY
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20quan%20su/QUAN%20HIEU%20PHU%20HIEU%20TRONG%20QDNDVN.pdf", // PDF BÀI 2
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20quan%20su/CHUC%20TRACH%20QUAN%20NHAN%20CHUA%20TRACH%20CHIEN%20SI.pdf", // PDF BÀI 3
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20quan%20su/SUNG%20HO%20CHAO%20HOI.pdf", // PDF BÀI 4
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20quan%20su/CACH%20SAP%20XEP%20BALO.pdf"  // PDF BÀI 5
        ]),

        videos: taoMuc([
            "Video 1:  Động tác Điều lệnh đội ngũ sửa đổi năm 2026 ",
            "Video 2: 11 Chế độ trong ngày của Quân đội nhân dân Việt Nam",
            "Video 3: GIỚI THIỆU QUÂN HIỆU, CẤP HIỆU, PHÙ HIỆU, TRANG PHỤC QDNDVN",
            "Video 4: Mười lời thề danh dự của quân nhân Quân đội Nhân dân Việt Nam",
            "Video 5: 12 ĐIỀU KỶ LUẬT KHI TIẾP XÚC VỚI ND, QDNDVN"
        ], [
            "https://www.youtube.com/watch?v=jH5Vgz8_EF8", // LINK VIDEO 1
            "https://www.youtube.com/watch?v=6apt7ne2PPw", // LINK VIDEO 2
            "https://www.youtube.com/watch?v=3YdkW1LSRc4", // LINK VIDEO 3
            "https://www.youtube.com/watch?v=I0PaHFVRKuA", // LINK VIDEO 4
            "https://www.youtube.com/watch?v=VGo26c1rSKI"  // LINK VIDEO 5
        ]),


                        presentations: taoMuc([
            "PowerPoint 1: "
    ], [
         ""  // POWERPOINT 5
           ])
    },
    // ==================================================
    // 2. CHÍNH TRỊ
    // ==================================================
    {
        id: "chinh-tri",
        title: "CHÍNH TRỊ",
        icon: "fa-landmark",
        description: "Bài giảng, nghị quyết và giáo dục truyền thống.",

        documents: taoMuc([
            "Bài: Truyền thống QĐ-SĐ và đơn vị",
            "Bài 1: PHÁT HUY TRUYỀN THỐNG VẺ VANG CỦA DÂN TỘC VÀ QDNDVN ANH HÙNG",
            "Bài 2: ĐẢNG CỘNG SẢN VN, CTHCM TỔ CHỨC, LÃNH ĐẠO, GD VÀ RÈN LUYỆN QĐNDVN",
            "Bài 3: BẢN CHẤT, MỤC TIÊU, LÝ TƯỞNG CĐ, CN, NV VÀ ĐỐI TƯỢNG TÁC CHIẾN CỦA QĐNDVN",
            "Bài 4: XÂY DỰNG MQH ĐỒNG CHÍ ĐỒNG ĐỘI GIÁ TRỊ TRUYỀN THỐNG TỐT ĐẸP CỦA QDNDVN",
            "Bài 5: PHÁT HUY DÂN CHỦ, GIỮ NGHIÊM KỸ LUẬT TRONG QDNDVM",
             "Bài 6: TGXS,THTK,CHỐNG LÃNG PHÍ, QUẢN LÝ, KTVKTBKT,TỐT,BỀN, AN TOÀN,TIẾT KIỆM "
        ], [
            PDF_TRUYEN_THONG, // BÀI 1 - LINK ĐÃ CÓ
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20cac%20bai%20hoc%20CSM/4.%20BAI%201%20CSM.pdf", // PDF BÀI 2
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20cac%20bai%20hoc%20CSM/5.%20Bai2.pdf", // PDF BÀI 2
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20cac%20bai%20hoc%20CSM/BAI%20%203.pdf", // PDF BÀI 3
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20cac%20bai%20hoc%20CSM/BAI%204-CSM.pdf", // PDF BÀI 4
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20cac%20bai%20hoc%20CSM/BAI%205.pdf" , // PDF BÀI 5
             "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20cac%20bai%20hoc%20CSM/BAI%206%20CSM.pdf"
        ]),

        videos: taoMuc([
            "Video 1: Sư đoàn 9 anh hùng - Ra đời trong bão táp",
            "Video 2: PHÁT HUY TRUYỀN THỐNG VẺ VANG CỦA DÂN TỘC VÀ QDNDVN ANH HÙNG",
            "Video 3:ĐẢNG CỘNG SẢN VN, CTHCM TỔ CHỨC, LÃNH ĐẠO, GD VÀ RÈN LUYỆN QĐNDVN",
            "Video 4:BẢN CHẤT, MỤC TIÊU, LÝ TƯỞNG CĐ, CN, NV VÀ ĐỐI TƯỢNG TÁC CHIẾN CỦA QĐNDVN",
            "Video 5: XÂY DỰNG MQH ĐỒNG CHÍ ĐỒNG ĐỘI GIÁ TRỊ TRUYỀN THỐNG TỐT ĐẸP CỦA QDNDVN",
            "Video 6:PHÁT HUY DÂN CHỦ, GIỮ NGHIÊM KỸ LUẬT TRONG QDNDVM ",
             "Video 7: TGXS,THTK,CHỐNG LÃNG PHÍ, QUẢN LÝ, KTVKTBKT,TỐT,BỀN, AN TOÀN,TIẾT KIỆM"
        ], [
            VIDEO_TRUYEN_THONG, // VIDEO 1 - LINK ĐÃ CÓ
            "https://www.youtube.com/watch?v=FJ6mra7vOd8&list=RDFJ6mra7vOd8&start_radio=1", // VIDEO 2
            "https://www.youtube.com/watch?v=rJo2hOLmYPM", // VIDEO 3
            "https://www.youtube.com/watch?v=CBdY4D7GmQA", // VIDEO 4
            "https://www.youtube.com/watch?v=fXabX85vIvM", // VIDEO 5
            "https://www.youtube.com/watch?v=roK_tlIZ_HU",  // VIDEO 6
             "https://www.youtube.com/watch?v=7wRDNWM62qI"  // VIDEO 
        ]),

        presentations: taoMuc([
            "PowerPoint 1: Truyền thống QĐ-SĐ và đơn vị",
            "PowerPoint 2: PHÁT HUY TRUYỀN THỐNG VẺ VANG CỦA DÂN TỘC VÀ QDNDVN ANH HÙNG",
            "PowerPoint 3: ĐẢNG CỘNG SẢN VN, CTHCM TỔ CHỨC, LÃNH ĐẠO, GD VÀ RÈN LUYỆN QĐNDVN",
            "PowerPoint 4: BẢN CHẤT, MỤC TIÊU, LÝ TƯỞNG CĐ, CN, NV VÀ ĐỐI TƯỢNG TÁC CHIẾN CỦA QĐNDVN",
            "PowerPoint 5: XÂY DỰNG MQH ĐỒNG CHÍ ĐỒNG ĐỘI GIÁ TRỊ TRUYỀN THỐNG TỐT ĐẸP CỦA QDNDVN",
            "PowerPoint 6: PHÁT HUY DÂN CHỦ, GIỮ NGHIÊM KỸ LUẬT TRONG QDNDVM",
            "PowerPoint 7:TGXS,THTK,CHỐNG LÃNG PHÍ, QUẢN LÝ, KTVKTBKT,TỐT,BỀN, AN TOÀN,TIẾT KIỆM"
        ], [
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20PowerPoint/PP%20TT.pdf",
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20PowerPoint/pp%201%201%20%20.pdf", 
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20PowerPoint/pp%20%20BaI%202%20CSM.pdf", // POWERPOINT 3
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20PowerPoint/pp%20bai%203.pdf", // POWERPOINT 4
             "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20PowerPoint/pp%204.pdf", // POWERPOINT 5
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20PowerPoint/pp%20bai%205.pdf",  // POWERPOINT 
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20PowerPoint/pp%20bai%206%20TGSX%20.pdf", // POWERPOINT 
        ])
    },

    // ==================================================
    // 3. ĐIỀU LỆNH ĐỘI NGŨ
    // ==================================================
    {
        id: "dieu-lenh",
        title: "ĐIỀU LỆNH ĐỘI NGŨ CSM",
        icon: "fa-people-group",
        description: "Giáo án, PowerPoint và video thực hành điều lệnh.",

        documents: taoMuc([
            "Bài 1:ĐLĐN ĐỘNG TÁC KHÁM SÚNG CỦA SÚNG TIỂU LIÊN STV VÀ SÚNG M79.",
            "Bài 2:ĐLĐN Nghiêm, nghỉ, quay tại chỗ (Có súng) 2026",
            "Bài 3:ĐLĐN Đặt súng, trao súng 2026",
            "Bài 4:ĐLĐN Động tác ngồi xuống, đứng dậy",
            "Bài 5:ĐLĐN Chào tại chổ có súng 2026",
             "Bài 6:ĐLĐN KHÔNG CÓ SÚNG ĐỘNG TÁC Nghiêm Nghỉ Quay Tại Chỗ .",
            "Bài 7:ĐLĐN KHÔNG CÓ SÚNG ĐỘNG TÁC tiến lùi, qua phải, qua trái; ngồi xuống, đứng dậy",
            "Bài 8:ĐLĐN KHÔNG CÓ SÚNG ĐỘNG TÁC chào có hình",
            "Bài 9:ĐLĐN KHÔNG CÓ SÚNG ĐỘNG TÁC đi đều, đứng lại, đổi chân, giậm chân"
            
        ], [
             
        

            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20dieu%20lenh%20doi%20ngu/Khamsung.pdf", // PDF BÀI 1
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20dieu%20lenh%20doi%20ngu/ngiem,nghi,tai,cho,cosung.pdf", // PDF BÀI 2
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20dieu%20lenh%20doi%20ngu/dat%20sung,trao%20sung.pdf", // PDF BÀI 3
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20dieu%20lenh%20doi%20ngu/NGOI%20XUONG,DUNG%20DAY.pdf", // PDF BÀI 4
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20dieu%20lenh%20doi%20ngu/chaotaichocosung.pdf",  // PDF BÀI 5
             "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20dieu%20lenh%20doi%20ngu/NGHIEMNGHITAICHO.pdf", // PDF BÀI 6
              "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20dieu%20lenh%20doi%20ngu/TIEN,LUI,QUAPHAI,QUATRAI.pdf", // PDF BÀI 7 
               "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20dieu%20lenh%20doi%20ngu/DONG%20TAC%20CHAO%20.pdf", // PDF BÀI 8
                "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20dieu%20lenh%20doi%20ngu/DI%20DIUE%20DUNG%20LAI%20DOI%20CHAN%20DAM%20CHAN.pdf" // PDF BÀI 9
                
        ]),
         videos: taoMuc([
            "Video 1: Động tác nghiêm, nghỉ, chào"
               ], [
                  ""  // LINK VIDEO 5
                      ]),
                        presentations: taoMuc([
            "PowerPoint 1: Đội ngũ từng người không có súng"
    ], [
         ""  // POWERPOINT 5
           ])
    },

    // ==================================================
    // 4. KỶ LUẬT, NỀ NẾP CHÍNH QUY
    // ==================================================
    {
        id: "ky-luat",
        title: " Pháp Luật KỶ LUẬT, NỀ NẾP CHÍNH QUY",
        icon: "fa-shield-halved",
        description: "Tài liệu xây dựng chính quy, chấp hành kỷ luật.",

        documents: taoMuc([
            "Bài 1: Chuyên Đề 1 Đánh Bạc Ma túy",
            "Bài 2: Chuyên Đề 2 Tác Hại Của Rựu Bia TNGT khi sử dụng rựu bia ",
            "Bài 3: Chuyên Đề 3 Thực Trạng Tội Phạm Hành Hung Làm Nhục Đồng Đội "
           
        ], [
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20ky%20luat%20ne%20nep%20chinh%20quy/Cd%201.pdf", // PDF BÀI 1
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20ky%20luat%20ne%20nep%20chinh%20quy/cd%202.pdf", // PDF BÀI 2
            "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20ky%20luat%20ne%20nep%20chinh%20quy/CD%203.pdf" // PDF BÀI 3
         
        ]),

        videos: taoMuc([
            "Video 1:  Chuyên Đề 1 Đánh Bạc Ma túy",
            "Video 2: Chuyên Đề 2 Tác Hại Của Rựu Bia TNGT khi sử dụng rựu bia",
            "Video 3: Chuyên Đề 3 Thực Trạng Tội Phạm Hành Hung Làm Nhục Đồng Đội"
           
        ], [
            "https://www.youtube.com/watch?v=mp4ZLAP1Q9s", // LINK VIDEO 1
            "https://www.youtube.com/watch?v=JIoz4rtyoiw", // LINK VIDEO 2
            "https://www.youtube.com/watch?v=j82s50rMXDI" // LINK VIDEO 3
            
        ]),

    
    }
];



    // =====================================================
    // 2. HÀM HỖ TRỢ
    // =====================================================

    function escapeHTML(value) {
        return String(value == null ? "" : value).replace(
            /[&<>"']/g,
            function (ch) {
                return {
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#39;"
                }[ch];
            }
        );
    }

    function safeHttps(value) {
        try {
            const url = new URL(value, window.location.href);
            return url.protocol === "https:" ? url.href : "";
        } catch (error) {
            return "";
        }
    }

    function youtubeId(value) {
        try {
            const url = new URL(value);

            if (url.hostname === "youtu.be") {
                return url.pathname.split("/").filter(Boolean)[0] || "";
            }

            if (
                url.hostname === "youtube.com" ||
                url.hostname.endsWith(".youtube.com") ||
                url.hostname === "youtube-nocookie.com" ||
                url.hostname.endsWith(".youtube-nocookie.com")
            ) {
                if (url.pathname === "/watch") {
                    return url.searchParams.get("v") || "";
                }

                const match = url.pathname.match(
                    /^\/(?:embed|shorts|live)\/([^/?]+)/
                );

                return match ? match[1] : "";
            }
        } catch (error) {}

        return "";
    }

    function layDanhMuc(id) {
        return window.BBB11_TAI_LIEU_HOC_TAP.find(function (item) {
            return item.id === id;
        });
    }

   
    // =====================================================
    // 3. KHUNG XEM NỘI DUNG PDF / VIDEO
    // =====================================================

    // Tạo URL PDF có thanh công cụ mà không làm mất
    // các tham số hoặc dấu # đã có trong đường dẫn.
    function taoLinkPDF(url) {
        const link = String(url || "").trim();

        if (!link) return "";

        const viTriHash = link.indexOf("#");
        const phanChinh = viTriHash >= 0
            ? link.slice(0, viTriHash)
            : link;

        const phanHash = viTriHash >= 0
            ? link.slice(viTriHash + 1)
            : "";

        const thamSoPDF =
            "toolbar=1&navpanes=0&view=FitH";

        const hashMoi = phanHash
            ? phanHash + "&" + thamSoPDF
            : thamSoPDF;

        return phanChinh + "#" + hashMoi;
    }

    function xemNoiDung(title, url, type) {
        const frame = document.getElementById("bbb11-study-frame");
        const heading = document.getElementById("bbb11-study-title");
        const open = document.getElementById("bbb11-study-open");
        const note = document.getElementById("bbb11-study-note");
        const panel = document.getElementById("bbb11-study-viewer");

        if (!frame || !heading || !open || !note || !panel) {
            console.error(
                "BBB11: Thiếu phần tử HTML của khung đọc bài học."
            );
            return;
        }

        const link = safeHttps(url);

        heading.textContent = title || "NỘI DUNG BÀI HỌC";
        frame.src = "about:blank";
        open.href = link || "#";
        open.hidden = !link;
        note.textContent = "";

        if (!link) {
            note.textContent =
                "Bài này chưa có đường dẫn. Hãy bổ sung link PDF hoặc video trong dữ liệu bài học.";
        } else if (type === "video") {
            const id = youtubeId(link);

            if (id) {
                frame.src =
                    "https://www.youtube-nocookie.com/embed/" +
                    encodeURIComponent(id) +
                    "?rel=0";

                note.textContent =
                    "Video đang được mở trực tiếp trong trang BBB11.";
            } else {
                note.textContent =
                    "Link video không hợp lệ. Hãy kiểm tra đường dẫn YouTube.";
                open.hidden = false;
            }
        } else {
            frame.src = taoLinkPDF(link);

            note.textContent =
                "Đang mở tài liệu PDF. Nếu không hiển thị, hãy bấm Mở tài liệu gốc.";
        }

        panel.hidden = false;
        panel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    // =====================================================
    // 4. KHUNG TRÌNH CHIẾU PDF RIÊNG
    // =====================================================

    function trinhChieuPDF(title, url) {
        const frame = document.getElementById(
            "bbb11-presentation-frame"
        );

        const heading = document.getElementById(
            "bbb11-presentation-title"
        );

        const open = document.getElementById(
            "bbb11-presentation-open"
        );

        const note = document.getElementById(
            "bbb11-presentation-note"
        );

        const panel = document.getElementById(
            "bbb11-study-presentation"
        );

        if (!frame || !heading || !open || !note || !panel) {
            console.error(
                "BBB11: Thiếu HTML của khung trình chiếu PDF."
            );
            return;
        }

        const link = safeHttps(url);

        heading.textContent = title || "TRÌNH CHIẾU BÀI HỌC";
        frame.src = link ? taoLinkPDF(link) : "about:blank";

        open.href = link || "#";
        open.hidden = !link;

        note.textContent = link
            ? "Khung trình chiếu PDF. Nếu máy chủ không cho phép nhúng, hãy mở tài liệu gốc."
            : "Bài học chưa có đường dẫn PDF.";

        panel.hidden = false;
        panel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    
    // =====================================================
    // 5. KHUNG XEM POWERPOINT / PDF - BBB11
    // PDF: xem trực tiếp trong khung
    // PPT/PPTX: dùng Office Viewer và có nút mở tệp gốc
    // =====================================================

    window.xemPowerPoint = function (title, url) {
        const panel = document.getElementById(
            "bbb11-powerpoint-viewer"
        );

        const frame = document.getElementById(
            "bbb11-powerpoint-frame"
        );

        const heading = document.getElementById(
            "bbb11-powerpoint-title"
        );

        const open = document.getElementById(
            "bbb11-powerpoint-open"
        );

        const note = document.getElementById(
            "bbb11-powerpoint-note"
        );

        if (!panel || !frame) {
            console.error(
                "BBB11: Không tìm thấy khung xem PowerPoint/PDF."
            );
            return;
        }

        const link = safeHttps(url);

        if (!link) {
            alert("Đường dẫn không hợp lệ. Hãy dùng URL HTTPS.");
            return;
        }

        let parsed;

        try {
            parsed = new URL(link);
        } catch (error) {
            alert("Không thể đọc đường dẫn tài liệu.");
            return;
        }

        if (parsed.hostname === "view.officeapps.live.com") {
            alert(
                "Hãy cung cấp URL gốc của tệp trong Supabase Storage, " +
                "không dùng URL của Office Viewer làm URL tài liệu."
            );
            return;
        }

        const path = parsed.pathname;
        const isPDF = /\.pdf$/i.test(path);
        const isPowerPoint = /\.(ppt|pptx)$/i.test(path);

        if (!isPDF && !isPowerPoint) {
            alert(
                "Không nhận diện được định dạng tệp. " +
                "Hãy kiểm tra phần mở rộng .pdf, .ppt hoặc .pptx."
            );
            return;
        }

        if (heading) {
            heading.textContent = title || "TRÌNH CHIẾU BÀI HỌC";
        }

        // Luôn đặt liên kết mở tệp gốc
        if (open) {
            open.href = link;
            open.target = "_blank";
            open.rel = "noopener noreferrer";
            open.hidden = false;
            open.style.display = "inline-block";
            open.textContent = isPDF
                ? "MỞ PDF GỐC"
                : "MỞ POWERPOINT GỐC";
        }

        if (isPDF) {
            // PDF được xem trực tiếp từ URL Supabase
            frame.src = taoLinkPDF(link);

            if (note) {
                note.textContent =
                    "Đang mở PDF trực tiếp. Nếu không hiển thị, " +
                    "hãy kiểm tra quyền truy cập tệp Supabase.";
            }
        } else {
            // PPT/PPTX phải cho Office Viewer truy cập được URL
            frame.src =
                "https://view.officeapps.live.com/op/embed.aspx?src=" +
                encodeURIComponent(link);

            if (note) {
                note.textContent =
                    "Đang tải PowerPoint qua Office Viewer. " +
                    "Nếu không tải được, hãy kiểm tra URL công khai " +
                    "hoặc bấm MỞ POWERPOINT GỐC.";
            }
        }

        panel.hidden = false;
        panel.style.display = "block";

        panel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    };

    // =====================================================
    // 5. HIỂN THỊ DANH SÁCH CỦA TỪNG DANH MỤC
    // =====================================================

    function hienThiDanhMuc(group) {
        const categories = document.getElementById(
            "bbb11-study-categories"
        );

        const detail = document.getElementById(
            "bbb11-study-detail"
        );

        const content = document.getElementById(
            "bbb11-study-detail-content"
        );

        if (!categories || !detail || !content) return;

        function taoDanhSach(items, type) {
            return items.map(function (item, index) {
                const hasUrl = !!safeHttps(item.url);

                return `
                    <div class="bbb11-study-item">
                        <span class="bbb11-study-item-icon">
                            ${type === "video" ? "▶️" : "📄"}
                        </span>

                        <span class="bbb11-study-item-name">
                            <strong>${escapeHTML(item.title)}</strong>
                            <small>
                                ${hasUrl ? "Đã gắn đường dẫn" : "Chưa gắn link"}
                            </small>
                        </span>

                        <button type="button"
                            class="bbb11-study-action"
                            data-study-action="${type}"
                            data-study-group="${escapeHTML(group.id)}"
                            data-study-index="${index}">
                           ${
    type === "video"
        ? "Xem video"
        : type === "powerpoint"
            ? "Xem PowerPoint"
            : "Xem nội dung"
}
                        </button>

                        ${
                            type === "document"
                                ? `
                            <button type="button"
                                class="bbb11-study-action secondary"
                                data-study-action="present"
                                data-study-group="${escapeHTML(group.id)}"
                                data-study-index="${index}">
                                Trình chiếu
                            </button>`
                                : ""
                        }
                    </div>
                `;
            }).join("");
        }

        content.innerHTML = `
            <div class="bbb11-study-detail-head">
                <div>
                    <h3>
                        <i class="fa-solid ${escapeHTML(group.icon)}"></i>
                        ${escapeHTML(group.title)}
                    </h3>
                    <p>${escapeHTML(group.description)}</p>
                </div>

                <button type="button"
                    class="bbb11-study-back"
                    data-study-action="back">
                    ← Danh mục
                </button>
            </div>

            <div class="bbb11-study-columns">
                <section class="bbb11-study-card">
                    <h4>📚 BÀI HỌC / TÀI LIỆU PDF</h4>
                    ${taoDanhSach(group.documents, "document")}
                </section>

                <section class="bbb11-study-card">
                    <h4>🎬 DANH SÁCH VIDEO</h4>
                    ${taoDanhSach(group.videos, "video")}
                </section>

<section class="bbb11-study-card">
    <h4>📊 DANH SÁCH POWERPOINT</h4>
    ${taoDanhSach(group.presentations || [], "powerpoint")}
</section>

            </div>
        `;

        categories.hidden = true;
        detail.hidden = false;

        detail.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    // =====================================================
    // 6. GIAO DIỆN CHÍNH
    // showPage('education') có thể gọi window.educationPage()
    // =====================================================

    window.educationPage = function () {
        return `
        <section class="bbb11-study-page">

            <style>
                .bbb11-study-page {
                    font-family: Arial, sans-serif;
                    color: #26352b;
                    padding: 14px;
                    max-width: 1450px;
                    margin: auto;
                }

                .bbb11-study-page * {
                    box-sizing: border-box;
                }

                .bbb11-study-header {
                    padding: 20px;
                    text-align: center;
                    color: #fff0ad;
                    background: linear-gradient(135deg, #124a32, #06281b);
                    border: 2px solid #d6b54e;
                    border-radius: 12px;
                }

                .bbb11-study-header h2 {
                    font-size: clamp(19px, 3vw, 27px);
                    margin: 8px 0;
                }

                .bbb11-study-header p {
                    margin: 0;
                    line-height: 1.6;
                }

                .bbb11-study-categories {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 12px;
                    margin: 16px 0;
                }

                .bbb11-study-category {
                    display: flex;
                    align-items: center;
                    gap: 13px;
                    text-align: left;
                    padding: 18px;
                    background: #fffdf6;
                    border: 1px solid #d9bd60;
                    border-radius: 10px;
                    cursor: pointer;
                    color: #174b32;
                }

                .bbb11-study-category:hover {
                    background: #f2f6e9;
                }

                .bbb11-study-category-icon {
                    display: grid;
                    place-items: center;
                    width: 48px;
                    height: 48px;
                    flex-shrink: 0;
                    border-radius: 9px;
                    background: #174b32;
                    color: #ffe58a;
                    font-size: 21px;
                }

                .bbb11-study-category-text {
                    flex: 1;
                    min-width: 0;
                }

                .bbb11-study-category-text strong,
                .bbb11-study-category-text small {
                    display: block;
                    line-height: 1.5;
                }

                .bbb11-study-category-text small {
                    color: #66736a;
                    margin-top: 5px;
                }

                .bbb11-study-detail-head,
                .bbb11-study-viewer-head {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 10px;
                    flex-wrap: wrap;
                }

                .bbb11-study-detail-head {
                    margin: 18px 0;
                }

                .bbb11-study-detail-head h3,
                .bbb11-study-viewer-head h3 {
                    margin: 0;
                    color: #174b32;
                }

                .bbb11-study-detail-head p {
                    margin: 6px 0;
                    color: #68736a;
                }

                .bbb11-study-back,
                .bbb11-study-action {
                    border: 0;
                    border-radius: 6px;
                    padding: 9px 11px;
                    background: #174b32;
                    color: #fff1ae;
                    cursor: pointer;
                    font-weight: bold;
                }

                .bbb11-study-columns {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 14px;
                }

                .bbb11-study-card {
                    min-width: 0;
                    padding: 13px;
                    border: 1px solid #e0d5a9;
                    border-radius: 10px;
                    background: #fffdf6;
                }

                .bbb11-study-card h4 {
                    margin: 2px 0 12px;
                    color: #174b32;
                }

                .bbb11-study-item {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    flex-wrap: wrap;
                    padding: 10px 0;
                    border-bottom: 1px solid #e8e5d8;
                }

                .bbb11-study-item-icon {
                    font-size: 20px;
                }

                .bbb11-study-item-name {
                    flex: 1;
                    min-width: 120px;
                    overflow-wrap: anywhere;
                    line-height: 1.45;
                }

                .bbb11-study-item-name strong,
                .bbb11-study-item-name small {
                    display: block;
                }

                .bbb11-study-item-name small {
                    font-size: 11px;
                    color: #8a6d22;
                    margin-top: 4px;
                }

                .bbb11-study-action {
                    font-size: 12px;
                    padding: 8px 9px;
                }

                .bbb11-study-action.secondary {
                    background: #8a1919;
                }

                .bbb11-study-viewer {
                    margin: 18px 0;
                    padding: 14px;
                    border: 2px solid #c8aa43;
                    border-radius: 10px;
                    background: #f7f5eb;
                    scroll-margin-top: 18px;
                }

                .bbb11-study-viewer[hidden],
                .bbb11-study-detail[hidden],
                .bbb11-study-categories[hidden] {
                    display: none !important;
                }

                .bbb11-study-frame {
                    display: block;
                    width: 100%;
                    height: min(70vh, 760px);
                    min-height: 390px;
                    margin-top: 12px;
                    border: 1px solid #ccc;
                    border-radius: 6px;
                    background: #fff;
                }

                .bbb11-study-open {
                    display: inline-block;
                    margin-top: 10px;
                    color: #174b32;
                    font-weight: bold;
                }

                .bbb11-study-note {
                    font-size: 13px;
                    line-height: 1.6;
                    color: #665f4a;
                    margin-top: 8px;
                }

                @media (max-width: 760px) {
                    .bbb11-study-categories,
                    .bbb11-study-columns {
                        grid-template-columns: 1fr;
                    }

                    .bbb11-study-category {
                        padding: 14px;
                    }

                    .bbb11-study-frame {
                        height: 60vh;
                        min-height: 330px;
                    }
                }
            </style>

            <header class="bbb11-study-header">
                <div style="font-size:32px">🎓</div>
                <h2>HỌC TẬP</h2>
                <p>
                    QUÂN SỰ · CHÍNH TRỊ · ĐIỀU LỆNH ĐỘI NGŨ ·
                    KỶ LUẬT, NỀ NẾP CHÍNH QUY
                </p>
            </header>

            <div class="bbb11-study-categories"
                id="bbb11-study-categories">

                ${window.BBB11_TAI_LIEU_HOC_TAP.map(function (group) {
                    return `
                    <button type="button"
                        class="bbb11-study-category"
                        data-study-action="category"
                        data-study-group="${escapeHTML(group.id)}">

                        <span class="bbb11-study-category-icon">
                            <i class="fa-solid ${escapeHTML(group.icon)}"></i>
                        </span>

                        <span class="bbb11-study-category-text">
                            <strong>${escapeHTML(group.title)}</strong>
                            <small>${escapeHTML(group.description)}</small>
                            <small>5 bài học · 5 video · Bấm để mở</small>
                        </span>

                        <span>›</span>
                    </button>
                    `;
                }).join("")}

            </div>

            <section class="bbb11-study-detail"
                id="bbb11-study-detail" hidden>
                <div id="bbb11-study-detail-content"></div>
            </section>

            <section class="bbb11-study-viewer"
                id="bbb11-study-viewer" hidden>

                <div class="bbb11-study-viewer-head">
                    <h3 id="bbb11-study-title">
                        KHUNG XEM NỘI DUNG HỌC TẬP
                    </h3>

                    <button type="button"
                        class="bbb11-study-back"
                        data-study-action="close-viewer">
                        Đóng khung
                    </button>
                </div>

                <iframe
                    id="bbb11-study-frame"
                    class="bbb11-study-frame"
                    title="Khung xem nội dung học tập"
                    src="about:blank"
                    loading="lazy"
                    allowfullscreen>
                </iframe>

                <a id="bbb11-study-open"
                    class="bbb11-study-open"
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    hidden>
                    Mở tài liệu/video gốc ↗
                </a>

                <div class="bbb11-study-note"
                    id="bbb11-study-note">
                    Chọn bài học hoặc video trong danh sách.
                </div>
            </section>

     
            <!-- KHUNG 2: TRÌNH CHIẾU PDF -->
            <section class="bbb11-study-viewer"
                id="bbb11-study-presentation" hidden>

                <div class="bbb11-study-viewer-head">
                    <h3 id="bbb11-presentation-title">
                        KHUNG TRÌNH CHIẾU PDF
                    </h3>

                    <button type="button"
                        class="bbb11-study-back"
                        data-study-action="close-presentation">
                        Đóng trình chiếu PDF
                    </button>
                </div>

                <iframe
                    id="bbb11-presentation-frame"
                    class="bbb11-study-frame"
                    title="Khung trình chiếu PDF"
                    src="about:blank"
                    loading="lazy"
                    allowfullscreen>
                </iframe>

                <a id="bbb11-presentation-open"
                    class="bbb11-study-open"
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    hidden>
                    Mở PDF gốc ↗
                </a>

                <div class="bbb11-study-note"
                    id="bbb11-presentation-note">
                    Chọn Trình chiếu ở một bài học PDF.
                </div>
            </section>


            <!-- KHUNG 3: XEM VÀ TRÌNH CHIẾU POWERPOINT -->
            <section class="bbb11-study-viewer"
                id="bbb11-powerpoint-viewer" hidden>

                <div class="bbb11-study-viewer-head">
                    <h3 id="bbb11-powerpoint-title">
                        KHUNG XEM VÀ TRÌNH CHIẾU POWERPOINT
                    </h3>

                    <button type="button"
                        class="bbb11-study-back"
                        data-study-action="close-powerpoint">
                        Đóng PowerPoint
                    </button>
                </div>

                <iframe
                    id="bbb11-powerpoint-frame"
                    class="bbb11-study-frame"
                    title="Khung xem và trình chiếu PowerPoint"
                    src="about:blank"
                    loading="lazy"
                    allowfullscreen>
                </iframe>

               

<a id="bbb11-powerpoint-open"
   class="bbb11-study-open"
   href="#"
   target="_blank"
   rel="noopener noreferrer"
   referrerpolicy="no-referrer"
   hidden>
   Mở PowerPoint gốc ↗
</a>



                <div class="bbb11-study-note"
                    id="bbb11-powerpoint-note">
                    Chọn PowerPoint trong danh sách bài học để xem tại đây.
                </div>
            </section>

        </section>
        `;
    };


    // =====================================================
    // 7. XỬ LÝ NÚT BẤM
    // Cài một lần, không ghi đè các sự kiện khác của hệ thống
    // =====================================================

    if (!window.bbb11StudyEventsInstalled) {
        window.bbb11StudyEventsInstalled = true;

        document.addEventListener("click", function (event) {
            const button = event.target.closest("[data-study-action]");
            if (!button) return;

            const action = button.dataset.studyAction;

if (action === "close-powerpoint") {
    const panel = document.getElementById(
        "bbb11-powerpoint-viewer"
    );
    const frame = document.getElementById(
        "bbb11-powerpoint-frame"
    );

    if (frame) frame.src = "about:blank";
    if (panel) panel.hidden = true;
    return;
}

if (action === "powerpoint") {
    const group = layDanhMuc(
        button.dataset.studyGroup
    );

    if (!group) return;

    const index = Number(button.dataset.studyIndex);
    const item = (group.presentations || [])[index];

    if (!item) return;

    xemPowerPoint(item.title, item.url);
    return;
}


            if (action === "category") {
                const group = layDanhMuc(button.dataset.studyGroup);
                if (group) hienThiDanhMuc(group);
                return;
            }

            if (action === "back") {
                const detail = document.getElementById(
                    "bbb11-study-detail"
                );

                const categories = document.getElementById(
                    "bbb11-study-categories"
                );

                if (detail) detail.hidden = true;
                if (categories) categories.hidden = false;
                return;
            }

            if (action === "close-viewer") {
                const panel = document.getElementById(
                    "bbb11-study-viewer"
                );

                const frame = document.getElementById(
                    "bbb11-study-frame"
                );

                if (frame) frame.src = "about:blank";
                if (panel) panel.hidden = true;
                return;
            }

            if (action === "close-presentation") {
                const panel = document.getElementById(
                    "bbb11-study-presentation"
                );

                const frame = document.getElementById(
                    "bbb11-presentation-frame"
                );

                if (frame) frame.src = "about:blank";
                if (panel) panel.hidden = true;
                return;
            }

            if (
                action === "document" ||
                action === "video" ||
                action === "present"
            ) {
                const group = layDanhMuc(
                    button.dataset.studyGroup
                );

                if (!group) return;

                const index = Number(button.dataset.studyIndex);
                const type = action === "video" ? "video" : "document";

                const item = (
                    type === "video"
                        ? group.videos
                        : group.documents
                )[index];

                if (!item) return;

                if (action === "present") {
                    trinhChieuPDF(item.title, item.url);
                } else {
                    xemNoiDung(item.title, item.url, type);
                }
            }
        });
    }
})();

/* BBB11 - CHẶN NÚT POWERPOINT ĐIỀU HƯỚNG TAB HIỆN TẠI */
(function () {
    "use strict";

    document.addEventListener("click", function (event) {
        const target = event.target;
        if (!(target instanceof Element)) return;

        const link = target.closest("#bbb11-powerpoint-open");
        if (!link || link.hidden) return;

        const url = link.href;

        // Không cho sự kiện click lan tới các trình xử lý khác
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();

        if (!url || url === "#" || !/^https:\/\//i.test(url)) {
            alert("Đường dẫn PowerPoint không hợp lệ.");
            return;
        }

        // Mở tab mới ngay trong thao tác bấm của người dùng
        const newTab = window.open(
            url,
            "_blank",
            "noopener,noreferrer"
        );

        if (!newTab) {
            alert("Trình duyệt đã chặn tab mới. Hãy cho phép cửa sổ bật lên.");
        }
    }, true);
})();

})();

/* =========================================
   BBB11 - MODULE TIN ĐƠN VỊ
========================================= */

(function () {
    "use strict";

    // Thay URL ảnh mẫu bằng URL công khai từ Supabase Storage.
    const TIN_DON_VI = [
        {
            id: 1,
            ngay: "27",
            thang: "Th12",
            nam: "2026",
            tieuDe: "Chiều ngày 30/12, đồng chí Đại tá Hồ Viết Quảng - Phó Chính uỷ Sư đoàn kiểm tra công tác chuẩn bị tập huấn cán bộ huấn luyện giai đoạn 1 năm 2027",
            tomTat: "Chủ động chuẩn bị tốt mọi mặt, bảo đảm cho nhiệm vụ huấn luyện năm 2027 đạt kết quả cao.",
            noiDung:
                "Chiều ngày 30/12, đồng chí Đại tá Hồ Viết Quảng - Phó Chính uỷ Sư đoàn kiểm tra công tác chuẩn bị tập huấn cán bộ huấn luyện giai đoạn 1 năm 2027 và chăm sóc hoa Tết.\n\nCán bộ, chiến sĩ phát huy tinh thần trách nhiệm, chủ động khắc phục khó khăn, quyết tâm hoàn thành tốt nhiệm vụ được giao.",
            anh: [
                "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/anh%205.jpg",
                "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/anh%206.jpg",
                "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/anh%207.jpg",
                "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/anh%207.jpg",
                "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/anh%207.jpg",
                 "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/anh%207.jpg",
                "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/anh%207.jpg",
                "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/anh%208.jpg"
            ],
            anhDaiDien: 0
        },
        {
            id: 2,
            ngay: "28",
            thang: "Th12",
            nam: "2026",
            tieuDe: "Tích cực chuẩn bị đón Tết Nguyên đán Đinh Mùi 2027",
            tomTat: "Đơn vị tích cực chăm sóc hoa Tết, củng cố cảnh quan doanh trại xanh, sạch, đẹp.",
            noiDung:
                "Cán bộ, chiến sĩ Đại đội 11 tích cực chăm sóc hoa, cây cảnh, củng cố cảnh quan môi trường và chuẩn bị các hoạt động đón Tết Nguyên đán năm 2027.",
            anh: ["https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/IMG_0135.JPG", "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/IMG_0490.JPG",
                "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/IMG_0153.JPG" ],
            anhDaiDien: 0
        },
        {
            id: 3,
            ngay: "30",
            thang: "Th12",
            nam: "2026",
            tieuDe: "Tối ngày 30/12, Sư đoàn tổ chức Hội nghị thông báo chính trị, thời sự tháng 12 năm 2026",
            tomTat: "Đồng chí Đại tá Phan Nguyên Anh Dũng - Chủ nhiệm Chính trị Sư đoàn thông tin các chuyên đề..",
            noiDung:
                "Tối ngày 30/12, Sư đoàn tổ chức Hội nghị thông báo chính trị, thời sự tháng 12 năm 2026 đối với SQ, QNCN .",
            anh: ["https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/anh1.jpg","https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/anh2.jpg","https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/anh%203.jpg","https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/anh%204.jpg"],
            anhDaiDien: 0
        },
        {
            id: 4,
            ngay: "29",
            thang: "Th12",
            nam: "2026",
            tieuDe: "Tổ chức các hoạt động tăng gia sản xuất tại đơn vị, chăm lo đời sống bộ đội",
            tomTat: "Quan tâm đời sống vật chất, tinh thần, tạo động lực để cán bộ, chiến sĩ an tâm công tác.",
            noiDung:
                "Cán bộ, chiến sĩ Đại đội tăng gia sản xuất, chăm sóc vườn rau cải vườn tăng gia chăm lo đời sống bộ đội, xây dựng môi trường văn hóa lành mạnh và nâng cao chất lượng.",
            anh: ["https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/IMG_0459.JPG","https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/IMG_0449.JPG","https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/IMG_0463.JPG","https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/IMG_0473.JPG"],
            anhDaiDien: 0
        }
    ];

    let dangXemTatCa = false;
    let tinDangMo = null;

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (c) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[c];
        });
    }

    function layAnh(tin, viTri) {
        const url = tin.anh && tin.anh[viTri];
        if (!url || url.startsWith("THAY_URL_")) return "";
        return url;
    }

    function taoTheAnh(tin, viTri, lop) {
        const url = layAnh(tin, viTri);

        if (!url) {
            return `
                <div class="tdv-empty">
                    Chưa thêm ảnh cho tin này
                </div>`;
        }

        return `
            <button class="tdv-image-card ${lop || ""}"
                    type="button"
                    data-tin-id="${tin.id}"
                    aria-label="Xem tin: ${escapeHTML(tin.tieuDe)}">
                <img src="${escapeHTML(url)}"
                     alt="${escapeHTML(tin.tieuDe)}"
                     loading="lazy"
                     
onerror="this.style.display='none'">

                <span class="tdv-image-caption">
                    ${escapeHTML(tin.tieuDe)}
                </span>
            </button>`;
    }

    function taoTinNgan(tin) {
        return `
            <div class="tdv-news-item">
                <div class="tdv-news-date">
                    <strong>${escapeHTML(tin.ngay)}</strong>
                    <span>${escapeHTML(tin.thang)}</span>
                </div>
                <button class="tdv-news-title"
                        type="button"
                        data-tin-id="${tin.id}">
                    ${escapeHTML(tin.tieuDe)}
                </button>
            </div>`;
    }

    function taoTheTin(tin) {
        const anh = layAnh(tin, tin.anhDaiDien || 0);

        return `
            <article class="tdv-news-card">
                ${
                    anh
                        ? `<img src="${escapeHTML(anh)}"
                                alt="${escapeHTML(tin.tieuDe)}"
                                loading="lazy">`
                        : `<div class="tdv-empty">Chưa thêm ảnh</div>`
                }
                <div class="tdv-news-card-body">
                    <small>${escapeHTML(tin.ngay)}/${escapeHTML(tin.thang)}/${escapeHTML(tin.nam)}</small>
                    <h3>${escapeHTML(tin.tieuDe)}</h3>
                    <p>${escapeHTML(tin.tomTat)}</p>
                    <button class="tdv-button"
                            type="button"
                            data-tin-id="${tin.id}">
                        Đọc tin <span>→</span>
                    </button>
                </div>
            </article>`;
    }
// Tạo lại khung xem ảnh sau mỗi lần hiển thị tin
tdvTaoKhungXemAnh();
    function hienThiTrangTin() {
        const root = document.getElementById("bbb11TinDonVi");
        if (!root) return;

        const danhSach = TIN_DON_VI.slice().reverse();

        root.innerHTML = `
            <div class="tdv-header">
                <div class="tdv-heading">
                    <i class="fas fa-newspaper"></i>
                    <span>Tin đơn vị</span>
                </div>
                <button class="tdv-button"
                        type="button"
                        data-action="all">
                    Xem thêm <span>→</span>
                </button>
            </div>

            <div class="${dangXemTatCa ? "tdv-hidden" : ""}">
                <div class="tdv-feature">
                    <div>
                        ${
                            danhSach[0]
                                ? taoTheAnh(danhSach[0], 0, "tdv-main-image")
                                : ""
                        }
                    </div>

                    <div class="tdv-small-images">
                        ${
                            danhSach[0]
                                ? danhSach[0].anh
                                    .slice(1, 3)
                                    .map((_, i) =>
                                        taoTheAnh(danhSach[0], i + 1, "")
                                    ).join("")
                                : ""
                        }
                    </div>

                    <div class="tdv-news-list">
                        ${
                            danhSach.length
                                ? danhSach.slice(0, 5).map(taoTinNgan).join("")
                                : `<div class="tdv-empty">Chưa có tin đơn vị.</div>`
                        }
                        <div class="tdv-list-footer">
                            <button class="tdv-button"
                                    type="button"
                                    data-action="all">
                                Xem tất cả →
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="${dangXemTatCa ? "" : "tdv-hidden"}">
                <button class="tdv-button"
                        type="button"
                        data-action="home">
                    ← Quay lại tin nổi bật
                </button>
                <div class="tdv-all-news">
                    ${danhSach.map(taoTheTin).join("")}
                </div>
            </div>

            <div id="bbb11TinChiTiet"
                 class="${tinDangMo ? "" : "tdv-hidden"}">
                ${taoChiTiet()}
            </div>
        `;
    }

    
function taoChiTiet() {
    const tin = TIN_DON_VI.find(
        item => item.id === tinDangMo
    );

    if (!tin) return "";

    return `
        <div class="tdv-detail">
            <button class="tdv-button"
                    type="button"
                    data-action="close-detail">
                ← Quay lại
            </button>

            <h2>${escapeHTML(tin.tieuDe)}</h2>

            <small>
                ${escapeHTML(tin.ngay)}/${escapeHTML(tin.thang)}/${escapeHTML(tin.nam)}
            </small>

            <p>${escapeHTML(tin.noiDung)}</p>

            <div class="tdv-gallery">
                ${(tin.anh || []).map(url => {
                    if (!url || url.startsWith("THAY_URL_")) {
                        return "";
                    }

                    return `
                        <img
                            src="${escapeHTML(url)}"
                            alt="${escapeHTML(tin.tieuDe)}"
                            loading="lazy"
                            onerror="this.style.display='none'"
                        >
                    `;
                }).join("")}
            </div>
        </div>
    `;
}


    function moTin(id) {
        tinDangMo = Number(id);
        hienThiTrangTin();

        const detail = document.getElementById("bbb11TinChiTiet");
        if (detail) {
            detail.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }

    function ganSuKien() {
        const root = document.getElementById("bbb11TinDonVi");
        if (!root || root.dataset.bound === "true") return;

        root.dataset.bound = "true";

        root.addEventListener("click", function (event) {
            const button = event.target.closest("button");
            if (!button || !root.contains(button)) return;

            if (button.dataset.tinId) {
                moTin(button.dataset.tinId);
                return;
            }

            switch (button.dataset.action) {
                case "all":
                    dangXemTatCa = true;
                    tinDangMo = null;
                    hienThiTrangTin();
                    break;

                case "home":
                    dangXemTatCa = false;
                    tinDangMo = null;
                    hienThiTrangTin();
                    break;

                case "close-detail":
                    tinDangMo = null;
                    hienThiTrangTin();
                    break;
            }
        });
    }

/* XEM ẢNH PHÓNG TO VÀ CHUYỂN ẢNH BBB11 */
let tdvAnhDangXem = [];
let tdvViTriAnh = 0;

function tdvTaoKhungXemAnh() {
    const root = document.getElementById("bbb11TinDonVi");
    if (!root || root.querySelector(".tdv-lightbox")) return;

    root.insertAdjacentHTML("beforeend", `
        <div class="tdv-lightbox" hidden
             role="dialog" aria-modal="true"
             aria-label="Xem ảnh Tin đơn vị">
            <button type="button"
                    class="tdv-lb-btn tdv-lb-close"
                    data-lb="close"
                    aria-label="Đóng">×</button>

            <button type="button"
                    class="tdv-lb-btn tdv-lb-prev"
                    data-lb="prev"
                    aria-label="Ảnh trước">‹</button>

            <img class="tdv-lb-image" src="" alt="Ảnh đơn vị">

            <button type="button"
                    class="tdv-lb-btn tdv-lb-next"
                    data-lb="next"
                    aria-label="Ảnh tiếp theo">›</button>

            <div class="tdv-lb-count"></div>
        </div>
    `);
}

function tdvCapNhatAnhPhongTo() {
    const root = document.getElementById("bbb11TinDonVi");
    const box = root?.querySelector(".tdv-lightbox");
    if (!box || !tdvAnhDangXem.length) return;

    const img = box.querySelector(".tdv-lb-image");
    img.src = tdvAnhDangXem[tdvViTriAnh];
    box.querySelector(".tdv-lb-count").textContent =
        `${tdvViTriAnh + 1} / ${tdvAnhDangXem.length}`;

    const nhieuAnh = tdvAnhDangXem.length > 1;
    box.querySelector(".tdv-lb-prev").hidden = !nhieuAnh;
    box.querySelector(".tdv-lb-next").hidden = !nhieuAnh;
}

function tdvMoAnh(url, danhSach) {
    tdvAnhDangXem = danhSach;
    tdvViTriAnh = Math.max(0, danhSach.indexOf(url));

    tdvTaoKhungXemAnh();

    const root = document.getElementById("bbb11TinDonVi");
    const box = root?.querySelector(".tdv-lightbox");
    if (!box) return;

    box.hidden = false;
    tdvCapNhatAnhPhongTo();
}

function tdvDongAnh() {
    const root = document.getElementById("bbb11TinDonVi");
    const box = root?.querySelector(".tdv-lightbox");
    if (box) {
        box.hidden = true;
        box.querySelector(".tdv-lb-image").src = "";
    }
}

function tdvChuyenAnh(buoc) {
    if (!tdvAnhDangXem.length) return;

    tdvViTriAnh =
        (tdvViTriAnh + buoc + tdvAnhDangXem.length) %
        tdvAnhDangXem.length;

    tdvCapNhatAnhPhongTo();
}

function tdvGanSuKienXemAnh() {
    const root = document.getElementById("bbb11TinDonVi");
    if (!root || root.dataset.lightboxBound === "true") return;

    root.dataset.lightboxBound = "true";

    root.addEventListener("click", function (event) {
        const img = event.target.closest(".tdv-gallery img");

        if (img && root.contains(img)) {
            const danhSach = Array.from(
                img.closest(".tdv-gallery").querySelectorAll("img")
            )
                .filter(item =>
                    item.src &&
                    item.style.display !== "none" &&
                    item.complete &&
                    item.naturalWidth > 0
                )
                .map(item => item.src);

            if (danhSach.length) {
                tdvMoAnh(img.src, danhSach);
            }
            return;
        }

        const button = event.target.closest("[data-lb]");
        if (!button) return;

        if (button.dataset.lb === "close") tdvDongAnh();
        if (button.dataset.lb === "prev") tdvChuyenAnh(-1);
        if (button.dataset.lb === "next") tdvChuyenAnh(1);

        if (event.target.classList.contains("tdv-lightbox")) {
            tdvDongAnh();
        }
    });

    document.addEventListener("keydown", function (event) {
        const box = root.querySelector(".tdv-lightbox");
        if (!box || box.hidden) return;

        if (event.key === "Escape") tdvDongAnh();
        if (event.key === "ArrowLeft") tdvChuyenAnh(-1);
        if (event.key === "ArrowRight") tdvChuyenAnh(1);
    });
}

    window.tinDonViPage = function () {
        const content = document.getElementById("pageContent");

        if (!content) {
            console.error("BBB11: Không tìm thấy #pageContent");
            return;
        }

        content.innerHTML = `
            <section id="bbb11TinDonVi">
                <div class="tdv-empty">Đang tải tin đơn vị...</div>
            </section>`;

ganSuKien();
hienThiTrangTin();
tdvTaoKhungXemAnh();
tdvGanSuKienXemAnh();
    };

    // Hàm cho phép bổ sung tin mới từ code khác.
    window.themTinDonVi = function (tinMoi) {
        if (!tinMoi || !tinMoi.tieuDe) {
            console.error("Tin mới phải có tiêu đề.");
            return;
        }

        tinMoi.id = Date.now();
        tinMoi.ngay = tinMoi.ngay || "";
        tinMoi.thang = tinMoi.thang || "";
        tinMoi.nam = tinMoi.nam || String(new Date().getFullYear());
        tinMoi.tomTat = tinMoi.tomTat || "";
        tinMoi.noiDung = tinMoi.noiDung || "";
        tinMoi.anh = Array.isArray(tinMoi.anh) ? tinMoi.anh : [];
        tinMoi.anhDaiDien = 0;

        TIN_DON_VI.push(tinMoi);

        if (document.getElementById("bbb11TinDonVi")) {
            hienThiTrangTin();
        }
    };

    window.taiLaiTinDonVi = hienThiTrangTin;
})();




