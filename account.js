

"use strict";

// =====================================================
// BBB11 - ĐĂNG NHẬP VÀ QUẢN LÝ TÀI KHOẢN
// TIỂU ĐOÀN 3 - ĐẠI ĐỘI 11
// =====================================================

// 1. BIẾN TOÀN CỤC

let bbb11CurrentUser = null;
let bbb11CurrentRole = null;
let bbb11CurrentProfile = null;

const ADMIN_PAGES = [
    "admin",
    "members",
    "accounts",
    "attendance",
    "activities",
    "reports",
    "score"
];

// =====================================================
// 2. LẤY SUPABASE CLIENT
// =====================================================

function getBBB11Client() {
    if (window.supabaseClient) {
        return window.supabaseClient;
    }

    if (typeof supabaseClient !== "undefined") {
        return supabaseClient;
    }

    throw new Error(
        "Chưa khởi tạo Supabase Client. Kiểm tra supabase.js."
    );
}

// =====================================================
// 3. ĐỒNG BỘ TRẠNG THÁI NGƯỜI DÙNG
// =====================================================

function capNhatTrangThaiBBB11(user, profile) {
    bbb11CurrentUser = user || null;
    bbb11CurrentProfile = profile || null;
    bbb11CurrentRole = profile?.role || null;

    window.bbb11CurrentUser = bbb11CurrentUser;
    window.bbb11CurrentProfile = bbb11CurrentProfile;
    window.bbb11CurrentRole = bbb11CurrentRole;
}

// =====================================================
// 4. LẤY HỒ SƠ TỪ SUPABASE
// Bảng: bbb11_profiles
// =====================================================

async function layHoSoBBB11(userId, email = "") {
    const client = getBBB11Client();

    const { data, error } = await client
        .from("bbb11_profiles")
        .select(`
            id,
            full_name,
            platoon,
            created_at,
            service_number,
            position,
            role,
            is_active,
            updated_at
        `)
        .eq("id", userId)
        .maybeSingle();

    if (error) {
        throw error;
    }

    if (!data) {
        throw new Error(
            "Không tìm thấy hồ sơ trong bảng bbb11_profiles."
        );
    }

    if (data.is_active !== true) {
        throw new Error(
            "Tài khoản đã bị khóa. Vui lòng liên hệ quản trị viên."
        );
    }

    const roleRaw = String(data.role || "")
        .trim()
        .toLowerCase();

    let role = "";

    if (roleRaw === "admin") {
        role = "admin";
    } else if (
        ["user", "chien_si", "chiến_sĩ", "soldier"].includes(roleRaw)
    ) {
        role = "user";
    }

    if (!role) {
        throw new Error(
            "Vai trò tài khoản không hợp lệ: " + roleRaw
        );
    }

    return {
        ...data,
        email: email,
        role: role
    };
}

// =====================================================
// 5. HIỂN THỊ GIAO DIỆN SAU ĐĂNG NHẬP
// =====================================================

function hienThiGiaoDienDaDangNhap(profile) {
    document.body.classList.remove("login-page");

    const loginPage = document.getElementById("loginPage");
    const app = document.querySelector(".app");

    if (loginPage) {
        loginPage.classList.add("hidden");
    }

    if (app) {
        app.classList.remove("hidden");
    }

    const ten =
        profile.full_name ||
        profile.email ||
        "Người dùng BBB11";

    const userName = document.getElementById("userName");
    const welcomeName = document.getElementById("welcomeName");

    if (userName) {
        userName.textContent =
            ten + " (" + profile.role + ")";
    }

    if (welcomeName) {
        welcomeName.textContent = ten;
    }

    try {
        sessionStorage.setItem(
            "bbb11_login",
            JSON.stringify({
                id: profile.id,
                ten: ten,
                email: profile.email,
                role: profile.role
            })
        );
    } catch (error) {
        console.warn(
            "Không thể lưu thông tin phiên:",
            error
        );
    }

    // Ẩn các mục quản trị đối với tài khoản chiến sĩ.
    document.querySelectorAll(".menu-btn").forEach(button => {
        const onclick = button.getAttribute("onclick") || "";
        const match = onclick.match(
            /showPage\(['"]([^'"]+)['"]\)/
        );

        if (!match) return;

        const page = match[1];

        if (ADMIN_PAGES.includes(page)) {
            button.style.display =
                profile.role === "admin" ? "" : "none";
        }
    });
}

// =====================================================
// 6. ĐỒNG BỘ HỒ SƠ CHIẾN SĨ
// =====================================================

async function dongBoHoSoBBB11(user, hoTen, trungDoi) {
    const client = getBBB11Client();

    if (!user?.id) {
        throw new Error(
            "Không xác định được tài khoản đang đăng nhập."
        );
    }

    hoTen = String(hoTen || "").trim();
    trungDoi = String(trungDoi || "").trim();

    if (!hoTen || !trungDoi) {
        throw new Error(
            "Vui lòng nhập đầy đủ họ tên và trung đội."
        );
    }

    const { data: profile, error: loiProfile } = await client
        .from("bbb11_profiles")
        .update({
            full_name: hoTen,
            platoon: trungDoi,
            updated_at: new Date().toISOString()
        })
        .eq("id", user.id)
        .select()
        .maybeSingle();

    if (loiProfile) {
        throw loiProfile;
    }

    if (!profile) {
        throw new Error(
            "Không cập nhật được hồ sơ. Kiểm tra chính sách UPDATE/RLS."
        );
    }

    // Đồng bộ bảng thành viên nếu bảng này tồn tại.
    try {
        const { data: thanhVien, error: loiTim } = await client
            .from("bbb11_members")
            .select("id, ma_so, user_id")
            .eq("user_id", user.id)
            .maybeSingle();

        if (loiTim) {
            console.warn(
                "Không thể đọc bbb11_members:",
                loiTim.message
            );
        } else {
            const maSo =
                thanhVien?.ma_so ||
                (
                    "TV-" +
                    user.id
                        .replace(/-/g, "")
                        .slice(0, 8)
                        .toUpperCase()
                );

            const duLieu = {
                user_id: user.id,
                ma_so: maSo,
                ho_ten: hoTen,
                tieu_doi: trungDoi
            };

            let ketQua;

            if (thanhVien) {
                ketQua = await client
                    .from("bbb11_members")
                    .update(duLieu)
                    .eq("user_id", user.id);
            } else {
                ketQua = await client
                    .from("bbb11_members")
                    .insert(duLieu);
            }

            if (ketQua.error) {
                console.warn(
                    "Không đồng bộ được bảng thành viên:",
                    ketQua.error.message
                );
            }
        }
    } catch (error) {
        console.warn(
            "Bỏ qua đồng bộ bảng thành viên:",
            error.message
        );
    }

    return {
        ...profile,
        email: user.email,
        role: profile.role
    };
}

