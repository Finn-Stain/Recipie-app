/* Recipe Manager SPA
   - Search + filters (prep/cook/difficulty/type/categories)
   - Recipe details
   - Add / edit / delete recipes
   - Save (bookmark) recipes
   Data is stored in localStorage on this browser.
*/

const STORAGE_KEYS = {
  recipes: 'rm_recipes_v1',
  saved: 'rm_saved_v1'
};

const appEl = document.getElementById('app');
const pageTitleEl = document.getElementById('pageTitle');

function loadState(){
  let recipes = readJSON(STORAGE_KEYS.recipes, null);
  if(!recipes || !Array.isArray(recipes) || recipes.length < 5){
    recipes = PRELOADED_RECIPES;
    writeJSON(STORAGE_KEYS.recipes, recipes);
  }
  const saved = readJSON(STORAGE_KEYS.saved, []);
  return { recipes, saved: new Set(saved) };
}

let STATE = loadState();

function saveRecipes(){
  writeJSON(STORAGE_KEYS.recipes, STATE.recipes);
}

function saveSaved(){
  writeJSON(STORAGE_KEYS.saved, Array.from(STATE.saved));
}

function setTitle(text){
  pageTitleEl.textContent = text;
}

// --------------------- Routing ---------------------

function go(route){
  location.hash = route;
}

function currentHash(){
  return location.hash || '#/home';
}

function parseRoute(){
  const hash = currentHash();
  const [path, queryString] = hash.split('?');
  const parts = path.replace('#','').split('/').filter(Boolean);
  const query = new URLSearchParams(queryString || '');
  return { parts, query };
}

window.addEventListener('hashchange', render);

// Bottom nav wiring
for(const btn of document.querySelectorAll('.nav-btn')){
  btn.addEventListener('click', () => {
    const route = btn.getAttribute('data-route');
    if(route) go(route);
  });
}

// --------------------- Rendering helpers ---------------------

function recipeCard(recipe){
  const pills = [
    `<span class="pill">Serves ${recipe.servings}</span>`,
    `<span class="pill">${escapeHtml(recipe.difficulty)}</span>`,
    `<span class="pill">Prep ${minutesLabel(recipe.prepMin)}</span>`,
    `<span class="pill">Cook ${minutesLabel(recipe.cookMin)}</span>`
  ].join('');

  return `
    <article class="recipe-card" role="button" tabindex="0" data-open="${escapeHtml(recipe.id)}">
      <div class="recipe-thumb"><img alt="${escapeHtml(recipe.title)}" src="${recipe.image}"></div>
      <div class="recipe-name">${escapeHtml(recipe.title)}</div>
      <div class="pills">${pills}</div>
    </article>
  `;
}

function gridCard(recipe){
  const saved = STATE.saved.has(recipe.id);
  return `
    <article class="grid-card">
      <button class="save-mini" title="Save" aria-label="${saved ? 'Unsave' : 'Save'}" data-save="${escapeHtml(recipe.id)}">
        ${saved ? '🔖' : '📑'}
      </button>
      <div class="grid-thumb" data-open="${escapeHtml(recipe.id)}" role="button" tabindex="0">
        <img alt="${escapeHtml(recipe.title)}" src="${recipe.image}">
      </div>
      <div class="grid-body">
        <div class="grid-title" data-open="${escapeHtml(recipe.id)}" role="button" tabindex="0">${escapeHtml(recipe.title)}</div>
        <div class="grid-meta">
          <span class="meta">${escapeHtml(recipe.type)}</span>
          <span class="dot">•</span>
          <span class="meta">${escapeHtml(recipe.difficulty)}</span>
          <span class="dot">•</span>
          <span class="meta">Prep ${minutesLabel(recipe.prepMin)}</span>
          <span class="dot">•</span>
          <span class="meta">Cook ${minutesLabel(recipe.cookMin)}</span>
        </div>
        <div class="grid-tags">
          ${recipe.categories.slice(0,3).map(c => `<span class="pill pill--muted">${escapeHtml(c)}</span>`).join('')}
        </div>
      </div>
    </article>
  `;
}

