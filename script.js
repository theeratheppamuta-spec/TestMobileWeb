// ฟังก์ชันสลับการแสดงผลของหน้า (Page Navigation)
function switchPage(pageId) {
    // 1. ซ่อนทุกหน้าเพจก่อน
    const pages = document.querySelectorAll('.app-page');
    pages.forEach(page => page.classList.remove('active'));

    // 2. แสดงเพจที่ถูกเลือก
    const selectedPage = document.getElementById(`page-${pageId}`);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // 3. ปรับสถานะปุ่มเมนูให้ Active (ทำควบคู่ทั้งเวอร์ชัน Desktop และ Mobile)
    // สำหรับ Desktop
    const desktopItems = document.querySelectorAll('.nav-item');
    desktopItems.forEach(item => item.classList.remove('active'));
    
    // สำหรับ Mobile
    const mobileItems = document.querySelectorAll('.mobile-nav-item');
    mobileItems.forEach(item => item.classList.remove('active'));

    // วนลูปหาปุ่มที่ผูกกับฟังก์ชันเพื่อเติมคลาส Active ให้ตรงจุด
    event.currentTarget.classList.add('active');
}

// ฟังก์ชันจำลองการเรียกใช้งาน AI ทางรอด (Survive Mode) ร่วมกับ Firebase/Gemini API ในอนาคต
function askGeminiAI() {
    const promptInput = document.getElementById('ai-prompt').value.trim();
    if (!promptInput) {
        alert("กรุณากรอกสถานการณ์การเงินก่อนคุยกับ AI ครับ");
        return;
    }

    const resultBox = document.getElementById('ai-result-box');
    const responseText = document.getElementById('ai-response-text');

    // แสดงผลกล่องรับข้อมูลชั่วคราวระหว่างรอประมวลผล
    resultBox.style.display = "block";
    responseText.innerText = "⏳ กำลังวิเคราะห์ข้อมูลทางรอดและจัดสัดส่วนเงินเก็บ...";

    // จำลองการตอบกลับของ AI (เมื่อต่อหลังบ้านสำเร็จ ข้อมูลส่วนนี้จะมาจาก Firebase Cloud Functions / Gemini API ของคุณ)
    setTimeout(() => {
        responseText.innerHTML = `<strong>คำแนะนำจาก Gemini AI สำหรับสัปดาห์นี้:</strong><br>
        1. แนะนำสลับมาทำอาหารทานเอง หรือเลือกโรงอาหารคณะที่ประหยัดงบได้ดีที่สุด<br>
        2. ล็อคโควตาเงินเป็นรายวัน วันละไม่เกิน 60 บาท และงดเดินห้างชั่วคราว<br>
        3. ใช้แอปพลิเคชันระบบ TSM ติดตามยอดเงินอย่างใกล้ชิดเพื่อหยุดพฤติกรรมใช้เงินตามอารมณ์ครับ`;
    }, 1500);
}