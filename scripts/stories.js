const storiesWrapper = document.querySelector('.stories')

async function loadStories() {
    const response = await fetch('./data/stories.json')
    const stories = await response.json()
    
    stories.forEach(story => {
        storiesWrapper.innerHTML += `
            <a href="#" class="story">
                <picture>
                    <source media="(min-width: 1440px)" srcset="${story.images.desktop}">
                    <source media="(min-width: 768px)" srcset="${story.images.tablet}">
                    <img src="${story.images.mobile}" alt="${story.alt}" class="story__image">
                </picture>
                <div class="story__content">
                    <h2 class="story__title">${story.title}</h2>
                    <p class="story__author">by ${story.author}</p>
                    <div class="story__divider"></div>
                    <span class="story__link">Read story
                        <img src="./assets/shared/desktop/arrow.svg" alt="" aria-hidden="true">
                    </span>
                </div>
            </a>
        `
    })
}


loadStories()