// =====================================================
// 7. KIỂM TRA HỒ SƠ CÁ NHÂN
// =====================================================


async function kiemTraHoSoCaNhanBBB11(user, profile) {
    // Đã khai báo đủ thông tin thì không hỏi lại
    if (
        profile.full_name?.trim() &&
        profile.service_number?.trim() &&
        profile.platoon?.trim()
    ) {
        return profile;
    }

    return new Promise((resolve, reject) => {
        const oldForm = document.getElementById("bbb11ProfileSetup");
        if (oldForm) oldForm.remove();

        const overlay = document.createElement("div");
        overlay.id = "bbb11ProfileSetup";

        overlay.innerHTML = `
            <div class="bbb11-profile-card">
                <div class="bbb11-profile-icon">
                    <i class="fa-solid fa-user-shield"></i>
                </div>

                <h2>KHAI BÁO THÔNG TIN CÁ NHÂN</h2>
                <p class="bbb11-profile-desc">
                    Vui lòng hoàn thiện thông tin để sử dụng hệ thống BBB11.
                </p>

                <form id="bbb11ProfileForm">
                    <label>Họ và tên <span>*</span>
                        <input id="bbb11ProfileName"
                            maxlength="150"
                            required
                            placeholder="Nhập họ và tên"
                            value="${String(profile.full_name || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")}">
                    </label>

                    <label>Số quân nhân <span>*</span>
                        <input id="bbb11ProfileService"
                            maxlength="80"
                            required
                            placeholder="Nhập số quân nhân"
                            value="${String(profile.service_number || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")}">
                    </label>

                    <label>Trung đội <span>*</span>
                        <select id="bbb11ProfilePlatoon" required>
                            <option value="">-- Chọn trung đội --</option>
                            ${["Trung đội 1", "Trung đội 2", "Trung đội 3"].map(t => `
                                <option value="${t}" ${profile.platoon === t ? "selected" : ""}>${t}</option>
                            `).join("")}
                        </select>
                    </label>

                    <label>Chức vụ
                        <input id="bbb11ProfilePosition"
                            maxlength="120"
                            placeholder="Ví dụ: Tiểu đội trưởng"
                            value="${String(profile.position || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")}">
                    </label>

                    <p id="bbb11ProfileError" role="alert"></p>

                    <button type="submit" id="bbb11ProfileSubmit">
                        <i class="fa-solid fa-floppy-disk"></i>
                        LƯU THÔNG TIN
                    </button>
                </form>
            </div>
        `;

        const style = document.createElement("style");
        style.id = "bbb11ProfileSetupStyle";
        style.textContent = `
            #bbb11ProfileSetup {
                position: fixed; inset: 0; z-index: 99999;
                display: flex; align-items: center; justify-content: center;
                padding: 18px; overflow-y: auto;
                background: rgba(8, 20, 35, .82);
            }
            .bbb11-profile-card {
                box-sizing: border-box; width: 100%; max-width: 480px;
                padding: 28px; border-radius: 18px;
                background: #fff; color: #172033;
                box-shadow: 0 20px 60px rgba(0,0,0,.3);
                font-family: Arial, sans-serif;
            }
            .bbb11-profile-icon {
                width: 54px; height: 54px; border-radius: 50%;
                display: grid; place-items: center; margin: 0 auto 12px;
                background: #e8f0ff; color: #174ea6; font-size: 24px;
            }
            .bbb11-profile-card h2 {
                margin: 0; text-align: center; font-size: 21px;
                color: #173b72;
            }
            .bbb11-profile-desc {
                text-align: center; color: #586579;
                font-size: 14px; line-height: 1.5; margin: 10px 0 22px;
            }
            .bbb11-profile-card label {
                display: block; margin: 14px 0 0;
                font-size: 14px; font-weight: 700; color: #26354b;
            }
            .bbb11-profile-card label span { color: #c62828; }
            .bbb11-profile-card input,
            .bbb11-profile-card select {
                box-sizing: border-box; display: block; width: 100%;
                margin-top: 7px; padding: 12px;
                border: 1px solid #cbd5e1; border-radius: 8px;
                background: #fff; color: #172033; font-size: 15px;
            }
            .bbb11-profile-card input:focus,
            .bbb11-profile-card select:focus {
                outline: 2px solid #8bb8ff; border-color: #2459a9;
            }
            #bbb11ProfileSubmit {
                width: 100%; margin-top: 22px; padding: 13px;
                border: 0; border-radius: 8px; cursor: pointer;
                background: #174a91; color: #fff;
                font-weight: 700; font-size: 15px;
            }
            #bbb11ProfileSubmit:disabled { opacity: .65; cursor: wait; }
            #bbb11ProfileError { color: #b42318; font-size: 13px; }
        `;

        if (!document.getElementById("bbb11ProfileSetupStyle")) {
            document.head.appendChild(style);
        }
        document.body.appendChild(overlay);

        const form = overlay.querySelector("#bbb11ProfileForm");
        const submit = overlay.querySelector("#bbb11ProfileSubmit");
        const errorBox = overlay.querySelector("#bbb11ProfileError");

        form.addEventListener("submit", async event => {
            event.preventDefault();

            const full_name = document.getElementById("bbb11ProfileName").value.trim();
            const service_number = document.getElementById("bbb11ProfileService").value.trim();
            const platoon = document.getElementById("bbb11ProfilePlatoon").value;
            const position = document.getElementById("bbb11ProfilePosition").value.trim();

            if (!full_name || !service_number || !platoon) {
                errorBox.textContent = "Vui lòng nhập đủ họ tên, số quân nhân và trung đội.";
                return;
            }

            submit.disabled = true;
            submit.textContent = "ĐANG LƯU...";
            errorBox.textContent = "";

            try {
                const client = getBBB11Client();

                const { data, error } = await client
                    .from("bbb11_profiles")
                    .update({
                        full_name,
                        service_number,
                        platoon,
                        position: position || null,
                        updated_at: new Date().toISOString()
                    })
                    .eq("id", user.id)
                    .select("id, full_name, service_number, platoon, position, role, is_active, created_at, updated_at")
                    .maybeSingle();

                if (error) throw error;
                if (!data) {
                    throw new Error("Không lưu được hồ sơ. Hãy kiểm tra chính sách UPDATE của Supabase.");
                }

                // Đồng bộ tên và trung đội sang bảng thành viên nếu có
                try {
                    await dongBoHoSoBBB11(user, full_name, platoon);
                } catch (syncError) {
                    console.warn("Chưa đồng bộ được bảng thành viên:", syncError);
                }

                overlay.remove();

                resolve({
                    ...profile,
                    ...data,
                    email: user.email,
                    role: profile.role
                });
            } catch (error) {
                console.error("Lỗi lưu hồ sơ BBB11:", error);
                errorBox.textContent = "Không lưu được: " + (error.message || "Lỗi không xác định");
                submit.disabled = false;
                submit.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> LƯU THÔNG TIN';
            }
        });
    });
}




