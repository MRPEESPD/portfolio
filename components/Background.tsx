export default function Background() {
    return (
        <div className="fixed inset-0 -z-10 h-full w-full bg-[#09090b]">
            {/* 1. Grid Pattern (ตาราง) */}
            <div className="absolute h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>

            {/* 2. Radial Glow (แสงตรงกลาง) */}
            <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-blue-500 opacity-20 blur-[100px]"></div>

            {/* 3. Bottom Fade (ไล่สีดำปิดท้าย grid ด้านล่างเพื่อให้กลืนกับ Footer) */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-[#09090b] to-transparent"></div>
        </div>
    );
}