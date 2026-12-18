/* Hospital Discharge Organizer — site interactivity (offline, local-only) */
/* Stores tracker drafts in the browser's localStorage. No server, no network. */

(function () {
  const STORAGE_KEY = "hospital-discharge-organizer-drafts";

  function readDrafts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function writeDrafts(drafts) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
    } catch (e) {
      // localStorage may be unavailable in private browsing; ignore silently.
    }
  }

  function bindTracker(sectionKey) {
    const form = document.getElementById("tracker-" + sectionKey);
    if (!form) return;

    const inputs = form.querySelectorAll("input, textarea, select");
    const drafts = readDrafts();

    // Restore saved draft
    const saved = drafts[sectionKey];
    if (saved) {
      inputs.forEach(function (input) {
        if (saved[input.name] !== undefined) {
          input.value = saved[input.name];
        }
      });
    }

    // Save on every change
    form.addEventListener("input", function () {
      const snapshot = {};
      inputs.forEach(function (input) {
        snapshot[input.name] = input.value;
      });
      drafts[sectionKey] = snapshot;
      writeDrafts(drafts);
    });

    // Clear draft button
    const clearBtn = document.getElementById("clear-" + sectionKey);
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        inputs.forEach(function (input) {
          input.value = "";
        });
        delete drafts[sectionKey];
        writeDrafts(drafts);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    bindTracker("medications");
    bindTracker("appointments");

    const printBtn = document.getElementById("btn-print");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }
  });
})();
