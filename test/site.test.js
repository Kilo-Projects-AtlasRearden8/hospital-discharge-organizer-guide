import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), "utf8");
}

function exists(file) {
  return fs.existsSync(path.join(ROOT, file));
}

test("LICENSE exists with exact copyright line", () => {
  assert.ok(exists("LICENSE"), "LICENSE file missing");
  const license = read("LICENSE");
  assert.ok(
    license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE missing exact copyright line"
  );
});

test("README exists with Usage section and copy-paste commands", () => {
  assert.ok(exists("README.md"), "README.md missing");
  const readme = read("README.md");
  assert.ok(/^## Usage/m.test(readme), "README missing Usage section");
  assert.ok(
    /```[\s\S]*?```/s.test(readme),
    "README missing code block with copy-paste commands"
  );
  assert.ok(
    /Asdale Dynamics, LLC/.test(readme),
    "README missing Asdale Dynamics, LLC credit"
  );
});

test("manual markdown docs exist with working local links", () => {
  const docs = [
    "manual/getting-started.md",
    "manual/discharge-checklist.md",
    "manual/medications.md",
    "manual/appointments.md",
    "manual/warning-signs.md",
  ];
  docs.forEach((doc) => {
    assert.ok(exists(doc), `missing manual doc: ${doc}`);
    const content = read(doc);
    assert.ok(content.length > 0, `empty manual doc: ${doc}`);
    // local links should point to existing files
    const links = content.match(/\]\(([^)]+)\.md\)/g) || [];
    links.forEach((link) => {
      const target = path.join(path.dirname(doc), link.match(/\]\(([^)]+)\.md\)/)[1] + ".md");
      assert.ok(
        exists(target),
        `broken local link in ${doc}: ${target}`
      );
    });
  });
});

test("manual has 3+ docs totaling 3000+ words", () => {
  const docs = [
    "manual/getting-started.md",
    "manual/discharge-checklist.md",
    "manual/medications.md",
    "manual/appointments.md",
    "manual/warning-signs.md",
  ];
  let words = 0;
  docs.forEach((doc) => {
    const content = read(doc);
    words += content.split(/\s+/).filter((w) => w.length > 0).length;
  });
  assert.ok(docs.length >= 3, "need 3+ manual docs");
  assert.ok(words >= 3000, `manual has only ${words} words, need 3000+`);
});

test("manual markdown files contain education-only disclaimer", () => {
  const docs = [
    "manual/getting-started.md",
    "manual/discharge-checklist.md",
    "manual/medications.md",
    "manual/appointments.md",
    "manual/warning-signs.md",
  ];
  docs.forEach((doc) => {
    const content = read(doc);
    assert.ok(
      /not medical advice/i.test(content),
      `${doc} missing education-only disclaimer`
    );
    assert.ok(
      /Asdale Dynamics, LLC/.test(content),
      `${doc} missing Asdale Dynamics, LLC credit`
    );
  });
});

test("printable checklist exists with checkbox items", () => {
  assert.ok(
    exists("manual/discharge-checklist.md") || exists("site/checklist.html"),
    "printable checklist missing"
  );
  const checklist = read("site/checklist.html");
  assert.ok(
    /type="checkbox"/.test(checklist),
    "checklist.html missing checkbox inputs"
  );
  assert.ok(checklist.length > 0, "checklist.html is empty");
});

test("static HTML site pages exist", () => {
  const pages = [
    "site/index.html",
    "site/checklist.html",
    "site/medications.html",
    "site/appointments.html",
    "site/warning-signs.html",
    "site/getting-started.html",
    "site/style.css",
    "site/app.js",
  ];
  pages.forEach((page) => {
    assert.ok(exists(page), `missing site page: ${page}`);
  });
});

test("HTML internal links resolve to existing files", () => {
  const pages = fs
    .readdirSync(path.join(ROOT, "site"))
    .filter((f) => f.endsWith(".html"));
  pages.forEach((page) => {
    const full = path.join("site", page);
    const content = read(full);
    const links = content.match(/href="([^"]+)"/g) || [];
    links.forEach((link) => {
      const target = link.match(/href="([^"]+)"/)[1];
      if (target.startsWith("http") || target.startsWith("#")) return;
      const targetPath = path.join(ROOT, path.dirname(full), target);
      assert.ok(
        fs.existsSync(targetPath),
        `broken link in ${page}: ${target}`
      );
    });
  });
});

test("education-only disclaimer present on site pages", () => {
  const pages = [
    "site/index.html",
    "site/checklist.html",
    "site/medications.html",
    "site/appointments.html",
    "site/warning-signs.html",
    "site/getting-started.html",
  ];
  pages.forEach((page) => {
    const content = read(page);
    assert.ok(
      /not medical advice/i.test(content),
      `${page} missing education-only disclaimer`
    );
    assert.ok(
      /Asdale Dynamics, LLC/.test(content),
      `${page} missing Asdale Dynamics, LLC credit`
    );
  });
});

test("no stubs, TODOs, or placeholder content in code and guides", () => {
  const files = [
    "README.md",
    "LICENSE",
    "site/style.css",
    "site/app.js",
    "manual/getting-started.md",
    "manual/discharge-checklist.md",
    "manual/medications.md",
    "manual/appointments.md",
    "manual/warning-signs.md",
    "site/index.html",
    "site/checklist.html",
    "site/medications.html",
    "site/appointments.html",
    "site/warning-signs.html",
    "site/getting-started.html",
    "STATUS.md",
  ];
  files.forEach((file) => {
    const content = read(file);
    assert.ok(
      !/\bTODO\b|\bSTUB\b|Lorem ipsum/gi.test(content),
      `${file} contains stub/TODO/placeholder content`
    );
  });
});

test("site covers all four required tracking areas", () => {
  const areas = {
    "discharge instructions": ["discharge", "after-visit"],
    "follow-up appointments": ["appointment", "follow-up"],
    "new prescriptions": ["prescription", "medication", "medicine"],
    "warning signs": ["warning sign", "symptom"],
  };
  const pages = [
    "site/index.html",
    "site/checklist.html",
    "site/medications.html",
    "site/appointments.html",
    "site/warning-signs.html",
    "site/getting-started.html",
  ];
  let allContent = "";
  pages.forEach((page) => {
    allContent += " " + read(page).toLowerCase();
  });
  Object.entries(areas).forEach(([area, keywords]) => {
    const found = keywords.some((k) => allContent.includes(k.toLowerCase()));
    assert.ok(found, `site does not cover tracking area: ${area}`);
  });
});
