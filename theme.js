// تبديل الوضع المظلم/الفاتح
document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('themeToggle');
    
    // التحقق من وجود تفضيل مخزن
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
    
    // إضافة مستمع الحدث لزر تبديل السمة
    themeToggleBtn.addEventListener('click', () => {
        // تبديل الفئة على عنصر الجسم
        document.body.classList.toggle('dark-theme');
        
        // حفظ التفضيل في التخزين المحلي
        if (document.body.classList.contains('dark-theme')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });
});