/* =====================================================
   8. ĐĂNG NHẬP BBB11
   Chuyển vào trang chủ trước khi yêu cầu khai báo hồ sơ
===================================================== */

async function dangNhap() {
    let client;
    let daDangNhapThanhCong = false;

    const nutDangNhap = document.querySelector(
        '#loginPage button[type="submit"], ' +
        '#loginPage input[type="submit"]'
    );

    try {
        client = getBBB11Client();

        const email = document
            .getElementById("loginUsername")
            ?.value.trim()
            .toLowerCase();

        const password = document
            .getElementById("loginPassword")
            ?.value;

        if (!email || !password) {
            alert("Vui lòng nhập email và mật khẩu!");
            return;
        }

        if (nutDangNhap) {
            nutDangNhap.disabled = true;
        }

        // 1. Xác thực tài khoản với Supabase
        const { data, error } =
            await client.auth.signInWithPassword({
                email,
                password
            });

        if (error) throw error;
        if (!data.user) {
            throw new Error("Không tìm thấy thông tin tài khoản.");
        }

        daDangNhapThanhCong = true;

        // 2. Lấy hồ sơ hiện tại
        let profile = await layHoSoBBB11(
            data.user.id,
            data.user.email
        );

        if (!profile) {
            throw new Error(
                "Không tải được hồ sơ tài khoản từ Supabase."
            );
        }

        // 3. Cập nhật trạng thái đăng nhập
        capNhatTrangThaiBBB11(data.user, profile);

        // 4. Hiển thị giao diện sau đăng nhập
        hienThiGiaoDienDaDangNhap(profile);

        // 5. Chuyển vào trang chủ hoặc trang quản trị
        if (typeof window.showPage !== "function") {
            throw new Error(
                "Không tìm thấy hàm showPage(). Hãy kiểm tra script.js."
            );
        }

        if (profile.role === "admin") {
            window.showPage("admin");
        } else {
            if (typeof window.showHome !== "function") {
                throw new Error(
                    "Không tìm thấy hàm showHome() trong script.js."
                );
            }

            window.showHome();
        }

        // 6. Chỉ sau khi giao diện đăng nhập đã được thay thế,
        // mới yêu cầu khai báo nếu hồ sơ còn thiếu thông tin.
        profile = await kiemTraHoSoCaNhanBBB11(
            data.user,
            profile
        );

        // 7. Cập nhật trạng thái với hồ sơ mới sau khi lưu
        capNhatTrangThaiBBB11(data.user, profile);

        console.info(
            "BBB11: Đăng nhập thành công.",
            profile.role
        );

    } catch (error) {
        console.error("BBB11 LOGIN ERROR:", error);

        // Chỉ đăng xuất tự động nếu chưa hoàn tất
        // bước xác thực tài khoản.
        if (client && !daDangNhapThanhCong) {
            try {
                await client.auth.signOut();
            } catch (signOutError) {
                console.warn(
                    "Lỗi đăng xuất sau xác thực:",
                    signOutError
                );
            }
        }

        if (!daDangNhapThanhCong) {
            capNhatTrangThaiBBB11(null, null);

            alert(
                "Đăng nhập thất bại: " +
                (error.message || "Đã xảy ra lỗi.")
            );
        } else {
            alert(
                "Đã đăng nhập nhưng có lỗi khi tải hoặc cập nhật " +
                "hồ sơ: " +
                (error.message || "Lỗi không xác định.")
            );
        }

    } finally {
        if (nutDangNhap) {
            nutDangNhap.disabled = false;
        }
    }
}


// =====================================================
// 9. ĐĂNG XUẤT
// =====================================================

async function logout() {
    if (
        !confirm(
            "Bạn có chắc chắn muốn đăng xuất khỏi hệ thống?"
        )
    ) {
        return;
    }

    try {
        const client = getBBB11Client();
        const { error } = await client.auth.signOut();

        if (error) {
            throw error;
        }

        capNhatTrangThaiBBB11(null, null);

        try {
            sessionStorage.removeItem("bbb11_login");
        } catch (error) {
            console.warn(error);
        }

        location.reload();
    } catch (error) {
        console.error("BBB11 LOGOUT ERROR:", error);

        alert(
            "Không thể đăng xuất: " +
            (error.message || error)
        );
    }
}

// =====================================================
// 10. KHỞI TẠO VÀ KHÔI PHỤC PHIÊN
// =====================================================

async function khoiTaoDangNhapBBB11() {
    const client = getBBB11Client();

    const loginPage = document.getElementById("loginPage");
    const app = document.querySelector(".app");

    const { data, error } = await client.auth.getSession();

    if (error) {
        throw error;
    }

    if (!data.session) {
        capNhatTrangThaiBBB11(null, null);

        if (loginPage) {
            loginPage.classList.remove("hidden");
        }

        if (app) {
            app.classList.add("hidden");
        }

        return;
    }

    try {
        const user = data.session.user;

        let profile = await layHoSoBBB11(
            user.id,
            user.email
        );

        profile = await kiemTraHoSoCaNhanBBB11(
            user,
            profile
        );

        capNhatTrangThaiBBB11(user, profile);
        hienThiGiaoDienDaDangNhap(profile);

        if (profile.role === "admin") {
            if (typeof window.showPage === "function") {
                window.showPage("admin");
            }
        } else if (typeof window.showHome === "function") {
            window.showHome();
        }
    } catch (error) {
        console.error("BBB11 SESSION ERROR:", error);

        await client.auth.signOut();

        capNhatTrangThaiBBB11(null, null);

        if (loginPage) {
            loginPage.classList.remove("hidden");
        }

        if (app) {
            app.classList.add("hidden");
        }

        alert(
            "Không thể xác nhận hồ sơ: " +
            (error.message || error)
        );
    }
}

// =====================================================
// 11. GIAO DIỆN QUẢN LÝ TÀI KHOẢN
// =====================================================