function wireInteractions(){
  // open recipe
  for(const el of appEl.querySelectorAll('[data-open]')){
    const id = el.getAttribute('data-open');
    const handler = () => go(`#/recipe/${encodeURIComponent(id)}`);
    el.addEventListener('click', handler);
    el.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' ') handler();
    });
  }

  // save toggle
  for(const el of appEl.querySelectorAll('[data-save]')){
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSave(el.getAttribute('data-save'));
      render();
    });
  }
}

function toggleSave(id){
  if(STATE.saved.has(id)){
    STATE.saved.delete(id);
    toast('Removed from saved');
  }else{
    STATE.saved.add(id);
    toast('Saved');
  }
  saveSaved();
}

function byTitle(a,b){
  return a.title.localeCompare(b.title);
}

// --------------------- Views ---------------------

function renderHome(){
  setTitle('Favourite Recipes of The Week');
  const featured = STATE.recipes.filter(r => r.featured).slice(0,8);

  const catTiles = DEFAULT_CATEGORIES.map(cat =>
    `<button class="category-tile" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
  ).join('');

  appEl.innerHTML = `
    <section class="section">
      <div class="scroller" aria-label="Featured recipes">
        ${featured.map(recipeCard).join('')}
      </div>
      <div class="hr-accent" aria-hidden="true"></div>
    </section>

    <section class="section">
      <h2 class="section-title">Popular Categories</h2>
      <div class="categories">${catTiles}</div>
      <div class="hr-accent" aria-hidden="true"></div>

      <div class="panel" style="margin-top:12px">
        <div class="panel-title">Quick picks</div>
        <div class="grid">
          ${STATE.recipes
            .slice()
            .sort((a,b)=> (a.prepMin+a.cookMin) - (b.prepMin+b.cookMin))
            .slice(0,6)
            .map(gridCard)
            .join('')}
        </div>
      </div>
    </section>
  `;

  // category tile behaviour
  for(const tile of appEl.querySelectorAll('.category-tile')){
    tile.addEventListener('click', () => {
      const cat = tile.getAttribute('data-cat');
      go(`#/search?cat=${encodeURIComponent(cat)}`);
    });
  }

  wireInteractions();
}

function searchStateFromQuery(q){
  return {
    text: q.get('q') || '',
    cat: q.get('cat') || '',
    type: q.get('type') || 'Any',
    difficulty: q.get('diff') || 'Any',
    maxPrep: q.get('maxPrep') ? clampNum(q.get('maxPrep'), 0, 999) : '',
    maxCook: q.get('maxCook') ? clampNum(q.get('maxCook'), 0, 999) : ''
  };
}

function applyFilters(recipes, s){
  const text = normalise(s.text);
  const cat = s.cat;
  const type = s.type;
  const diff = s.difficulty;
  const maxPrep = s.maxPrep === '' ? null : Number(s.maxPrep);
  const maxCook = s.maxCook === '' ? null : Number(s.maxCook);

  return recipes.filter(r => {
    if(text){
      const hay = normalise(`${r.title} ${r.description} ${r.categories.join(' ')} ${r.type}`);
      if(!hay.includes(text)) return false;
    }
    if(cat && !r.categories.includes(cat)) return false;
    if(type !== 'Any' && r.type !== type) return false;
    if(diff !== 'Any' && r.difficulty !== diff) return false;
    if(maxPrep !== null && r.prepMin > maxPrep) return false;
    if(maxCook !== null && r.cookMin > maxCook) return false;
    return true;
  });
}

