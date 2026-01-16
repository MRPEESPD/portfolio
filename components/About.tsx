import Image from "next/image";

const AboutPage = () => {
    return (
        <>
            {/* 3. Projects (Bento Grid Style) */}
            <section id="about" className="mb-32 mt-24">
                <h2 className="text-4xl font-bold mb-8 text-white text-center">About Me</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Project 1: Large Card */}
                    <div className="col-span-1 md:col-span-2 row-span-2 relative group overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/50 hover:bg-neutral-900/80 transition p-8 min-h-[400px]">
                        <div className="flex flex-col lg:flex-row gap-8">
                            <div className="flex justify-center rounded-xl">
                                <Image src="/img/profile.png" alt="" width={300} height={300} className="rounded-xl hover:scale-105 transition duration-500 object-cover" priority={true} />
                            </div>

                            <div className="">
                                <span className="text-2xl font-bold text-blue-400">แนะนำตัว</span>
                                <p className="text-gray-400 text-md mt-4">
                                    สวัสดีครับ ผมชื่อ นายสมชาย ใจดี เป็นนักพัฒนาเว็บและดีไซเนอร์ที่หลงใหลในการสร้างสรรค์เว็บไซต์ที่สวยงามและ<br />ใช้งานได้จริง มีโปรเจคธุรกิจส่วนตัว และพร้อมพัฒนาฝีมือตัวเองในอนาคต
                                </p>
                                <p>
                                    <br />
                                    <span className="text-gray-400 text-md mt-4">
                                        ผมเริ่มเรียนพรู้พื้นฐานจาก HTML, CSS, Javascript รวมไปถึง Framework ต่างๆ <br />เช่น PHP, Next.js, Tailwind CSS และอื่นๆ และพร้อมที่จะเรียนรู้สิ่งใหม่ๆอยู่เสมอ เริ่มแรกอาจจะยากสำหรับผม <br />แต่ผมก็ไม่ยอมแพ้ เพราะผมชอบสายอาชีพนี้และพร้อมเติมโตอย่างเต็มที่
                                    </span>
                                </p>
                                <div className="mt-8">
                                    <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
                                        <div className="rounded-xl border border-gray-300/50 px-4 py-4 bg-gray-300/10">
                                            <h3 className="text-blue-400">จบจากการศึกษา</h3>
                                            <span>วิทยาลัยเทคนิค</span>
                                        </div>
                                        <div className="rounded-xl border border-gray-300/50 px-4 py-4 bg-gray-300/10">
                                            <h3 className="text-blue-400">เกิดวันที่</h3>
                                            <span>16/01/2003</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>



                </div>
            </section>
        </>
    );
}

export default AboutPage;