async function hienThiTaiKhoan() {
    const khuVuc = document.getElementById("pageContent");

    if (!khuVuc) {
        alert("Không tìm thấy phần tử pageContent trong index.html.");
        return;
    }

    if (window.bbb11CurrentRole !== "admin") {
        alert("Bạn không có quyền quản lý tài khoản.");
        return;
    }

    khuVuc.innerHTML = `
        <section class="bbb11-accounts">
            <div class="bbb11-account-heading">
                <div>
                    <p class="bbb11-account-eyebrow">
                        QUẢN TRỊ HỆ THỐNG
                    </p>
                    <h2>QUẢN LÝ TÀI KHOẢN CHIẾN SĨ</h2>
                    <p class="bbb11-account-subtitle">
                        Tra cứu hồ sơ, cập nhật thông tin và quản lý trạng thái.
                    </p>
                </div>

                <div class="bbb11-account-heading-actions">
                    <button type="button"
                        class="bbb11-account-export"
                        id="bbb11AccountExport">
                        Xuất CSV
                    </button>

                    <button type="button"
                        class="bbb11-account-refresh"
                        id="bbb11AccountRefresh">
                        Làm mới
                    </button>
                </div>
            </div>

            <div class="bbb11-account-stats">
                <article class="bbb11-stat-card">
                    <p>Tổng tài khoản</p>
                    <strong id="bbb11Total">0</strong>
                </article>

                <article class="bbb11-stat-card">
                    <p>Đang hoạt động</p>
                    <strong id="bbb11Active">0</strong>
                </article>

                <article class="bbb11-stat-card">
                    <p>Đã khóa</p>
                    <strong id="bbb11Locked">0</strong>
                </article>
            </div>

            <div class="bbb11-account-toolbar">
                <input type="search"
                    id="bbb11SearchAccount"
                    placeholder="Tìm họ tên, số quân nhân, trung đội..."
                    aria-label="Tìm kiếm tài khoản">

                <select id="bbb11AccountStatus"
                    aria-label="Lọc trạng thái">
                    <option value="all">Tất cả trạng thái</option>
                    <option value="active">Đang hoạt động</option>
                    <option value="locked">Đã khóa</option>
                </select>

                <select id="bbb11AccountRole"
                    aria-label="Lọc vai trò">
                    <option value="all">Tất cả vai trò</option>
                    <option value="admin">Quản trị viên</option>
                    <option value="user">Chiến sĩ</option>
                </select>
            </div>

            <div id="bbb11AccountMessage"
                class="bbb11-account-message"
                role="status">
                Đang tải danh sách...
            </div>

            <div class="bbb11-account-table-wrap">
                <table class="bbb11-account-table">
                    <thead>
                        <tr>
                            <th>STT</th>
                            <th>HỌ VÀ TÊN</th>
                            <th>SỐ QUÂN NHÂN</th>
                            <th>TRUNG ĐỘI</th>
                            <th>CHỨC VỤ</th>
                            <th>VAI TRÒ</th>
                            <th>TRẠNG THÁI</th>
                            <th>THAO TÁC</th>
                        </tr>
                    </thead>

                    <tbody id="bbb11AccountRows">
                        <tr>
                            <td colspan="8">Đang tải...</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <p id="bbb11AccountCount"></p>

            <div class="bbb11-account-modal"
                id="bbb11AccountModal"
                hidden>
                <div class="bbb11-account-modal-backdrop"
                    data-account-close="true"></div>

                <section class="bbb11-account-dialog"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="bbb11EditTitle">

                    <h3 id="bbb11EditTitle">
                        CẬP NHẬT HỒ SƠ
                    </h3>

                    <form id="bbb11AccountEditForm">
                        <input type="hidden" id="bbb11EditId">

                        <label>
                            Họ và tên
                            <input id="bbb11EditName"
                                maxlength="150"
                                required>
                        </label>

                        <label>
                            Số quân nhân
                            <input id="bbb11EditService"
                                maxlength="80">
                        </label>

                        <label>
                            Trung đội
                            <input id="bbb11EditPlatoon"
                                maxlength="80"
                                required>
                        </label>

                        <label>
                            Chức vụ
                            <input id="bbb11EditPosition"
                                maxlength="120">
                        </label>

                        <p>
                            Vai trò quản trị không thể sửa tại biểu mẫu này.
                        </p>

                        <div class="bbb11-dialog-actions">
                            <button type="button"
                                id="bbb11AccountCancel">
                                Hủy
                            </button>

                            <button type="submit"
                                id="bbb11AccountSave">
                                Lưu thay đổi
                            </button>
                        </div>
                    </form>

                    <button type="button"
                        id="bbb11AccountClose"
                        aria-label="Đóng cửa sổ">
                        Đóng
                    </button>
                </section>
            </div>
        </section>
    `;

    themCSSQuanLyTaiKhoanBBB11();

    const client = getBBB11Client();
    const rows = document.getElementById("bbb11AccountRows");
    const message = document.getElementById("bbb11AccountMessage");
    const search = document.getElementById("bbb11SearchAccount");
    const statusFilter = document.getElementById("bbb11AccountStatus");
    const roleFilter = document.getElementById("bbb11AccountRole");
    const modal = document.getElementById("bbb11AccountModal");

    let danhSach = [];

    const text = value => String(value ?? "").trim();

    function showMessage(value, kind = "info") {
        message.textContent = value;
        message.className =
            "bbb11-account-message is-" + kind;
    }

    function closeModal() {
        modal.hidden = true;
    }

    // ---------------------------------------------
    // Hiển thị danh sách
    // ---------------------------------------------

    function renderRows() {
        const key = text(search.value).toLocaleLowerCase("vi");
        const status = statusFilter.value;
        const role = roleFilter.value;

        const filtered = danhSach.filter(tk => {
            const haystack = [
                tk.full_name,
                tk.service_number,
                tk.platoon,
                tk.position,
                tk.role,
                tk.id
            ].map(text).join(" ").toLocaleLowerCase("vi");

            return haystack.includes(key)
                && (
                    status === "all"
                    || (
                        status === "active"
                        ? tk.is_active === true
                        : tk.is_active !== true
                    )
                )
                && (role === "all" || tk.role === role);
        });

        rows.replaceChildren();

        if (!filtered.length) {
            const tr = document.createElement("tr");
            const td = document.createElement("td");

            td.colSpan = 8;
            td.textContent = "Không tìm thấy tài khoản phù hợp.";
            td.className = "bbb11-account-empty";

            tr.appendChild(td);
            rows.appendChild(tr);
        } else {
            filtered.forEach((tk, index) => {
                const tr = document.createElement("tr");

                const values = [
                    String(index + 1),
                    text(tk.full_name) || "Chưa cập nhật",
                    text(tk.service_number) || "—",
                    text(tk.platoon) || "Chưa phân trung đội",
                    text(tk.position) || "—",
                    tk.role === "admin"
                        ? "Quản trị viên"
                        : "Chiến sĩ"
                ];

                values.forEach((value, cellIndex) => {
                    const td = document.createElement("td");
                    td.textContent = value;

                    if (cellIndex === 1) {
                        td.className = "bbb11-account-name";
                    }

                    tr.appendChild(td);
                });

                const statusTd = document.createElement("td");
                const badge = document.createElement("span");

                badge.className =
                    "bbb11-status-badge " +
                    (
                        tk.is_active === true
                        ? "is-active"
                        : "is-locked"
                    );

                badge.textContent =
                    tk.is_active === true
                    ? "Đang hoạt động"
                    : "Đã khóa";

                statusTd.appendChild(badge);
                tr.appendChild(statusTd);

                const actionTd = document.createElement("td");
                actionTd.className = "bbb11-account-actions";

                const editBtn = document.createElement("button");
                editBtn.type = "button";
                editBtn.textContent = "Sửa";

                editBtn.addEventListener("click", () => {
                    openEditor(tk);
                });

                actionTd.appendChild(editBtn);

                const stateBtn = document.createElement("button");
                stateBtn.type = "button";

                stateBtn.textContent =
                    tk.is_active === true
                    ? "Khóa"
                    : "Mở khóa";

                stateBtn.addEventListener("click", () => {
                    capNhatTrangThaiTaiKhoan(tk);
                });

                if (tk.id === window.bbb11CurrentUser?.id) {
                    stateBtn.disabled = true;
                    stateBtn.title =
                        "Không thể khóa tài khoản đang đăng nhập";
                }

                actionTd.appendChild(stateBtn);
                tr.appendChild(actionTd);
                rows.appendChild(tr);
            });
        }

        document.getElementById("bbb11AccountCount").textContent =
            `Hiển thị ${filtered.length} / ${danhSach.length} tài khoản`;
    }

    // ---------------------------------------------
    // Mở biểu mẫu chỉnh sửa
    // ---------------------------------------------

    function openEditor(tk) {
        document.getElementById("bbb11EditId").value = tk.id;
        document.getElementById("bbb11EditName").value =
            tk.full_name || "";
        document.getElementById("bbb11EditService").value =
            tk.service_number || "";
        document.getElementById("bbb11EditPlatoon").value =
            tk.platoon || "";
        document.getElementById("bbb11EditPosition").value =
            tk.position || "";

        modal.hidden = false;

        document.getElementById("bbb11EditName").focus();
    }

    // ---------------------------------------------
    // Khóa hoặc mở khóa tài khoản
    // ---------------------------------------------

    async function capNhatTrangThaiTaiKhoan(tk) {
        if (window.bbb11CurrentRole !== "admin") {
            alert("Bạn không có quyền thực hiện thao tác này.");
            return;
        }

        if (tk.id === window.bbb11CurrentUser?.id) {
            alert("Không thể khóa tài khoản đang đăng nhập.");
            return;
        }

        const newState = tk.is_active !== true;
        const action = newState ? "mở khóa" : "khóa";

        if (!confirm(
            `Bạn có chắc muốn ${action} tài khoản ` +
            `${tk.full_name || tk.id}?`
        )) {
            return;
        }

        try {
            showMessage(`Đang ${action} tài khoản...`);

            const { data, error } = await client
                .from("bbb11_profiles")
                .update({
                    is_active: newState,
                    updated_at: new Date().toISOString()
                })
                .eq("id", tk.id)
                .select("id, is_active")
                .maybeSingle();

            if (error) throw error;

            if (!data) {
                throw new Error(
                    "Không cập nhật được. Kiểm tra quyền UPDATE/RLS."
                );
            }

            tk.is_active = data.is_active;

            capNhatThongKe();
            renderRows();

            showMessage(
                `Đã ${action} tài khoản thành công.`,
                "success"
            );
        } catch (error) {
            console.error(error);

            showMessage(
                "Không thể cập nhật trạng thái: " +
                (error.message || error),
                "error"
            );
        }
    }

    // ---------------------------------------------
    // Thống kê tài khoản
    // ---------------------------------------------

    function capNhatThongKe() {
        document.getElementById("bbb11Total").textContent =
            danhSach.length;

        document.getElementById("bbb11Active").textContent =
            danhSach.filter(tk => tk.is_active === true).length;

        document.getElementById("bbb11Locked").textContent =
            danhSach.filter(tk => tk.is_active !== true).length;
    }

    // ---------------------------------------------
    // Tải danh sách tài khoản
    // ---------------------------------------------

    async function taiDanhSach() {
        if (window.bbb11CurrentRole !== "admin") {
            return;
        }

        showMessage("Đang tải danh sách tài khoản...");

        rows.innerHTML =
            '<tr><td colspan="8">Đang tải...</td></tr>';

        try {
            const { data, error } = await client
                .from("bbb11_profiles")
                .select(`
                    id,
                    full_name,
                    platoon,
                    service_number,
                    position,
                    role,
                    is_active,
                    created_at,
                    updated_at
                `)
                .order("full_name", { ascending: true });

            if (error) throw error;

            danhSach = (data || []).map(tk => ({
                ...tk,
                role:
                    String(tk.role || "").trim().toLowerCase()
                    === "admin"
                    ? "admin"
                    : "user"
            }));

            capNhatThongKe();
            renderRows();

            showMessage(
                `Đã tải ${danhSach.length} tài khoản.`,
                "success"
            );
        } catch (error) {
            console.error("BBB11 ACCOUNT ERROR:", error);

            rows.innerHTML =
                '<tr><td colspan="8">Không tải được dữ liệu.</td></tr>';

            showMessage(
                "Không tải được danh sách: " +
                (error.message || error) +
                ". Kiểm tra bảng bbb11_profiles và chính sách RLS.",
                "error"
            );
        }
    }

    // ---------------------------------------------
    // Sự kiện giao diện
    // ---------------------------------------------

    document.getElementById("bbb11AccountRefresh")
        .addEventListener("click", taiDanhSach);

    search.addEventListener("input", renderRows);
    statusFilter.addEventListener("change", renderRows);
    roleFilter.addEventListener("change", renderRows);

    document.getElementById("bbb11AccountClose")
        .addEventListener("click", closeModal);

    document.getElementById("bbb11AccountCancel")
        .addEventListener("click", closeModal);

    modal.addEventListener("click", event => {
        if (event.target?.dataset?.accountClose === "true") {
            closeModal();
        }
    });

    modal.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeModal();
        }
    });

    // ---------------------------------------------
    // Lưu hồ sơ
    // ---------------------------------------------

    document.getElementById("bbb11AccountEditForm")
        .addEventListener("submit", async event => {
            event.preventDefault();

            if (window.bbb11CurrentRole !== "admin") {
                alert("Bạn không có quyền cập nhật hồ sơ.");
                return;
            }

            const id =
                document.getElementById("bbb11EditId").value;

            const full_name = text(
                document.getElementById("bbb11EditName").value
            );

            const service_number = text(
                document.getElementById("bbb11EditService").value
            );

            const platoon = text(
                document.getElementById("bbb11EditPlatoon").value
            );

            const position = text(
                document.getElementById("bbb11EditPosition").value
            );

            if (!full_name || !platoon) {
                alert("Họ tên và trung đội là thông tin bắt buộc.");
                return;
            }

            const save =
                document.getElementById("bbb11AccountSave");

            save.disabled = true;
            save.textContent = "Đang lưu...";

            try {
                const { data, error } = await client
                    .from("bbb11_profiles")
                    .update({
                        full_name,
                        service_number: service_number || null,
                        platoon,
                        position: position || null,
                        updated_at: new Date().toISOString()
                    })
                    .eq("id", id)
                    .select(`
                        id,
                        full_name,
                        service_number,
                        platoon,
                        position
                    `)
                    .maybeSingle();

                if (error) throw error;

                if (!data) {
                    throw new Error(
                        "Không cập nhật được hồ sơ. Kiểm tra quyền UPDATE/RLS."
                    );
                }

                const tk = danhSach.find(item => item.id === id);

                if (tk) {
                    Object.assign(tk, data);
                }

                closeModal();
                capNhatThongKe();
                renderRows();

                showMessage(
                    "Đã cập nhật hồ sơ thành công.",
                    "success"
                );
            } catch (error) {
                console.error(
                    "BBB11 ACCOUNT UPDATE ERROR:",
                    error
                );

                showMessage(
                    "Không lưu được hồ sơ: " +
                    (error.message || error),
                    "error"
                );
            } finally {
                save.disabled = false;
                save.textContent = "Lưu thay đổi";
            }
        });

    // ---------------------------------------------
    // Xuất danh sách CSV
    // ---------------------------------------------

    function exportCSV() {
        const header = [
            "Họ và tên",
            "Số quân nhân",
            "Trung đội",
            "Chức vụ",
            "Vai trò",
            "Trạng thái"
        ];

        const csvCell = value =>
            '"' + String(value ?? "").replace(/"/g, '""') + '"';

        const lines = [
            header,
            ...danhSach.map(tk => [
                tk.full_name,
                tk.service_number,
                tk.platoon,
                tk.position,
                tk.role === "admin"
                    ? "Quản trị viên"
                    : "Chiến sĩ",
                tk.is_active === true
                    ? "Đang hoạt động"
                    : "Đã khóa"
            ])
        ];

        const blob = new Blob(
            [
                "\uFEFF" +
                lines
                    .map(line => line.map(csvCell).join(","))
                    .join("\r\n")
            ],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");

        a.href = url;
        a.download = "BBB11_danh-sach-tai-khoan.csv";

        document.body.appendChild(a);
        a.click();
        a.remove();

        URL.revokeObjectURL(url);
    }

    window.bbb11XuatDanhSachTaiKhoan = exportCSV;

    document.getElementById("bbb11AccountExport")
        .addEventListener("click", exportCSV);

    await taiDanhSach();
}

// =====================================================
// 12. CSS CHO GIAO DIỆN QUẢN LÝ TÀI KHOẢN
// =====================================================

function themCSSQuanLyTaiKhoanBBB11() {
    if (document.getElementById("bbb11AccountStyles")) {
        return;
    }

    const style = document.createElement("style");
    style.id = "bbb11AccountStyles";

    style.textContent = `
        .bbb11-accounts {
            color: #182433;
            font-family: inherit;
            max-width: 1500px;
            margin: 0 auto;
            padding: 12px 0 28px;
        }

        .bbb11-account-heading {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 18px;
            margin-bottom: 22px;
        }

        .bbb11-account-heading h2 {
            margin: 4px 0 8px;
            font-size: clamp(21px, 2.2vw, 29px);
            color: #153b2b;
        }

        .bbb11-account-eyebrow {
            margin: 0;
            color: #a16b14;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 1.5px;
        }

        .bbb11-account-subtitle {
            margin: 0;
            color: #637083;
            font-size: 14px;
        }

        .bbb11-account-heading-actions {
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
        }

        .bbb11-account-export,
        .bbb11-account-refresh,
        .bbb11-account-actions button,
        .bbb11-dialog-actions button,
        #bbb11AccountClose {
            border: 0;
            border-radius: 8px;
            padding: 10px 13px;
            font-weight: 700;
            cursor: pointer;
        }

        .bbb11-account-export {
            background: #e4f6ec;
            color: #176b45;
        }

        .bbb11-account-refresh {
            background: #173f30;
            color: white;
        }

        .bbb11-account-stats {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 14px;
            margin: 18px 0;
        }

        .bbb11-stat-card {
            display: flex;
            flex-direction: column;
            gap: 8px;
            background: #fff;
            border: 1px solid #e1e7e4;
            border-radius: 13px;
            padding: 18px;
            box-shadow: 0 4px 16px #183b2b0b;
        }

        .bbb11-stat-card p {
            margin: 0;
            color: #657283;
            font-size: 13px;
        }

        .bbb11-stat-card strong {
            font-size: 28px;
            color: #173f30;
        }

        .bbb11-account-toolbar {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 10px;
            margin: 20px 0 12px;
        }

        #bbb11SearchAccount,
        #bbb11AccountStatus,
        #bbb11AccountRole {
            box-sizing: border-box;
            min-height: 42px;
            padding: 10px 12px;
            border: 1px solid #cfdad5;
            border-radius: 9px;
            background: #fff;
            color: #182433;
            font: inherit;
        }

        #bbb11SearchAccount {
            flex: 1 1 280px;
            min-width: 180px;
        }

        .bbb11-account-message {
            margin: 12px 0;
            padding: 12px;
            border-radius: 9px;
            background: #edf3f8;
            color: #34516b;
            font-size: 13px;
            overflow-wrap: anywhere;
        }

        .bbb11-account-message.is-success {
            background: #e4f6ec;
            color: #176b45;
        }

        .bbb11-account-message.is-error {
            background: #fff0ed;
            color: #a52e25;
        }

        .bbb11-account-table-wrap {
            overflow: auto;
            background: white;
            border: 1px solid #e1e7e4;
            border-radius: 12px;
        }

        .bbb11-account-table {
            width: 100%;
            min-width: 980px;
            border-collapse: separate;
            border-spacing: 0;
            font-size: 13px;
        }

        .bbb11-account-table th {
            padding: 13px 12px;
            background: #173f30;
            color: white;
            text-align: left;
            white-space: nowrap;
            font-size: 11px;
            letter-spacing: .3px;
        }

        .bbb11-account-table td {
            padding: 12px;
            border-bottom: 1px solid #edf0ef;
            color: #354354;
            vertical-align: middle;
        }

        .bbb11-account-table tbody tr:hover {
            background: #f5faf7;
        }

        .bbb11-account-name {
            font-weight: 700;
            color: #173f30 !important;
        }

        .bbb11-account-empty {
            text-align: center !important;
            padding: 28px !important;
        }

        .bbb11-status-badge {
            display: inline-block;
            white-space: nowrap;
            padding: 6px 9px;
            border-radius: 99px;
            font-size: 11px;
            font-weight: 800;
        }

        .bbb11-status-badge.is-active {
            background: #e4f6ec;
            color: #167344;
        }

        .bbb11-status-badge.is-locked {
            background: #fff0ed;
            color: #b43a30;
        }

        .bbb11-account-actions {
            display: flex;
            gap: 6px;
            white-space: nowrap;
        }

        .bbb11-account-actions button {
            background: #edf3f8;
            color: #34516b;
            font-size: 12px;
        }

        .bbb11-account-actions button:last-child {
            background: #fff0ed;
            color: #ad352c;
        }

        .bbb11-account-actions button:disabled {
            opacity: .45;
            cursor: not-allowed;
        }

        #bbb11AccountCount {
            margin-top: 12px;
            color: #637083;
            font-size: 12px;
        }

        .bbb11-account-modal[hidden] {
            display: none !important;
        }

        .bbb11-account-modal {
            position: fixed;
            inset: 0;
            z-index: 9999;
            display: grid;
            place-items: center;
            padding: 18px;
        }

        .bbb11-account-modal-backdrop {
            position: absolute;
            inset: 0;
            background: #101d19a8;
            backdrop-filter: blur(3px);
        }

        .bbb11-account-dialog {
            position: relative;
            width: min(100%, 520px);
            max-height: 90vh;
            overflow: auto;
            background: white;
            border-radius: 16px;
            padding: 24px;
            box-shadow: 0 24px 80px #0003;
        }

        .bbb11-account-dialog h3 {
            margin-top: 0;
            color: #173f30;
        }

        #bbb11AccountEditForm {
            display: grid;
            gap: 14px;
        }

        #bbb11AccountEditForm label {
            display: grid;
            gap: 6px;
            color: #465665;
            font-size: 13px;
            font-weight: 700;
        }

        #bbb11AccountEditForm input {
            box-sizing: border-box;
            width: 100%;
            padding: 11px 12px;
            border: 1px solid #d6dfdc;
            border-radius: 9px;
            font: inherit;
            color: #182433;
        }

        #bbb11AccountEditForm input:focus {
            outline: 2px solid #b6dbc7;
            border-color: #277b51;
        }

        .bbb11-dialog-actions {
            display: flex;
            justify-content: flex-end;
            gap: 9px;
            margin-top: 8px;
        }

        #bbb11AccountCancel,
        #bbb11AccountClose {
            background: #edf1f3;
            color: #263747;
        }

        #bbb11AccountSave {
            background: #176b45;
            color: white;
        }

        @media (max-width: 700px) {
            .bbb11-account-heading {
                align-items: flex-start;
                flex-direction: column;
            }

            .bbb11-account-stats {
                grid-template-columns: 1fr;
            }

            #bbb11AccountStatus,
            #bbb11AccountRole {
                flex: 1;
                min-width: 0;
            }

            .bbb11-account-dialog {
                padding: 18px;
            }
        }
    `;

    document.head.appendChild(style);
}

// =====================================================
// 13. ĐĂNG KÝ HÀM TOÀN CỤC
// =====================================================

window.dangNhap = dangNhap;
window.logout = logout;
window.hienThiTaiKhoan = hienThiTaiKhoan;
window.layHoSoBBB11 = layHoSoBBB11;
window.dongBoHoSoBBB11 = dongBoHoSoBBB11;
window.khoiTaoDangNhapBBB11 = khoiTaoDangNhapBBB11;

// =====================================================
// 14. KHỞI ĐỘNG
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
    khoiTaoDangNhapBBB11().catch(error => {
        console.error("BBB11 INIT ERROR:", error);
    });

/* =====================================================
   BBB11 - TẠO TÀI KHOẢN MỚI
   TIỂU ĐOÀN 3 - ĐẠI ĐỘI 11
   ===================================================== */

(function () {
    "use strict";

    function khoiTaoDangKyBBB11() {
        const loginPage = document.getElementById("loginPage");

        if (!loginPage) return;

        const form = loginPage.querySelector(
            'form[onsubmit*="dangNhap"]'
        );

        if (!form) {
            console.warn("BBB11: Không tìm thấy form đăng nhập.");
            return;
        }

        // Không tạo giao diện trùng lặp
        if (document.getElementById("bbb11RegisterButton")) return;

        // Tạo nút đăng ký
        const registerButton = document.createElement("button");
        registerButton.id = "bbb11RegisterButton";
        registerButton.type = "button";
        registerButton.textContent = "TẠO TÀI KHOẢN MỚI";

        registerButton.style.cssText = `
            display:block;
            width:100%;
            margin-top:12px;
            padding:12px;
            border:2px solid #b8860b;
            border-radius:8px;
            background:#fff8dc;
            color:#713f12;
            font-size:15px;
            font-weight:bold;
            cursor:pointer;
        `;

        form.appendChild(registerButton);

        // Tạo khu vực đăng ký
        const panel = document.createElement("div");
        panel.id = "bbb11RegisterPanel";
        panel.hidden = true;

        panel.style.cssText = `
            margin-top:18px;
            padding:20px;
            background:#ffffff;
            border:1px solid #ddd;
            border-radius:12px;
            box-shadow:0 4px 15px rgba(0,0,0,.12);
        `;

        panel.innerHTML = `
            <h3 style="text-align:center;color:#9b1c1c">
                ĐĂNG KÝ TÀI KHOẢN ĐẠI ĐỘI 11
            </h3>

            <p style="font-size:13px;color:#555">
                Vui lòng nhập đúng thông tin cá nhân.
            </p>

            <form id="bbb11RegisterForm">
                <label>Họ và tên</label>
                <input id="bbb11RegName"
                    type="text"
                    autocomplete="name"
                    required
                    maxlength="100"
                    placeholder="Nhập họ và tên"
                    style="box-sizing:border-box;width:100%;padding:11px;margin:6px 0 12px">

                <label>Số quân nhân</label>
                <input id="bbb11RegService"
                    type="text"
                    required
                    maxlength="50"
                    placeholder="Nhập số quân nhân"
                    style="box-sizing:border-box;width:100%;padding:11px;margin:6px 0 12px">

                <label>Trung đội</label>
                <select id="bbb11RegPlatoon"
                    required
                    style="box-sizing:border-box;width:100%;padding:11px;margin:6px 0 12px">
                    <option value="">-- Chọn trung đội --</option>
                    <option value="Trung đội 7">Trung đội 7</option>
                    <option value="Trung đội 8">Trung đội 8</option>
                    <option value="Trung đội 9">Trung đội 9</option>
                     <option value="Trung đội Co60">Trung đội Co60 </option>
                       <option value="Trung đội HL">Trung đội HL </option>

                </select>

                <label>Email đăng nhập</label>
                <input id="bbb11RegEmail"
                    type="email"
                    autocomplete="email"
                    required
                    maxlength="254"
                    placeholder="Nhập địa chỉ email"
                    style="box-sizing:border-box;width:100%;padding:11px;margin:6px 0 12px">

                <label>Mật khẩu</label>
                <input id="bbb11RegPassword"
                    type="password"
                    autocomplete="new-password"
                    required
                    minlength="8"
                    placeholder="Ít nhất 8 ký tự"
                    style="box-sizing:border-box;width:100%;padding:11px;margin:6px 0 12px">

                <label>Nhập lại mật khẩu</label>
                <input id="bbb11RegConfirm"
                    type="password"
                    autocomplete="new-password"
                    required
                    minlength="8"
                    placeholder="Nhập lại mật khẩu"
                    style="box-sizing:border-box;width:100%;padding:11px;margin:6px 0 12px">

                <div id="bbb11RegMessage"
                    role="status"
                    style="margin:10px 0;font-size:14px;white-space:pre-wrap">
                </div>

                <button type="submit"
                    id="bbb11RegSubmit"
                    style="width:100%;padding:12px;background:#176b45;color:white;border:0;border-radius:8px;font-weight:bold;cursor:pointer">
                    ĐĂNG KÝ TÀI KHOẢN
                </button>

                <button type="button"
                    id="bbb11RegBack"
                    style="width:100%;padding:11px;margin-top:9px;border:0;border-radius:8px;cursor:pointer">
                    QUAY LẠI ĐĂNG NHẬP
                </button>
            </form>
        `;

        form.insertAdjacentElement("afterend", panel);

        // Mở giao diện đăng ký
        registerButton.addEventListener("click", function () {
            panel.hidden = false;
            registerButton.hidden = true;
        });

        // Quay lại đăng nhập
        panel.querySelector("#bbb11RegBack")
            .addEventListener("click", function () {
                panel.hidden = true;
                registerButton.hidden = false;
            });

        // Xử lý đăng ký
        panel.querySelector("#bbb11RegisterForm")
            .addEventListener("submit", async function (event) {
                event.preventDefault();

                const message = document.getElementById(
                    "bbb11RegMessage"
                );

                const submit = document.getElementById(
                    "bbb11RegSubmit"
                );

                const fullName = document.getElementById(
                    "bbb11RegName"
                ).value.trim();

                const serviceNumber = document.getElementById(
                    "bbb11RegService"
                ).value.trim();

                const platoon = document.getElementById(
                    "bbb11RegPlatoon"
                ).value;

                const email = document.getElementById(
                    "bbb11RegEmail"
                ).value.trim().toLowerCase();

                const password = document.getElementById(
                    "bbb11RegPassword"
                ).value;

                const confirmPassword = document.getElementById(
                    "bbb11RegConfirm"
                ).value;

                message.style.color = "#b91c1c";
                message.textContent = "";

                if (!fullName || !serviceNumber || !platoon || !email) {
                    message.textContent =
                        "Vui lòng nhập đầy đủ thông tin.";
                    return;
                }

                if (password.length < 8) {
                    message.textContent =
                        "Mật khẩu phải có ít nhất 8 ký tự.";
                    return;
                }

                if (password !== confirmPassword) {
                    message.textContent =
                        "Hai mật khẩu không khớp.";
                    return;
                }

                let client;

                try {
                    client = window.supabaseClient;

                    if (!client) {
                        throw new Error(
                            "Chưa kết nối Supabase. Kiểm tra supabase.js."
                        );
                    }

                    submit.disabled = true;
                    submit.textContent = "ĐANG TẠO TÀI KHOẢN...";
                    message.style.color = "#555";
                    message.textContent = "Đang xử lý đăng ký...";

                    const { data, error } = await client.auth.signUp({
                        email: email,
                        password: password,
                        options: {
                            data: {
                                full_name: fullName,
                                service_number: serviceNumber,
                                platoon: platoon
                            }
                        }
                    });

                    if (error) throw error;

                    // Xóa mật khẩu khỏi các ô nhập sau đăng ký
                    document.getElementById(
                        "bbb11RegPassword"
                    ).value = "";

                    document.getElementById(
                        "bbb11RegConfirm"
                    ).value = "";

                    message.style.color = "#166534";

                    if (data.session) {
                        // Không giữ phiên đăng nhập vừa đăng ký
                        const { error: signOutError } =
                            await client.auth.signOut();

                        if (signOutError) {
                            console.warn(
                                "Không đăng xuất được phiên đăng ký:",
                                signOutError.message
                            );
                        }

                        message.textContent =
                            "Đăng ký thành công. " +
                            "Hãy đăng nhập bằng email và mật khẩu vừa tạo.";
                    } else {
                        message.textContent =
                            "Đã gửi yêu cầu đăng ký. " +
                            "Nếu hệ thống yêu cầu xác nhận email, " +
                            "hãy mở email để xác nhận trước khi đăng nhập.";
                    }

                    document.getElementById(
                        "bbb11RegisterForm"
                    ).reset();

                } catch (error) {
                    console.error("BBB11 REGISTER ERROR:", error);

                    message.style.color = "#b91c1c";
                    message.textContent =
                        "Đăng ký thất bại: " +
                        (error.message || "Lỗi không xác định.");

                } finally {
                    submit.disabled = false;
                    submit.textContent = "ĐĂNG KÝ TÀI KHOẢN";
                }
            });
    }

    window.doiManHinhDangKyBBB11 = khoiTaoDangKyBBB11;

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            khoiTaoDangKyBBB11
        );
    } else {
        khoiTaoDangKyBBB11();
    }
})();

});          
        