function renderSearch(query){
  setTitle('Search Recipes');
  const s = searchStateFromQuery(query);
  const results = applyFilters(STATE.recipes, s).slice().sort(byTitle);

  const catOptions = ['Any', ...DEFAULT_CATEGORIES];
  const typeOptions = ['Any','Starter','Main','Side','Dessert','Breakfast','Snack'];
  const diffOptions = ['Any','Easy','Medium','Hard'];

  const catTiles = DEFAULT_CATEGORIES.map(cat =>
    `<button class="category-tile ${cat===s.cat?'active':''}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
  ).join('');

  appEl.innerHTML = `
    <section class="section">
      <div class="search-row">
        <input class="input" id="searchInput" placeholder="Search recipes..." value="${escapeHtml(s.text)}" />
        <button class="btn btn-primary" id="clearBtn">Clear</button>
      </div>

      <div class="filters" aria-label="Filters">
        <div class="filter-grid">
          <div class="filter-item">
            <label class="label" for="catSelect">Category</label>
            <select class="select" id="catSelect">
              ${catOptions.map(o => `<option ${o=== (s.cat||'Any') ? 'selected' : ''} value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join('')}
            </select>
          </div>
          <div class="filter-item">
            <label class="label" for="typeSelect">Type</label>
            <select class="select" id="typeSelect">
              ${typeOptions.map(o => `<option ${o===s.type ? 'selected' : ''} value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join('')}
            </select>
          </div>
          <div class="filter-item">
            <label class="label" for="diffSelect">Difficulty</label>
            <select class="select" id="diffSelect">
              ${diffOptions.map(o => `<option ${o===s.difficulty ? 'selected' : ''} value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join('')}
            </select>
          </div>
          <div class="filter-item">
            <label class="label" for="maxPrep">Max prep (mins)</label>
            <input class="input" id="maxPrep" inputmode="numeric" placeholder="e.g. 10" value="${escapeHtml(s.maxPrep)}" />
          </div>
          <div class="filter-item">
            <label class="label" for="maxCook">Max cook (mins)</label>
            <input class="input" id="maxCook" inputmode="numeric" placeholder="e.g. 20" value="${escapeHtml(s.maxCook)}" />
          </div>
        </div>

        <div class="chips-row">
          <div class="chips-title">Quick category tap:</div>
          <div class="categories" style="gap:10px">${catTiles}</div>
        </div>
      </div>

      <div class="panel" style="margin-top:12px">
        <div class="panel-title">Results (${results.length})</div>
        ${results.length ? `<div class="grid">${results.map(gridCard).join('')}</div>` : `<p class="muted">No recipes match your filters.</p>`}
      </div>
    </section>
  `;

  const sync = () => {
    const newQ = new URLSearchParams();
    const qVal = document.getElementById('searchInput').value.trim();
    const cat = document.getElementById('catSelect').value;
    const type = document.getElementById('typeSelect').value;
    const diff = document.getElementById('diffSelect').value;
    const maxPrep = document.getElementById('maxPrep').value.trim();
    const maxCook = document.getElementById('maxCook').value.trim();

    if(qVal) newQ.set('q', qVal);
    if(cat && cat !== 'Any') newQ.set('cat', cat);
    if(type && type !== 'Any') newQ.set('type', type);
    if(diff && diff !== 'Any') newQ.set('diff', diff);
    if(maxPrep) newQ.set('maxPrep', clampNum(maxPrep, 0, 999));
    if(maxCook) newQ.set('maxCook', clampNum(maxCook, 0, 999));

    const qs = newQ.toString();
    const target = qs ? `#/search?${qs}` : '#/search';
    if(location.hash !== target){
      location.hash = target;
    }else{
      render();
    }
  };

  const inputIds = ['searchInput','catSelect','typeSelect','diffSelect','maxPrep','maxCook'];
  for(const id of inputIds){
    document.getElementById(id).addEventListener('input', debounce(sync, 180));
    document.getElementById(id).addEventListener('change', sync);
  }

  document.getElementById('clearBtn').addEventListener('click', () => go('#/search'));

  for(const tile of appEl.querySelectorAll('.category-tile')){
    tile.addEventListener('click', () => {
      const cat = tile.getAttribute('data-cat');
      const newQ = new URLSearchParams(query.toString());
      if(newQ.get('cat') === cat){
        newQ.delete('cat');
      }else{
        newQ.set('cat', cat);
      }
      const qs = newQ.toString();
      go(qs ? `#/search?${qs}` : '#/search');
    });
  }

  wireInteractions();
}

function renderRecipe(id){
  const recipe = STATE.recipes.find(r => r.id === id);
  if(!recipe){
    setTitle('Not found');
    appEl.innerHTML = `<div class="panel"><p class="muted">Recipe not found.</p><button class="btn btn-primary" id="backHome">Back home</button></div>`;
    document.getElementById('backHome').addEventListener('click', () => go('#/home'));
    return;
  }

  setTitle(recipe.title);
  const saved = STATE.saved.has(recipe.id);
  const total = (recipe.prepMin || 0) + (recipe.cookMin || 0);

  appEl.innerHTML = `
    <section class="section">
      <div class="detail">
        <div class="detail-media">
          <img src="${recipe.image}" alt="${escapeHtml(recipe.title)}" />
        </div>
        <div class="detail-body">
          <div class="detail-top">
            <h2 class="detail-title">${escapeHtml(recipe.title)}</h2>
            <div class="detail-actions">
              <button class="btn btn-primary" id="saveBtn">${saved ? 'Saved 🔖' : 'Save 🔖'}</button>
              <button class="btn" id="editBtn">Edit</button>
              <button class="btn" id="deleteBtn">Delete</button>
            </div>
          </div>

          <p class="detail-desc">${escapeHtml(recipe.description || '')}</p>

          <div class="detail-metrics">
            <span class="pill">${escapeHtml(recipe.type)}</span>
            <span class="pill">${escapeHtml(recipe.difficulty)}</span>
            <span class="pill">Serves ${recipe.servings}</span>
            <span class="pill">Prep ${minutesLabel(recipe.prepMin)}</span>
            <span class="pill">Cook ${minutesLabel(recipe.cookMin)}</span>
            <span class="pill">Total ${minutesLabel(total)}</span>
          </div>

          <div class="detail-tags">
            ${recipe.categories.map(c => `<span class="pill pill--muted" data-catlink="${escapeHtml(c)}">${escapeHtml(c)}</span>`).join('')}
          </div>

          <div class="split">
            <div class="panel">
              <div class="panel-title">Ingredients</div>
              <ul class="list">
                ${recipe.ingredients.map(i => `<li>${escapeHtml(i)}</li>`).join('')}
              </ul>
            </div>
            <div class="panel">
              <div class="panel-title">Method</div>
              <ol class="list">
                ${recipe.steps.map(s => `<li>${escapeHtml(s)}</li>`).join('')}
              </ol>
            </div>
          </div>

          <div style="margin-top:12px">
            <button class="btn" id="backBtn">← Back</button>
          </div>
        </div>
      </div>
    </section>
  `;

  document.getElementById('backBtn').addEventListener('click', () => history.back());
  document.getElementById('saveBtn').addEventListener('click', () => {
    toggleSave(recipe.id);
    render();
  });
  document.getElementById('editBtn').addEventListener('click', () => go(`#/edit/${encodeURIComponent(recipe.id)}`));
  document.getElementById('deleteBtn').addEventListener('click', () => {
    const ok = confirm('Delete this recipe? This cannot be undone.');
    if(!ok) return;
    STATE.recipes = STATE.recipes.filter(r => r.id !== recipe.id);
    STATE.saved.delete(recipe.id);
    saveRecipes();
    saveSaved();
    toast('Recipe deleted');
    go('#/home');
  });

  for(const el of appEl.querySelectorAll('[data-catlink]')){
    el.addEventListener('click', () => go(`#/search?cat=${encodeURIComponent(el.getAttribute('data-catlink'))}`));
  }
}

function renderSaved(){
  setTitle('Saved recipes');
  const recipes = STATE.recipes.filter(r => STATE.saved.has(r.id)).slice().sort(byTitle);
  appEl.innerHTML = `
    <section class="section">
      <div class="panel">
        <div class="panel-title">Saved (${recipes.length})</div>
        ${recipes.length ? `<div class="grid">${recipes.map(gridCard).join('')}</div>` : `<p class="muted">No saved recipes yet. Tap 🔖 on a recipe to save it.</p>`}
      </div>
    </section>
  `;
  wireInteractions();
}

function renderProfile(){
  setTitle('Your kitchen');
  const total = STATE.recipes.length;
  const savedCount = STATE.saved.size;
  const starters = STATE.recipes.filter(r => r.type === 'Starter').length;
  const mains = STATE.recipes.filter(r => r.type === 'Main').length;

  appEl.innerHTML = `
    <section class="section">
      <div class="panel">
        <div class="panel-title">Overview</div>
        <div class="stats">
          <div class="stat"><div class="stat-num">${total}</div><div class="stat-label">Recipes</div></div>
          <div class="stat"><div class="stat-num">${savedCount}</div><div class="stat-label">Saved</div></div>
          <div class="stat"><div class="stat-num">${mains}</div><div class="stat-label">Mains</div></div>
          <div class="stat"><div class="stat-num">${starters}</div><div class="stat-label">Starters</div></div>
        </div>
        <div class="hr-accent" aria-hidden="true"></div>

        <div class="row">
          <button class="btn btn-primary" id="addBtn">Add a recipe</button>
          <button class="btn" id="exportBtn">Export JSON</button>
          <label class="btn" for="importFile" style="display:inline-flex;justify-content:center;align-items:center">Import JSON</label>
          <input id="importFile" type="file" accept="application/json" style="display:none" />
        </div>
        <p class="muted" style="margin-top:10px">
          Tips: Use <b>Search</b> to filter by cook time, prep time, starter/main/side and difficulty. Use <b>Saved</b> to keep favourites.
        </p>
      </div>

      <div class="panel" style="margin-top:12px">
        <div class="panel-title">All recipes</div>
        <div class="grid">${STATE.recipes.slice().sort(byTitle).map(gridCard).join('')}</div>
      </div>
    </section>
  `;

  document.getElementById('addBtn').addEventListener('click', () => go('#/add'));

  document.getElementById('exportBtn').addEventListener('click', () => {
    const data = JSON.stringify(STATE.recipes, null, 2);
    const blob = new Blob([data], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'recipes_export.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  document.getElementById('importFile').addEventListener('change', async (e) => {
    const f = e.target.files?.[0];
    if(!f) return;
    try{
      const text = await f.text();
      const json = JSON.parse(text);
      if(!Array.isArray(json)) throw new Error('Invalid JSON');
      // Basic normalise
      const cleaned = json
        .filter(r => r && r.title && r.ingredients && r.steps)
        .map(r => ({
          id: r.id || uid('r'),
          title: String(r.title),
          type: r.type || 'Main',
          categories: Array.isArray(r.categories) ? r.categories : [],
          difficulty: r.difficulty || 'Easy',
          servings: Number(r.servings) || 2,
          prepMin: Number(r.prepMin) || 0,
          cookMin: Number(r.cookMin) || 0,
          featured: Boolean(r.featured),
          image: r.image || makeSvgDataUri(r.title),
          description: r.description || '',
          ingredients: Array.isArray(r.ingredients) ? r.ingredients : [],
          steps: Array.isArray(r.steps) ? r.steps : []
        }));

      STATE.recipes = cleaned;
      // remove saved ids that no longer exist
      const ids = new Set(cleaned.map(r => r.id));
      STATE.saved = new Set(Array.from(STATE.saved).filter(id => ids.has(id)));
      saveRecipes();
      saveSaved();
      toast('Import complete');
      render();
    }catch(err){
      alert('Could not import that file. Make sure it\'s a JSON array of recipes.');
    }
  });

  wireInteractions();
}

function recipeForm(recipe){
  const isEdit = Boolean(recipe);
  const r = recipe || {
    title: '',
    type: 'Main',
    categories: [],
    difficulty: 'Easy',
    servings: 2,
    prepMin: 10,
    cookMin: 20,
    featured: false,
    image: '',
    description: '',
    ingredients: [''],
    steps: ['']
  };

  const typeOptions = ['Starter','Main','Side','Dessert','Breakfast','Snack'];
  const diffOptions = ['Easy','Medium','Hard'];

  return `
    <section class="section">
      <div class="panel">
        <div class="panel-title">${isEdit ? 'Edit recipe' : 'Add a recipe'}</div>

        <div class="form-grid">
          <div>
            <label class="label" for="title">Recipe name</label>
            <input class="input" id="title" value="${escapeHtml(r.title)}" placeholder="e.g. Creamy garlic chicken pasta" />
          </div>
          <div>
            <label class="label" for="type">Type</label>
            <select class="select" id="type">
              ${typeOptions.map(o => `<option ${o===r.type?'selected':''} value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="label" for="difficulty">Difficulty</label>
            <select class="select" id="difficulty">
              ${diffOptions.map(o => `<option ${o===r.difficulty?'selected':''} value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="label" for="servings">Serves</label>
            <input class="input" id="servings" inputmode="numeric" value="${escapeHtml(r.servings)}" />
          </div>
          <div>
            <label class="label" for="prep">Prep minutes</label>
            <input class="input" id="prep" inputmode="numeric" value="${escapeHtml(r.prepMin)}" />
          </div>
          <div>
            <label class="label" for="cook">Cook minutes</label>
            <input class="input" id="cook" inputmode="numeric" value="${escapeHtml(r.cookMin)}" />
          </div>
          <div>
            <label class="label" for="categories">Categories (comma separated)</label>
            <input class="input" id="categories" value="${escapeHtml(r.categories.join(', '))}" placeholder="e.g. Pasta, High protein" />
          </div>
          <div>
            <label class="label" for="featured">Featured</label>
            <select class="select" id="featured">
              <option value="no" ${!r.featured?'selected':''}>No</option>
              <option value="yes" ${r.featured?'selected':''}>Yes</option>
            </select>
          </div>
        </div>

        <div style="margin-top:10px">
          <label class="label" for="desc">Short description</label>
          <textarea class="textarea" id="desc" placeholder="A quick line about the recipe...">${escapeHtml(r.description)}</textarea>
        </div>

        <div class="form-grid" style="margin-top:10px">
          <div>
            <label class="label" for="image">Image (optional URL)</label>
            <input class="input" id="image" value="${escapeHtml(r.image && !r.image.startsWith('data:image/svg') ? r.image : '')}" placeholder="Leave blank to use a built-in placeholder" />
            <p class="muted" style="margin:.4rem 0 0">If you don\'t paste an image URL, the site auto-generates one.</p>
          </div>
        </div>

        <div class="split" style="margin-top:12px">
          <div class="panel">
            <div class="panel-title">Ingredients</div>
            <div id="ingredientsWrap">
              ${r.ingredients.map((val, idx) => ingredientRow(val, idx)).join('')}
            </div>
            <button class="btn" id="addIng">+ Add ingredient</button>
          </div>
          <div class="panel">
            <div class="panel-title">Method</div>
            <div id="stepsWrap">
              ${r.steps.map((val, idx) => stepRow(val, idx)).join('')}
            </div>
            <button class="btn" id="addStep">+ Add step</button>
          </div>
        </div>

        <div class="row" style="margin-top:12px">
          <button class="btn btn-primary" id="saveForm">${isEdit ? 'Save changes' : 'Add recipe'}</button>
          <button class="btn" id="cancelForm">Cancel</button>
        </div>
      </div>
    </section>
  `;
}

function ingredientRow(value, idx){
  return `
    <div class="mini-row">
      <input class="input" data-ing="${idx}" value="${escapeHtml(value)}" placeholder="e.g. 1 onion, chopped" />
      <button class="btn" data-del-ing="${idx}" type="button">✕</button>
    </div>
  `;
}

function stepRow(value, idx){
  return `
    <div class="mini-row">
      <input class="input" data-step="${idx}" value="${escapeHtml(value)}" placeholder="e.g. Fry the onion for 5 minutes" />
      <button class="btn" data-del-step="${idx}" type="button">✕</button>
    </div>
  `;
}

function bindDynamicList(listKey, wrapId, addBtnId, rowFn, delAttr){
  const wrap = document.getElementById(wrapId);
  document.getElementById(addBtnId).addEventListener('click', () => {
    wrap.insertAdjacentHTML('beforeend', rowFn('', wrap.querySelectorAll('input').length));
  });

  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest(`[${delAttr}]`);
    if(!btn) return;
    btn.parentElement.remove();
  });
}

function collectList(selector){
  return Array.from(document.querySelectorAll(selector))
    .map(i => i.value.trim())
    .filter(Boolean);
}

function renderAdd(){
  setTitle('Add recipe');
  appEl.innerHTML = recipeForm(null);
  bindFormSave(null);
}

function renderEdit(id){
  const recipe = STATE.recipes.find(r => r.id === id);
  if(!recipe){
    setTitle('Not found');
    appEl.innerHTML = `<div class="panel"><p class="muted">Recipe not found.</p></div>`;
    return;
  }
  setTitle('Edit recipe');
  appEl.innerHTML = recipeForm(recipe);
  bindFormSave(recipe);
}

function bindFormSave(existing){
  bindDynamicList('ingredients','ingredientsWrap','addIng',ingredientRow,'data-del-ing');
  bindDynamicList('steps','stepsWrap','addStep',stepRow,'data-del-step');

  document.getElementById('cancelForm').addEventListener('click', () => history.back());

  document.getElementById('saveForm').addEventListener('click', () => {
    const title = document.getElementById('title').value.trim();
    if(!title){
      alert('Please add a recipe name.');
      return;
    }

    const categoriesRaw = document.getElementById('categories').value;
    const categories = categoriesRaw
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const imageUrl = document.getElementById('image').value.trim();

    const next = {
      id: existing?.id || uid('r'),
      title,
      type: document.getElementById('type').value,
      categories,
      difficulty: document.getElementById('difficulty').value,
      servings: clampNum(document.getElementById('servings').value, 1, 20),
      prepMin: clampNum(document.getElementById('prep').value, 0, 999),
      cookMin: clampNum(document.getElementById('cook').value, 0, 999),
      featured: document.getElementById('featured').value === 'yes',
      image: imageUrl || makeSvgDataUri(title),
      description: document.getElementById('desc').value.trim(),
      ingredients: collectList('[data-ing]'),
      steps: collectList('[data-step]')
    };

    if(next.ingredients.length === 0 || next.steps.length === 0){
      alert('Please add at least 1 ingredient and 1 step.');
      return;
    }

    if(existing){
      STATE.recipes = STATE.recipes.map(r => r.id === existing.id ? next : r);
      toast('Changes saved');
      saveRecipes();
      go(`#/recipe/${encodeURIComponent(next.id)}`);
    }else{
      STATE.recipes = [next, ...STATE.recipes];
      toast('Recipe added');
      saveRecipes();
      go(`#/recipe/${encodeURIComponent(next.id)}`);
    }
  });
}

// Debounce helper for search inputs
function debounce(fn, ms){
  let t = null;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

// --------------------- Main render ---------------------

function setActiveNav(){
  const hash = currentHash();
  for(const btn of document.querySelectorAll('.nav-btn')){
    const route = btn.getAttribute('data-route');
    if(!route) continue;
    btn.classList.toggle('active', hash.startsWith(route.replace('#','')) || hash.startsWith(route));
  }
}

function render(){
  setActiveNav();
  const { parts, query } = parseRoute();
  const [root, p1] = parts;

  if(root === 'home' || !root){
    renderHome();
  }else if(root === 'search'){
    renderSearch(query);
  }else if(root === 'add'){
    renderAdd();
  }else if(root === 'edit'){
    renderEdit(decodeURIComponent(p1 || ''));
  }else if(root === 'recipe'){
    renderRecipe(decodeURIComponent(p1 || ''));
  }else if(root === 'saved'){
    renderSaved();
  }else if(root === 'profile'){
    renderProfile();
  }else{
    renderHome();
  }
}

// Start
render();
