const itemsContainer = document.getElementById('items')
const loader = document.querySelector('.loader')

let xhr = new XMLHttpRequest();
xhr.open('GET', 'https://students.netoservices.ru/nestjs-backend/slow-get-courses');
xhr.send();
xhr.addEventListener('readystatechange', () => {
    if(xhr.readyState === xhr.DONE) {
        loader.classList.remove('loader_active');
        if (xhr.status === 200){
            loadCurrencyRate()
        }        
    }
});      
    
function loadCurrencyRate() {
    const response = JSON.parse(xhr.responseText);
    const valuteData = response.response.Valute;

    // Очищаем контейнер
    itemsContainer.innerHTML = "";

    // Перебираем валюты и добавляем через insertAdjacentHTML
    for (const currencyCode in valuteData) {
        if (valuteData.hasOwnProperty(currencyCode)) {
            const currency = valuteData[currencyCode];

            const currencyHTML = `
                <div class="item">
                    <div class="item__code">${currency.CharCode}</div>
                    <div class="item__value">${currency.Value}</div>
                    <div class="item__currency">руб.</div>   
                </div>    
            `;

            itemsContainer.insertAdjacentHTML('beforeend', currencyHTML);
        }
    }
};