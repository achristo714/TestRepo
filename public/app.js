(() => {
  const state = {
    mode: "generate",
    category: "text",
  };

  const placeholders = {
    generate: {
      text: "e.g. A blog post about sustainable living tips for beginners",
      image: "e.g. A futuristic city skyline at sunset with flying cars",
      video: "e.g. A cinematic drone shot over autumn mountains",
    },
    improve: {
      text: "Paste your existing text prompt here to enhance it...",
      image: "Paste your existing image prompt here to enhance it...",
      video: "Paste your existing video prompt here to enhance it...",
    },
    inspire: {
      text: "e.g. science fiction, cooking, productivity, poetry",
      image: "e.g. portraits, landscapes, abstract art, product photos",
      video: "e.g. tutorials, cinematic, social media, animations",
    },
  };

  const hints = {
    generate: "Describe your idea and get 3 detailed, ready-to-use prompts",
    improve: "Paste an existing prompt and get 3 enhanced versions",
    inspire: "Enter a topic or category to get creative prompt ideas",
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const input = $("#userInput");
  const btn = $("#generateBtn");
  const btnText = $(".btn-text");
  const btnLoader = $(".btn-loader");
  const hint = $("#hint");
  const results = $("#results");
  const grid = $("#resultsGrid");

  function updatePlaceholder() {
    input.placeholder = placeholders[state.mode][state.category];
    hint.textContent = hints[state.mode];
  }

  $$(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      $$(".tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      state.mode = tab.dataset.mode;
      updatePlaceholder();
    });
  });

  $$(".pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      $$(".pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.category = pill.dataset.category;
      updatePlaceholder();
    });
  });

  function setLoading(loading) {
    btn.disabled = loading;
    btnText.classList.toggle("hidden", loading);
    btnLoader.classList.toggle("hidden", !loading);
  }

  function createCard(item, index) {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="card-header">
        <span class="card-title">${escapeHtml(item.title)}</span>
        <button class="copy-btn" data-index="${index}">Copy</button>
      </div>
      <div class="card-prompt">${escapeHtml(item.prompt)}</div>
      <div class="card-tip">${escapeHtml(item.tip)}</div>
    `;

    card.querySelector(".copy-btn").addEventListener("click", (e) => {
      navigator.clipboard.writeText(item.prompt).then(() => {
        e.target.textContent = "Copied!";
        e.target.classList.add("copied");
        setTimeout(() => {
          e.target.textContent = "Copy";
          e.target.classList.remove("copied");
        }, 2000);
      });
    });

    return card;
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  async function generate() {
    const userInput = input.value.trim();
    if (!userInput) {
      input.focus();
      return;
    }

    setLoading(true);
    results.classList.add("hidden");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: state.mode,
          category: state.category,
          input: userInput,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `Request failed (${res.status})`);
      }

      const data = await res.json();

      grid.innerHTML = "";
      data.prompts.forEach((item, i) => {
        grid.appendChild(createCard(item, i));
      });

      results.classList.remove("hidden");
    } catch (err) {
      grid.innerHTML = `<div class="card"><div class="card-prompt" style="color: #ff6b6b;">${escapeHtml(err.message)}</div></div>`;
      results.classList.remove("hidden");
    } finally {
      setLoading(false);
    }
  }

  btn.addEventListener("click", generate);

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      generate();
    }
  });

  updatePlaceholder();
})();
