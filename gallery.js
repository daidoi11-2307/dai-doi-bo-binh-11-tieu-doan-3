"use strict";

// ======================================================
// BBB11 - THƯ VIỆN ẢNH & VIDEO THEO HOẠT ĐỘNG
// Lưu media: Supabase Storage
// Giao diện: Xanh quân đội - vàng ánh kim
// ======================================================

(function () {
    const BUCKET_URL =
        "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/";

    const RAW_ACTIVITIES = [
        {
            id: "01. Lễ tuyên thệ chiến sĩ mới",
            title: "LỄ TUYÊN THỆ CHIẾN SĨ MỚI",
            album: "LỄ TUYÊN THỆ CHIẾN SĨ MỚI",
            description: "Ghi lại những khoảnh khắc thiêng liêng và đáng nhớ của người chiến sĩ.",
            images: [
                { src: "anh-01.jpg.jpg", title: "Văn nghệ", description: "Toàn cảnh buổi lễ" },
                { src: "anh-08.jpg.jpg", title: "Ảnh 02", description: "" },
                { src: "anh-34.jpg.jpg", title: "Ảnh 03", description: "" },
                { src: "anh-02.jpg.jpg", title: "", description: "" }
            ]
        },
        {
            id: "HUẤN LUYỆN",
            title: "DẤU ẤN THAO TRƯỜNG",
            album: "DẤU ẤN THAO TRƯỜNG",
            description: "Những ngày tháng rèn luyện ý chí, bản lĩnh và tinh thần vượt khó.",
            images: [
                { src: "anh-18.jpg", title: "Giờ huấn luyện", description: "" },
                { src: "anh-19.jpg", title: "Vượt nắng thắng mưa", description: "" },
                { src: "anh-20.jpg", title: "Đồng đội trên thao trường", description: "" },
                { src: "anh-21.jpg", title: "Quyết tâm giành kết quả cao", description: "" }
            ]
        },
        {
            id: "HỌC TẬP CHÍNH TRỊ",
            title: "VỮNG VÀNG BẢN LĨNH CHÍNH TRỊ",
            album: "HỌC TẬP CHÍNH TRỊ",
            description: "Không ngừng học tập, nâng cao nhận thức và trách nhiệm của người quân nhân.",
            images: [
                { src: "anh-16.jpg", title: "Ảnh 01", description: "" },
                { src: "anh-17.jpg", title: "Ảnh 02", description: "" },
                { src: "anh-44.jpg", title: "Ảnh 03", description: "" },
                { src: "anh-47.jpg", title: "Ảnh 04", description: "" },
                { src: "anh-48.jpg", title: "Ảnh 05", description: "" },
                { src: "anh-45.jpg", title: "Ảnh 06", description: "" }
            ]
        },
        {
            id: "Hoạt động văn nghệ",
            title: "TÌNH ĐỒNG CHÍ, NGHĨA ĐỒNG ĐỘI",
            album: "HOẠT ĐỘNG VĂN NGHỆ",
            description: "Lưu giữ những khoảnh khắc sẻ chia, đoàn kết và gắn bó.",
            images: [
                { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/Untitled%20folder/Untitled%20folder/IMG_0368.JPG", title: "Ảnh 01", description: "" },
                  { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/Untitled%20folder/Untitled%20folder/IMG_0290.JPG", title: "Ảnh 01", description: "" },
                       { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/Untitled%20folder/Untitled%20folder/IMG_0291.JPG", title: "Ảnh 01", description: "" },
                            { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/Untitled%20folder/Untitled%20folder/IMG_0292.JPG", title: "Ảnh 01", description: "" },
                                 { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/Untitled%20folder/Untitled%20folder/IMG_0295.JPG", title: "Ảnh 01", description: "" },
                                      { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/Untitled%20folder/Untitled%20folder/IMG_0296.JPG", title: "Ảnh 01", description: "" },
                                           { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/Untitled%20folder/Untitled%20folder/IMG_0297.JPG", title: "Ảnh 01", description: "" },
                                                { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/Untitled%20folder/Untitled%20folder/IMG_0299.JPG", title: "Ảnh 01", description: "" },

                                                 { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/Untitled%20folder/Untitled%20folder/IMG_0300.JPG", title: "Ảnh 01", description: "" },
                                                      { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/Untitled%20folder/Untitled%20folder/IMG_0301.JPG", title: "Ảnh 01", description: "" },
                                                           { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/Untitled%20folder/Untitled%20folder/IMG_0302.JPG", title: "Ảnh 01", description: "" },
     { src: "", title: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bucket:%20videos/anh.jpg", description: "" },
          { src: "", title: "Ảnh 01", description: "" },
               { src: "", title: "Ảnh 01", description: "" },

                { src: "anh-04.jpg.jpg", title: "Ảnh 02", description: "" }
            ]
        },
        {
            id: "ĐẠI ĐỘI 11 - MỘT TẬP THỂ, MỘT QUYẾT TÂM",
            title: "THỂ DỤC THỂ THAO",
            album: "THỂ DỤC THỂ THAO",
            description: "Những hình ảnh đẹp, ghi dấu chặng đường trưởng thành của đơn vị.",
            images: [
                { src: "anh-22.jpg", title: "Ảnh 01", description: "" },
                { src: "anh-23.jpg", title: "Ảnh 02", description: "" },
                { src: "anh-43.jpg", title: "Ảnh 03", description: "" },
                { src: "anh-58.jpg", title: "Ảnh 04", description: "" },
                { src: "anh-59.jpg", title: "Ảnh 05", description: "" }
            ]
        },
        {
            id: "NGÀY CHỦ NHẬT XANH",
            title: "CHUNG TAY XÂY DỰNG DOANH TRẠI XANH",
            album: "NGÀY CHỦ NHẬT XANH",
            description: "Tuổi trẻ Đại đội 11 chung tay vệ sinh môi trường, xây dựng doanh trại chính quy, xanh, sạch, đẹp.",
            images: [
                { src: "anh-05.jpg.jpg", title: "Ảnh 01", description: "" },
                { src: "anh-06.jpg.jpg", title: "Ảnh 02", description: "" }
            ]
        },
        {
            id: "NGÀY CHÍNH TRỊ",
            title: "SINH HOẠT CHÍNH TRỊ",
            album: "NGÀY CHÍNH TRỊ",
            description: "Động viên, hỏi thăm, lắng nghe ý kiến từ chiến sĩ đến cán bộ.",
            images: [
                { src: "anh-49.jpg", title: "Ảnh 01", description: "" },
                { src: "anh-50.jpg", title: "Ảnh 02", description: "" },
                { src: "anh-51.jpg", title: "Ảnh 03", description: "" }
            ]
        },
        {
            id: "TỌA ĐÀM THANH NIÊN",
            title: "TUỔI TRẺ BẢN LĨNH, KHÁT VỌNG CỐNG HIẾN",
            album: "TỌA ĐÀM THANH NIÊN",
            description: "Những buổi trao đổi, chia sẻ kinh nghiệm, phát huy tinh thần trách nhiệm và khát vọng cống hiến của tuổi trẻ.",
            images: [
                { src: "anh-09.jpg.jpg", title: "Ảnh 01", description: "" },
                { src: "anh-30.jpg", title: "Ảnh 02", description: "" },
                { src: "anh-31.jpg", title: "Ảnh 03", description: "" },
                { src: "anh-32.jpg", title: "Ảnh 04", description: "" },
                { src: "anh-33.jpg", title: "Ảnh 05", description: "" }
            ]
        },
        {
            id: "HOẠT ĐỘNG ĐOÀN",
            title: "TUỔI TRẺ ĐẠI ĐỘI 11, TIÊN PHONG, BẢN LĨNH, CỐNG HIẾN",
            album: "HOẠT ĐỘNG ĐOÀN",
            description: "Lưu giữ những hình ảnh nổi bật của đoàn viên, thanh niên Đại đội 11 trong các hoạt động Đoàn, phong trào thi đua, tình nguyện, giao lưu và xây dựng đơn vị vững mạnh.",
            images: [
                { src: "anh-35.jpg", title: "Ảnh 01", description: "" },
                { src: "anh-36.jpg", title: "Ảnh 02", description: "" },
                { src: "anh-37.jpg", title: "Ảnh 03", description: "" },
                { src: "anh-38.jpg", title: "Ảnh 04", description: "" }
            ]
        },
        {
            id: "Hội thi, hội thao và phong trào thi đua",
            title: "THI ĐUA QUYẾT THẮNG, VỮNG BƯỚC TIẾN LÊN",
            album: "HỘI THI VÀ THI ĐUA",
            description: "Lưu giữ những khoảnh khắc tiêu biểu trong các hội thi, hội thao và phong trào thi đua của cán bộ, chiến sĩ Đại đội 11.",
            images: [
                { src: "anh-41.jpg", title: "Ảnh 01", description: "" },
                { src: "anh-42.jpg", title: "Ảnh 02", description: "" },
                { src: "anh-57.jpg", title: "Ảnh 03", description: "" },
                { src: "anh-60.jpg", title: "Ảnh 04", description: "" },
                { src: "anh-61.jpg", title: "Ảnh 05", description: "" },
                { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/kdfd.jpg", title: "", description: "" },
                  { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/phat%20dong.jpg", title: "", description: "" },
                    { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/kiem%20tra.jpg", title: "", description: "" },
                         { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/phaty.jpg", title: "", description: "" },
                              { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/jghfdf.jpg", title: "", description: "" },
                { src: "anh-62.jpg", title: "Ảnh 06", description: "" }
            ]
        },
        {
            id: "THĂM HỎI VÀ ĐỘNG VIÊN",
            title: "THĂM HỎI VÀ ĐỘNG VIÊN",
            album: "CÁN BỘ CHIẾN SĨ THĂM HỎI ĐỘNG VIÊN",
            description: "Ghi lại những khoảnh khắc thăm hỏi ân cần, động viên kịp thời và sẻ chia chân thành với cán bộ, chiến sĩ.",
            images: [
                { src: "anh-39.jpg", title: "Ảnh 01", description: "" },
                { src: "anh-40.jpg", title: "Ảnh 02", description: "" }
            ]
        },
        {
            id: "Phòng Hồ Chí Minh - Công tác học tập rèn luyện",
            title: "Học Tập Những Kiến Thức",
            album: "PHÒNG HỒ CHÍ MINH",
            description: "Ghi lại những hình ảnh tiêu biểu trong công tác học tập rèn luyện của đơn vị.",
            images: [
                { src: "anh-24.jpg", title: "Ảnh 01", description: "" },
                { src: "anh-25.jpg", title: "Ảnh 02", description: "" },
                { src: "anh-27.jpg", title: "Ảnh 03", description: "" },
                { src: "anh-28.jpg", title: "Ảnh 04", description: "" },
                { src: "anh-29.jpg", title: "Ảnh 05", description: "" }
            ]
        },
        {
            id: "CÔNG TÁC DÂN VẬN",
            title: "CÔNG TÁC DÂN VẬN, GIÚP ĐỠ NHÂN DÂN",
            album: "CÔNG TÁC DÂN VẬN",
            description: "Ghi lại những hình ảnh tiêu biểu của cán bộ, chiến sĩ Đại đội 11 trong các hoạt động dân vận, giúp đỡ nhân dân, tham gia lao động.",
            images: []
        },
        {
            id: "KỶ NIỆM VÀ TRUYỀN THỐNG",
            title: "Hình ảnh kỷ niệm của đơn vị",
            album: "KỶ NIỆM VÀ TRUYỀN THỐNG",
            description: "Lưu giữ kỷ niệm đẹp, phát huy truyền thống và niềm tự hào Đại đội 11.",
            images: [
                { src: "anh-07.jpg.jpg", title: "Ảnh 01", description: "" },
                { src: "anh-52.jpg", title: "Ảnh 02", description: "" },
                { src: "anh-53.jpg", title: "Ảnh 03", description: "" },
                { src: "anh-54.jpg", title: "Ảnh 04", description: "" },
                { src: "anh-55.jpg", title: "Ảnh 05", description: "" },
                  { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/IMG_0153%20(1).JPG", title: "", description: "" },
                    

                { src: "anh-56.jpg", title: "Ảnh 06", description: "" }
            ]
        },
        {
            id: "Công Tác Chăm Hoa Tết",
            title: "Hoạt Động Trồng Hoa Tết",
            album: "CÔNG TÁC CHĂM HOA TẾT",
            description: "Các hình ảnh hoạt động chăm trồng hoa tết.",
            images: [
                { src: "anh-12.jpg", title: "Ảnh 01", description: "" },
                { src: "anh-13.jpg", title: "Ảnh 02", description: "" },
                { src: "anh-14.jpg", title: "Ảnh 03", description: "" },
                 { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/IMG_0490.JPG", title: "", description: "" },
                     { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/IMG_0132.JPG", title: "", description: "" },
                         { src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/documents%20tin%20don%20vi/IMG_0153.JPG", title: "", description: "" },
                             
                { src: "anh-15.jpg", title: "Ảnh 04", description: "" }
            ]
        }
    ];

    // ==================================================
    // DANH SÁCH VIDEO HOẠT ĐỘNG CỦA ĐƠN VỊ
    // Có thể ghi tên file trong bucket (vd: "video-01.mp4")
    // hoặc URL đầy đủ (https://...).
    // ==================================================
    const RAW_VIDEOS = [
        {
            id: "vid-01",
            album: "Lễ phát động phong trào",
            title: "Phóng sự Lễ phát động phong trào",
            description: "Khoảnh khắc trang trọng của Lễ phát động phong trào.",
            duration: "04:15",
            poster: "anh-01.jpg.jpg",
            src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bucket:%20videos/VIDEO.mp4" // Điền tên file .mp4 trên Supabase Storage, vd: "tuyen-the-dai-doi-11.mp4"
        },
        {
            id: "vid-02",
            album: "Trung đoàn 1 tổ chức Tuyên thệ CSM năm 2026",
            title: "Trung đoàn 1 tổ chức Tuyên thệ CSM năm 2026",
            description: "Toàn cảnh Trung đoàn 1 tổ chức Tuyên thệ CSM năm 2026 tại Trung đoàn 1.",
            duration: "03:40",
            poster: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bbb11-gallery/anh-01.jpg.jpg",
            src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bucket:%20videos/k.mp4"
        },
        {
            id: "vid-03",
            album: "HOẠT ĐỘNG VĂN NGHỆ",
            title: "Giao lưu văn nghệ nghĩa tình đồng đội",
            description: " SINH NHẬT ĐỒNG ĐỘI",
            duration: "06:10",
            poster: "anh-03.jpg.jpg",
            src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bucket:%20videos/sinh%20nhat%20dong%20doi.mp4"
        },
        {
            id: "vid-04",
            album: " NHỮNG KỶ NIỆM KHÓ QUÊN TẠI ĐẠI ĐỘI 11 ",
            title: "Thước phim kỷ niệm Đại đội 11",
            description: "Tổng hợp thước phim kỷ niệm .",
            duration: "05:05",
            poster: "anh-52.jpg",
            src: "https://etbczslniaqsivyogdpw.supabase.co/storage/v1/object/public/bucket:%20videos/m.mp4"
        }
    ];

    function resolveMediaSrc(src) {
        const s = String(src || "").trim();
        if (!s) return "";
        if (/^https?:\/\//i.test(s)) return s;
        return BUCKET_URL + s.replace(/^\/+/, "");
    }

    const GALLERY_ACTIVITIES = RAW_ACTIVITIES.map(a => ({
        ...a,
        album: String(a.album || "").trim(),
        cover: a.cover ? resolveMediaSrc(a.cover) : "",
        images: (a.images || [])
            .map(img => ({ ...img, src: resolveMediaSrc(img.src) }))
            .filter(img => img.src !== "")
    }));

    const GALLERY_VIDEOS = RAW_VIDEOS
        .map(v => ({
            ...v,
            album: String(v.album || "").trim(),
            poster: resolveMediaSrc(v.poster),
            src: resolveMediaSrc(v.src)
        }))
        .filter(v => v.src !== "");

    const ALL_ALBUM_NAMES = Array.from(new Set([
        ...GALLERY_ACTIVITIES.map(a => a.album),
        ...GALLERY_VIDEOS.map(v => v.album).filter(Boolean)
    ]));

    const STYLE = `
    .bbb-gallery {
        color: #f4f5ed;
        background: linear-gradient(145deg,#101b16,#234b38,#122019);
        border: 1px solid #c9a746;
        border-radius: 18px;
        padding: 22px;
        font-family: Arial, sans-serif;
    }
    .bbb-gallery * { box-sizing: border-box; }
    .bbb-gallery h2 { color: #ffe6a0; margin: 0 0 10px; font-size: 26px; }
    .bbb-gallery .section-title {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        color: #ffe6a0; font-size: 20px; margin: 28px 0 14px;
        padding-bottom: 8px; border-bottom: 1px solid #c9a74688;
    }
    .bbb-gallery .section-count { font-size: 13px; color: #f1d98c; font-weight: normal; }
    .bbb-gallery .intro { color: #d4dfd5; line-height: 1.7; }
    .bbb-gallery .toolbar { display: flex; flex-wrap: wrap; gap: 10px; margin: 20px 0; }
    .bbb-gallery input,
    .bbb-gallery select {
        min-width: 0; flex: 1; padding: 12px; border-radius: 9px;
        border: 1px solid #bda653; background: #17291f; color: #fff0b3; font-size: 15px;
    }
    .bbb-gallery .status { color: #f1d98c; margin: 12px 0; }
    .bbb-gallery .grid { display: grid; grid-template-columns: repeat(auto-fill,minmax(220px,1fr)); gap: 18px; }
    .bbb-gallery .card {
        background: #17291f; border: 1px solid #8ca68b; border-radius: 13px;
        overflow: hidden; transition: .25s; display: flex; flex-direction: column;
    }
    .bbb-gallery .card:hover { transform: translateY(-4px); border-color: #e8c66a; box-shadow: 0 8px 22px #0006; }
    .bbb-gallery .thumb-wrap { position: relative; cursor: pointer; background: #0c1711; }
    .bbb-gallery .cover { width: 100%; height: 175px; object-fit: cover; display: block; background: #0c1711; }
    .bbb-gallery .badge {
        position: absolute; right: 8px; bottom: 8px;
        background: #07100de6; color: #ffe6a0; border: 1px solid #c9a746;
        border-radius: 6px; padding: 3px 7px; font-size: 11px; font-weight: bold;
    }
    .bbb-gallery .info { padding: 14px; display: flex; flex-direction: column; flex: 1; }
    .bbb-gallery .info h3 { color: #ffe6a0; font-size: 16px; margin: 0 0 8px; }
    .bbb-gallery .desc { color: #cbd7cc; font-size: 13px; line-height: 1.6; min-height: 38px; flex: 1; }
    .bbb-gallery .empty {
        color: #cbd7cc; background: #17291f88; border: 1px dashed #8ca68b;
        border-radius: 12px; padding: 18px; text-align: center;
    }
    .bbb-gallery button,
    #bbbActivityViewer button,
    #bbbLightbox button,
    #bbbVideoViewer button {
        cursor: pointer; border: 1px solid #d7b957; border-radius: 8px;
        background: linear-gradient(135deg,#d5b45a,#f7e4a0); color: #1b2b20;
        padding: 10px 13px; font-weight: bold;
    }
    .bbb-gallery button:hover,
    #bbbActivityViewer button:hover,
    #bbbLightbox button:hover,
    #bbbVideoViewer button:hover { filter: brightness(1.08); }
    #bbbActivityViewer,
    #bbbLightbox,
    #bbbVideoViewer {
        position: fixed; inset: 0; z-index: 999999;
        background: #07100df5; color: #fff; overflow: auto; padding: 22px;
    }
    #bbbActivityViewer .viewer-head,
    #bbbVideoViewer .viewer-head {
        display: flex; align-items: flex-start; justify-content: space-between; gap: 15px; margin-bottom: 20px;
    }
    #bbbActivityViewer h2,
    #bbbVideoViewer h2 { color: #ffe6a0; margin: 0 0 6px; }
    #bbbActivityViewer .photo-grid { display: grid; grid-template-columns: repeat(auto-fill,minmax(180px,1fr)); gap: 12px; }
    #bbbActivityViewer .photo {
        width: 100%; height: 180px; object-fit: cover;
        border: 1px solid #c9a746; border-radius: 9px; cursor: pointer; background: #0c1711;
    }
    #bbbVideoViewer .player-box {
        max-width: 960px; margin: 0 auto;
        background: #14251d; border: 1px solid #c9a746; border-radius: 14px; padding: 18px;
    }
    #bbbVideoViewer video {
        width: 100%; max-height: 70vh; border-radius: 10px; background: #000; display: block;
    }
    #bbbVideoViewer .meta { margin-top: 12px; color: #d4dfd5; line-height: 1.6; }
    #bbbLightbox {
        display: flex; align-items: center; justify-content: center;
        padding: 80px 65px 125px; overflow: hidden;
    }
    #bbbLightbox .image-area { display: flex; justify-content: center; align-items: center; width: 100%; height: 100%; overflow: auto; }
    #bbbLightbox .light-image { max-width: 100%; max-height: 100%; object-fit: contain; transition: transform .2s; }
    #bbbLightbox .tools { position: absolute; top: 15px; left: 15px; right: 70px; display: flex; flex-wrap: wrap; gap: 8px; }
    #bbbLightbox .close { position: absolute; top: 15px; right: 15px; }
    #bbbLightbox .nav { position: absolute; top: 50%; transform: translateY(-50%); font-size: 30px; min-width: 45px; }
    #bbbLightbox .prev { left: 10px; }
    #bbbLightbox .next { right: 10px; }
    #bbbLightbox .caption {
        position: absolute; bottom: 12px; left: 12px; right: 12px; text-align: center;
        padding: 12px; background: #14251deF; border: 1px solid #c9a746; border-radius: 10px;
    }
    #bbbLightbox .caption strong { display: block; color: #ffe6a0; margin-bottom: 5px; }
    @media(max-width:600px) {
        .bbb-gallery { padding: 13px; }
        .bbb-gallery .grid { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 9px; }
        .bbb-gallery .cover { height: 125px; }
        .bbb-gallery .info { padding: 9px; }
        .bbb-gallery .info h3 { font-size: 13px; }
        .bbb-gallery .desc { font-size: 12px; }
        #bbbActivityViewer, #bbbVideoViewer { padding: 10px; }
        #bbbActivityViewer .photo-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
        #bbbActivityViewer .photo { height: 130px; }
        #bbbLightbox { padding: 90px 8px 145px; }
        #bbbLightbox .tools { top: 8px; left: 8px; right: 55px; gap: 4px; }
        #bbbLightbox .tools button, #bbbLightbox .close { font-size: 12px; padding: 8px; }
        #bbbLightbox .close { top: 8px; right: 8px; }
    }
    `;

    function ensureStyle() {
        if (document.getElementById("bbbGalleryStyle")) return;
        const el = document.createElement("style");
        el.id = "bbbGalleryStyle";
        el.textContent = STYLE;
        document.head.appendChild(el);
    }

    function esc(value) {
        return String(value ?? "").replace(/[&<>"']/g, ch => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        })[ch]);
    }

    window.galleryPage = function () {
        ensureStyle();
        return `
        <section id="bbbGallery" class="bbb-gallery">
            <h2>🖼️ THƯ VIỆN ẢNH VÀ VIDEO HOẠT ĐỘNG</h2>
            <p class="intro">Lưu giữ hình ảnh, thước phim hoạt động, huấn luyện và sinh hoạt Đại đội 11.</p>
            <div class="toolbar">
                <input id="bbbGallerySearch" type="search" placeholder="🔍 Tìm hoạt động, album hoặc video...">
                <select id="bbbGalleryType">
                    <option value="all">Tất cả (Ảnh & Video)</option>
                    <option value="images">Chỉ album ảnh</option>
                    <option value="videos">Chỉ video hoạt động</option>
                </select>
                <select id="bbbGalleryAlbum">
                    <option value="">Tất cả hoạt động</option>
                    ${ALL_ALBUM_NAMES.map(name =>
                        `<option value="${esc(name)}">${esc(name)}</option>`
                    ).join("")}
                </select>
            </div>
            <p class="status" id="bbbGalleryStatus"></p>

            <div id="bbbGalleryImagesSection">
                <div class="section-title">
                    <span>📂 DANH SÁCH ALBUM ẢNH</span>
                    <span class="section-count" id="bbbGalleryImagesCount"></span>
                </div>
                <div class="grid" id="bbbGalleryGrid"></div>
            </div>

            <div id="bbbGalleryVideosSection">
                <div class="section-title">
                    <span>🎬 DANH SÁCH VIDEO HOẠT ĐỘNG CỦA ĐƠN VỊ</span>
                    <span class="section-count" id="bbbGalleryVideosCount"></span>
                </div>
                <div class="grid" id="bbbGalleryVideoGrid"></div>
            </div>
        </section>`;
    };

    window.loadGallery = function () {
        const root = document.getElementById("bbbGallery");
        if (!root) return;

        const searchEl = root.querySelector("#bbbGallerySearch");
        const typeEl = root.querySelector("#bbbGalleryType");
        const albumEl = root.querySelector("#bbbGalleryAlbum");
        if (!searchEl.dataset.bound) {
            searchEl.addEventListener("input", window.loadGallery);
            typeEl.addEventListener("change", window.loadGallery);
            albumEl.addEventListener("change", window.loadGallery);
            searchEl.dataset.bound = "1";
        }

        const search = searchEl.value.trim().toLowerCase();
        const type = typeEl.value;
        const album = albumEl.value;

        const albumList = GALLERY_ACTIVITIES.filter(activity =>
            activity.images.length > 0 &&
            (!album || activity.album === album) &&
            (activity.album + " " + activity.title + " " + activity.description)
                .toLowerCase().includes(search)
        );

        const videoList = GALLERY_VIDEOS.filter(video =>
            (!album || video.album === album) &&
            (video.album + " " + video.title + " " + video.description)
                .toLowerCase().includes(search)
        );

        const showImages = type === "all" || type === "images";
        const showVideos = type === "all" || type === "videos";

        root.querySelector("#bbbGalleryStatus").textContent =
            `Có ${albumList.length} album ảnh và ${videoList.length} video hoạt động.`;

        const imagesSection = root.querySelector("#bbbGalleryImagesSection");
        const videosSection = root.querySelector("#bbbGalleryVideosSection");
        imagesSection.style.display = showImages ? "" : "none";
        videosSection.style.display = showVideos ? "" : "none";

        root.querySelector("#bbbGalleryImagesCount").textContent = `${albumList.length} album`;
        root.querySelector("#bbbGalleryVideosCount").textContent = `${videoList.length} video`;

        const grid = root.querySelector("#bbbGalleryGrid");
        grid.innerHTML = albumList.length
            ? albumList.map((activity, i) => `
                <article class="card">
                    <div class="thumb-wrap" data-activity="${i}">
                        <img class="cover"
                            src="${esc(activity.cover || activity.images[0].src)}"
                            alt="${esc(activity.album)}"
                            loading="lazy">
                        <span class="badge">📷 ${activity.images.length}</span>
                    </div>
                    <div class="info">
                        <h3>${esc(activity.album)}</h3>
                        <p class="desc">${esc(activity.description)}</p>
                        <button type="button" data-open="${i}">
                            📂 Xem ${activity.images.length} ảnh
                        </button>
                    </div>
                </article>
            `).join("")
            : `<div class="empty">Không có album ảnh phù hợp.</div>`;

        grid.querySelectorAll("[data-open], [data-activity]").forEach(el => {
            el.addEventListener("click", () => {
                openActivity(albumList[Number(el.dataset.open ?? el.dataset.activity)]);
            });
        });

        const videoGrid = root.querySelector("#bbbGalleryVideoGrid");
        videoGrid.innerHTML = videoList.length
            ? videoList.map((video, i) => `
                <article class="card">
                    <div class="thumb-wrap" data-video="${i}">
                        ${video.poster
                            ? `<img class="cover" src="${esc(video.poster)}" alt="${esc(video.title)}" loading="lazy">`
                            : `<div class="cover"></div>`
                        }
                        <span class="badge">${esc(video.duration || "▶ VIDEO")}</span>
                    </div>
                    <div class="info">
                        <h3>${esc(video.title)}</h3>
                        <p class="desc">${esc(video.description || video.album)}</p>
                        <button type="button" data-play-video="${i}">▶ Xem video</button>
                    </div>
                </article>
            `).join("")
            : `<div class="empty">Chưa có video hoạt động nào được bật (hãy điền <code>src</code> trong <code>RAW_VIDEOS</code>).</div>`;

        videoGrid.querySelectorAll("[data-play-video], [data-video]").forEach(el => {
            el.addEventListener("click", () => {
                openVideo(videoList[Number(el.dataset.playVideo ?? el.dataset.video)]);
            });
        });
    };

    function openVideo(video) {
        if (!video) return;
        document.getElementById("bbbVideoViewer")?.remove();

        const viewer = document.createElement("div");
        viewer.id = "bbbVideoViewer";
        viewer.innerHTML = `
            <div class="player-box">
                <div class="viewer-head">
                    <div>
                        <h2>${esc(video.title)}</h2>
                        <p>${esc(video.album)}</p>
                    </div>
                    <button type="button" id="bbbVideoClose">✕ Đóng</button>
                </div>
                <video controls autoplay playsinline preload="metadata" ${video.poster ? `poster="${esc(video.poster)}"` : ""}>
                    <source src="${esc(video.src)}">
                </video>
                <div class="meta">
                    ${video.description ? `<p>${esc(video.description)}</p>` : ""}
                    ${video.duration ? `<p>Thời lượng: ${esc(video.duration)}</p>` : ""}
                </div>
            </div>
        `;

        function onKey(e) {
            if (e.key === "Escape") close();
        }
        function close() {
            document.removeEventListener("keydown", onKey);
            viewer.remove();
        }

        viewer.querySelector("#bbbVideoClose").onclick = close;
        viewer.addEventListener("click", e => {
            if (e.target === viewer) close();
        });
        document.addEventListener("keydown", onKey);
        document.body.appendChild(viewer);
    }

    function openActivity(activity) {
        if (!activity) return;
        document.getElementById("bbbActivityViewer")?.remove();

        const viewer = document.createElement("div");
        viewer.id = "bbbActivityViewer";
        viewer.innerHTML = `
            <div class="viewer-head">
                <div>
                    <h2>${esc(activity.album)}</h2>
                    <p>${esc(activity.description)}</p>
                    <p>${activity.images.length} ảnh</p>
                </div>
                <button type="button" id="bbbActivityClose">✕ Đóng</button>
            </div>
            <div class="photo-grid">
                ${activity.images.map((p, i) => `
                    <img class="photo"
                        src="${esc(p.src)}"
                        alt="${esc(p.title || activity.album)}"
                        data-photo="${i}"
                        loading="lazy">
                `).join("")}
            </div>
        `;

        viewer.querySelector("#bbbActivityClose").onclick = () => viewer.remove();
        viewer.querySelectorAll("[data-photo]").forEach(img => {
            img.onclick = () => openLightbox(activity.images, Number(img.dataset.photo), activity);
        });

        document.body.appendChild(viewer);
    }

    function openLightbox(images, start, activity) {
        document.getElementById("bbbLightbox")?.remove();

        let index = start;
        let zoom = 1;
        let timer = null;
        let touchX = 0;

        const box = document.createElement("div");
        box.id = "bbbLightbox";
        box.innerHTML = `
            <div class="tools">
                <button type="button" data-action="minus">− Thu nhỏ</button>
                <button type="button" data-action="plus">＋ Phóng to</button>
                <button type="button" data-action="reset">⤢ Kích thước gốc</button>
                <button type="button" data-action="play">▶ Trình chiếu</button>
            </div>
            <button type="button" class="close" data-action="close">✕ Đóng</button>
            <button type="button" class="nav prev" data-action="prev">‹</button>
            <div class="image-area"><img class="light-image" alt=""></div>
            <button type="button" class="nav next" data-action="next">›</button>
            <div class="caption">
                <strong class="caption-title"></strong>
                <span class="caption-desc"></span>
                <div class="caption-count"></div>
            </div>
        `;

        const image = box.querySelector(".light-image");
        const title = box.querySelector(".caption-title");
        const desc = box.querySelector(".caption-desc");
        const count = box.querySelector(".caption-count");
        const playButton = box.querySelector('[data-action="play"]');

        function applyZoom() {
            image.style.transform = `scale(${zoom})`;
        }

        function render() {
            const item = images[index];
            zoom = 1;
            applyZoom();
            image.src = item.src;
            image.alt = item.title || activity.album;
            title.textContent = item.title || activity.album;
            desc.textContent = item.description || activity.description || "";
            count.textContent = `${index + 1} / ${images.length}`;
        }

        function go(n) {
            index = (n + images.length) % images.length;
            render();
        }

        function stopPlay() {
            if (timer !== null) clearInterval(timer);
            timer = null;
            playButton.textContent = "▶ Trình chiếu";
        }

        function togglePlay() {
            if (timer !== null) return stopPlay();
            playButton.textContent = "⏸ Dừng";
            timer = setInterval(() => go(index + 1), 2500);
        }

        function close() {
            stopPlay();
            document.removeEventListener("keydown", keyHandler);
            box.remove();
        }

        function keyHandler(e) {
            if (e.key === "Escape") close();
            else if (e.key === "ArrowLeft") go(index - 1);
            else if (e.key === "ArrowRight") go(index + 1);
            else if (e.key === "+" || e.key === "=") { zoom = Math.min(4, zoom + 0.25); applyZoom(); }
            else if (e.key === "-") { zoom = Math.max(0.5, zoom - 0.25); applyZoom(); }
            else if (e.key === "0") { zoom = 1; applyZoom(); }
        }

        box.addEventListener("click", e => {
            const action = e.target.closest("[data-action]")?.dataset.action;
            if (!action) {
                if (e.target === box) close();
                return;
            }
            if (action === "close") close();
            else if (action === "prev") go(index - 1);
            else if (action === "next") go(index + 1);
            else if (action === "plus") { zoom = Math.min(4, zoom + 0.25); applyZoom(); }
            else if (action === "minus") { zoom = Math.max(0.5, zoom - 0.25); applyZoom(); }
            else if (action === "reset") { zoom = 1; applyZoom(); }
            else if (action === "play") togglePlay();
        });

        box.addEventListener("touchstart", e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
        box.addEventListener("touchend", e => {
            const dx = e.changedTouches[0].clientX - touchX;
            if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
        }, { passive: true });

        document.addEventListener("keydown", keyHandler);
        render();
        document.body.appendChild(box);
    }
})();
