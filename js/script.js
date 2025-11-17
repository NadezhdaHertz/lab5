// Скрипт для активации пунктов меню навигации
document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.nav-item');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      // отменяем переход по ссылке
      e.preventDefault();

      // удаляем класс active у всех элементов
      navItems.forEach(el => el.classList.remove('active'));

      // добавляем класс active текущему пункту
      item.classList.add('active');
    });
  });
});
