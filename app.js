"use strict";

const tools = [
  { name: "ChatGPT", icon: "C", category: "Writing", description: "An AI assistant for writing, brainstorming, learning, coding and everyday tasks.", url: "https://chatgpt.com", tags: "assistant writing ideas" },
  { name: "Claude", icon: "Cl", category: "Writing", description: "An AI assistant designed for writing, analysis, coding and working with documents.", url: "https://claude.ai", tags: "assistant analysis documents" },
  { name: "Jasper", icon: "J", category: "Writing", description: "An AI-powered platform focused on marketing content and brand communication.", url: "https://www.jasper.ai", tags: "marketing copy content" },
  { name: "Grammarly", icon: "G", category: "Writing", description: "Writing assistance for clarity, grammar, tone and communication.", url: "https://www.grammarly.com", tags: "grammar editing proofreading" },
  { name: "Perplexity", icon: "P", category: "Research", description: "An answer engine for exploring questions and discovering cited web sources.", url: "https://www.perplexity.ai", tags: "search answers sources" },
  { name: "NotebookLM", icon: "N", category: "Research", description: "A research assistant that helps you explore and understand your own source materials.", url: "https://notebooklm.google.com", tags: "documents notes study" },
  { name: "Elicit", icon: "E", category: "Research", description: "A research tool designed to help explore academic papers and evidence.", url: "https://elicit.com", tags: "papers academic science" },
  { name: "Consensus", icon: "Co", category: "Research", description: "Explore research-backed answers using scientific publications.", url: "https://consensus.app", tags: "science studies evidence" },
  { name: "Canva", icon: "Ca", category: "Design", description: "A visual design platform for presentations, social graphics and creative projects.", url: "https://www.canva.com", tags: "graphics presentations templates" },
  { name: "Adobe Firefly", icon: "F", category: "Design", description: "Adobe's generative AI tools for creative image and design workflows.", url: "https://firefly.adobe.com", tags: "image generation creative" },
  { name: "Ideogram", icon: "I", category: "Design", description: "An AI image generation platform with a focus on visual creativity and text in images.", url: "https://ideogram.ai", tags: "image art generation" },
  { name: "Leonardo AI", icon: "L", category: "Design", description: "A creative AI platform for generating and editing visual assets.", url: "https://leonardo.ai", tags: "images assets art" },
  { name: "GitHub Copilot", icon: "GH", category: "Coding", description: "An AI coding assistant integrated into supported developer tools and workflows.", url: "https://github.com/features/copilot", tags: "programming code developer" },
  { name: "Cursor", icon: "Cu", category: "Coding", description: "An AI-focused code editor designed to assist software development.", url: "https://cursor.com", tags: "editor programming software" },
  { name: "Replit", icon: "R", category: "Coding", description: "An online development environment for building and deploying software projects.", url: "https://replit.com", tags: "coding apps development" },
  { name: "Codeium / Windsurf", icon: "W", category: "Coding", description: "AI-assisted development tools and coding workflows from Windsurf.", url: "https://windsurf.com", tags: "code editor developer" },
  { name: "Notion", icon: "No", category: "Productivity", description: "A workspace for notes, documents, projects and team knowledge.", url: "https://www.notion.com", tags: "workspace notes planning" },
  { name: "Zapier", icon: "Z", category: "Productivity", description: "A platform for connecting apps and automating repetitive workflows.", url: "https://zapier.com", tags: "automation integrations workflow" },
  { name: "ElevenLabs", icon: "11", category: "Audio & Video", description: "AI audio tools for text-to-speech, voice and sound-related workflows.", url: "https://elevenlabs.io", tags: "voice speech audio" },
  { name: "Runway", icon: "Ru", category: "Audio & Video", description: "Creative AI tools for video generation and editing workflows.", url: "https://runwayml.com", tags: "video editing generation" }
];


// Nexora resilient directory initialization
document.addEventListener("DOMContentLoaded", () => {
  try {
    const grid = document.getElementById("toolGrid");
    const searchInput = document.getElementById("searchInput");
    const filters = document.getElementById("filters");
    const resultCount = document.getElementById("resultCount");
    const emptyState = document.getElementById("emptyState");
    const resetButton = document.getElementById("resetSearch");

    const missing = [
      ["toolGrid", grid],
      ["searchInput", searchInput],
      ["filters", filters],
      ["resultCount", resultCount],
      ["emptyState", emptyState],
      ["resetSearch", resetButton]
    ].filter(item => !item[1]).map(item => item[0]);

    if (missing.length) {
      throw new Error("Missing HTML elements: " + missing.join(", "));
    }

    let activeCategory = "All";

    function renderTools() {
      const query = searchInput.value.trim().toLowerCase();

      const filtered = tools.filter(tool => {
        const categoryMatch =
          activeCategory === "All" || tool.category === activeCategory;
        const searchable =
          `${tool.name} ${tool.category} ${tool.description} ${tool.tags}`.toLowerCase();

        return categoryMatch && searchable.includes(query);
      });

      grid.innerHTML = filtered.map(tool => `
        <article class="tool-card">
          <div class="tool-card-top">
            <div class="tool-identity">
              <div class="tool-icon" aria-hidden="true">${tool.icon}</div>
              <div>
                <h3 class="tool-name">${tool.name}</h3>
                <div class="tool-category">${tool.category}</div>
              </div>
            </div>
            <span class="tool-card-tag">AI TOOL</span>
          </div>
          <p class="tool-description">${tool.description}</p>
          <a class="tool-link" href="${tool.url}"
             target="_blank" rel="noopener noreferrer">
            Visit official website <span>↗</span>
          </a>
        </article>
      `).join("");

      resultCount.textContent = `${filtered.length} of ${tools.length} tools`;
      emptyState.hidden = filtered.length !== 0;
      grid.hidden = false;
    }

    filters.addEventListener("click", event => {
      const button = event.target.closest("[data-category]");
      if (!button) return;

      activeCategory = button.dataset.category;

      filters.querySelectorAll(".filter-button").forEach(item => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });

      renderTools();
    });

    searchInput.addEventListener("input", renderTools);

    resetButton.addEventListener("click", () => {
      searchInput.value = "";
      activeCategory = "All";

      filters.querySelectorAll(".filter-button").forEach(button => {
        const selected = button.dataset.category === "All";
        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });

      renderTools();
    });

    renderTools();
    console.log("NEXORA READY:", tools.length, "tools loaded");
  } catch (error) {
    console.error("NEXORA INITIALIZATION ERROR:", error);

    const grid = document.getElementById("toolGrid");
    if (grid) {
      grid.hidden = false;
      grid.innerHTML = `
        <div class="loading-state">
          Nexora could not load the directory.
          Please refresh the page. Technical details are in the browser console.
        </div>`;
    }
  }
});
