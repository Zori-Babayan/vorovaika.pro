import OverlayMenu from "@/modules/OverlayMenu";
import SliderCollection from "@/modules/SliderCollection";
import InputMaskCollection from "@/modules/InputMaskCollection";
import SelectCollection from "@/modules/SelectCollection";

new OverlayMenu()
new SliderCollection()
new InputMaskCollection()
new SelectCollection()

// tabs.js
document.addEventListener('DOMContentLoaded', () => {
    const tabsContainers = document.querySelectorAll('[data-tabs]');

    tabsContainers.forEach(tabsContainer => {
        const tabButtons = tabsContainer.querySelectorAll('.tab__button');
        const tabPanels = tabsContainer.querySelectorAll('.tab__panel');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Получаем ключ вкладки из атрибута data-key или другого источника
                const tabKey = button.getAttribute('data-key') ||
                    button.textContent.trim().toLowerCase().replace(/\s+/g, '-');

                // Убираем активный класс у всех кнопок
                tabButtons.forEach(btn => btn.classList.remove('active'));
                // Добавляем активный класс текущей кнопке
                button.classList.add('active');

                // Скрываем все панели
                tabPanels.forEach(panel => {
                    panel.style.display = 'none';
                });

                // Показываем активную панель
                const activePanel = tabsContainer.querySelector(`.tab-${tabKey}`);
                if (activePanel) {
                    activePanel.style.display = 'block';
                }
            });
        });
    });
});
