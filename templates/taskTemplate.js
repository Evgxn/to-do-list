function getTemplate({ id, title, isCompleted }) {
  return `
        
          <div id="${id}" ${
    isCompleted == false
      ? `class="content__task task"`
      : `class="content__task task task_completed"`
  }>
            <h3 class="task__title">${title}</h3>
            <div class="task__form">
              <button class="task__button complete">
                <svg width="22" height="22">
                  <use href="./assets/sprite.svg#complete"></use>
                </svg>
              </button>
              <button class="task__button delete">
                <svg width="22" height="22">
                  <use href="./assets/sprite.svg#trash"></use>
                </svg>
              </button>
            </div>
          </div>`;
}

export default getTemplate;
