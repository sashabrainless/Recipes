const form = document.querySelector('#form');
const titleInput = document.querySelector('#title');
const minutesInput = document.querySelector('#minutes');
const status = document.querySelector('#status');
const list = document.querySelector('#recipes');

async function api(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

const json = (method, data) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
});

async function render() {
  const recipes = await api('/api/recipes');
  list.replaceChildren();

  for (const recipe of recipes) {
    const li = document.createElement('li');
    const stateText = recipe.cooked ? ' — приготовано' : '';
    li.textContent = `${recipe.title} (${recipe.minutes} хв)${stateText}`;

    if (!recipe.cooked) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = 'Приготувати ' + recipe.title;
      btn.onclick = async () => {
        try {
          await api(`/api/recipes/${recipe.id}`, json('PATCH', { cooked: true }));
          await render();
        } catch {
          status.textContent = 'Помилка оновлення стану';
        }
      };
      li.append(' ', btn);
    }

    list.append(li);
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const minutes = Number(minutesInput.value);

  try {
    await api('/api/recipes', json('POST', {
      title: titleInput.value,
      minutes
    }));
    titleInput.value = '';
    minutesInput.value = '';
    await render();
    status.textContent = 'Рецепт додано';
  } catch (error) {
    status.textContent = error.message === '400'
      ? 'Некоректні дані рецепта'
      : 'Помилка сервера';
  }
});

render().catch(() => { status.textContent = 'Помилка завантаження'; });