const pricingCards = document.querySelector('.pricing-cards')
const pricingToggle = document.querySelector('.pricing__switch-input')
const monthlyPriceToggle = document.querySelector('.pricing__toggle-label--monthly')
const yearlyPriceToggle = document.querySelector('.pricing__toggle-label--yearly')

pricingToggle.addEventListener('change', () => {
    if (pricingToggle.checked) {
        pricingCards.classList.remove('pricing-cards--monthly')
        pricingCards.classList.add('pricing-cards--yearly')
        yearlyPriceToggle.classList.toggle('bold')
        monthlyPriceToggle.classList.remove('bold')
    } else {
        pricingCards.classList.remove('pricing-cards--yearly')
        pricingCards.classList.add('pricing-cards--monthly')
        monthlyPriceToggle.classList.toggle('bold')
        yearlyPriceToggle.classList.remove('bold')
    }
})