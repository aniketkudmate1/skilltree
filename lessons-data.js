/* ==========================================================================
   SkillTree — Interactive Lesson Curriculum Data (29 Complete Lessons)
   Beginner-friendly explanations, code examples, common mistakes,
   sandboxed playground starters, real practice checks, and quizzes.
   ========================================================================== */

'use strict';

window.SKILLTREE_LESSONS = {
  /* ========================================================================
     HTML PATH (6 Lessons)
     ======================================================================== */

  'html-basics': {
    summary: 'HTML (HyperText Markup Language) is the skeleton of every webpage. It tells the browser what each piece of content is—a heading, a paragraph, a button, or an image.',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    concepts: [
      { title: 'Elements & Tags', text: 'Most HTML elements have an opening tag like <p>, content inside, and a closing tag like </p>.' },
      { title: 'Document Structure', text: 'Every webpage starts with <!DOCTYPE html>, followed by <html>, <head> (page info), and <body> (visible content).' },
      { title: 'Nesting Elements', text: 'Tags can live inside other tags, like a <strong> word inside a <p> paragraph. Close the inner tag first.' }
    ],
    examples: [
      {
        title: 'A Complete Starter Webpage',
        lang: 'html',
        code: `<!DOCTYPE html>
<html>
  <head>
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, Web!</h1>
    <p>This is my first <strong>HTML</strong> paragraph.</p>
  </body>
</html>`,
        explanation: '<!DOCTYPE html> tells the browser to use modern HTML5. The <head> holds the browser tab title, while everything inside <body> appears on screen. <strong> makes "HTML" bold and important.'
      },
      {
        title: 'Self-Closing Elements',
        lang: 'html',
        code: `<p>Line one<br>Line two</p>
<hr>`,
        explanation: 'A few tags like <br> (line break) and <hr> (horizontal divider) do not wrap text, so they do not need a closing tag.'
      }
    ],
    mistakes: [
      { wrong: '<p>Welcome to <strong>HTML</p></strong>', right: '<p>Welcome to <strong>HTML</strong></p>', reason: 'Tags must close in reverse order (last opened closes first).' },
      { wrong: '<h1>My Title<h1>', right: '<h1>My Title</h1>', reason: 'Forgetting the forward slash / in a closing tag can break the rest of the page layout.' }
    ],
    starter: {
      html: `<!-- Write your HTML inside the editor below -->\n<h2>Welcome</h2>\n<p>Replace or add tags to complete the challenge!</p>`,
      css: `body {\n  font-family: system-ui, sans-serif;\n  padding: 20px;\n  color: #0f172a;\n  background: #f8fafc;\n}\nh1 {\n  color: #0284c7;\n}`,
      js: `// No JavaScript needed for this HTML lesson!`
    },
    challenge: {
      title: 'Build Your First Heading & Paragraph',
      instructions: 'Create an <h1> heading containing the text "Hello World", a <p> paragraph introducing yourself (at least 5 characters), and make one word inside the paragraph bold using <strong>.',
      hint: 'Example: <h1>Hello World</h1> followed by <p>I am learning <strong>HTML</strong> today.</p>',
      checks: [
        {
          label: 'Include an <h1> element containing "Hello World"',
          hint: 'Add <h1>Hello World</h1> to the HTML panel.',
          test: ({ doc }) => {
            const h1 = doc.querySelector('h1');
            return Boolean(h1 && /hello\s+world/i.test(h1.textContent.trim()));
          }
        },
        {
          label: 'Include a <p> paragraph with at least 5 characters of text',
          hint: 'Write a short sentence inside <p>...</p>.',
          test: ({ doc }) => {
            return Array.from(doc.querySelectorAll('p')).some((p) => p.textContent.trim().length >= 5);
          }
        },
        {
          label: 'Use a <strong> tag inside your <p> paragraph',
          hint: 'Wrap one important word inside <p> with <strong>word</strong>.',
          test: ({ doc }) => Boolean(doc.querySelector('p strong') && doc.querySelector('p strong').textContent.trim().length > 0)
        }
      ]
    },
    quiz: [
      {
        question: 'What is the main job of HTML on a webpage?',
        options: ['Structure and describe the content', 'Store passwords in a database', 'Add smooth color gradients', 'Connect to Wi-Fi'],
        answer: 0,
        explanation: 'HTML defines the structure and meaning of content (headings, paragraphs, links, forms). CSS handles styling and JavaScript handles interactivity.'
      },
      {
        question: 'Which HTML section holds the content visible on the page?',
        options: ['<head>', '<body>', '<title>', '<meta>'],
        answer: 1,
        explanation: 'Everything users see on screen goes inside <body>. The <head> contains metadata like the tab title and stylesheet links.'
      },
      {
        question: 'Which snippet has properly nested tags?',
        options: ['<p><b>Hi</p></b>', '<p><b>Hi</b></p>', '<p><b>Hi<p><b>', '<b><p>Hi</b></p>'],
        answer: 1,
        explanation: 'Inner tags must close before outer tags. <b> closes before </p> in <p><b>Hi</b></p>.'
      },
      {
        question: 'Which tag does NOT require a closing tag?',
        options: ['<h1>', '<p>', '<br>', '<strong>'],
        answer: 2,
        explanation: '<br> is a void (self-closing) element that simply inserts a line break without wrapping content.'
      }
    ]
  },

  'html-headings': {
    summary: 'Headings organize a webpage like chapters in a book. HTML gives you six heading levels—<h1> (most important) down to <h6> (least important)—plus <p> for body text.',
    difficulty: 'Beginner',
    estimatedMinutes: 7,
    concepts: [
      { title: 'Heading Hierarchy', text: 'Use <h1> once for the main page title, <h2> for major sections, and <h3> for subsections inside an <h2>.' },
      { title: 'Meaning Over Size', text: 'Never pick <h4> just because you want smaller text—pick the logical level and resize it with CSS.' },
      { title: 'Readable Paragraphs', text: 'Browsers automatically add comfortable space around <p> tags. Use <em> for subtle emphasis and <strong> for strong importance.' }
    ],
    examples: [
      {
        title: 'Structured Mini-Article',
        lang: 'html',
        code: `<h1>Guide to Morning Coffee</h1>
<p>A simple routine makes mornings <em>much</em> better.</p>

<h2>Step 1: Grind Beans</h2>
<p>Freshly ground beans deliver <strong>richer</strong> flavor.</p>

<h3>Tip</h3>
<p>Use a medium grind for pour-over brewers.</p>`,
        explanation: 'The outline reads clearly: main title (h1), section (h2), subsection (h3), with short paragraphs under each.'
      }
    ],
    mistakes: [
      { wrong: '<h1>Title</h1>\n<h4>Subtitle</h4>', right: '<h1>Title</h1>\n<h2>Subtitle</h2>', reason: 'Skipping from h1 straight to h4 confuses screen readers and breaks document structure.' },
      { wrong: '<p>Big Title</p>', right: '<h1>Big Title</h1>', reason: 'A paragraph does not tell browsers or search engines that the text is a page title.' }
    ],
    starter: {
      html: `<!-- Create a structured article about your favorite hobby -->\n<p>Replace this with your headings and paragraphs.</p>`,
      css: `body {\n  font-family: system-ui, sans-serif;\n  padding: 20px;\n  color: #0f172a;\n  background: #f8fafc;\n  line-height: 1.6;\n}\nh1 { color: #0369a1; margin-bottom: 6px; }\nh2 { color: #334155; margin-top: 18px; }`,
      js: ``
    },
    challenge: {
      title: 'Create a Proper Heading Outline',
      instructions: 'Add exactly one <h1> heading containing "Hello World" (or your title), at least one <h2> section heading, two <p> paragraphs, and one <em> emphasized word.',
      hint: 'Use <h1>Hello World</h1>, a <p>, an <h2>Section</h2>, and a second <p> with <em>emphasized</em> text.',
      checks: [
        {
          label: 'Use exactly one <h1> heading with text',
          hint: 'A page should have exactly one main <h1> title.',
          test: ({ doc }) => doc.querySelectorAll('h1').length === 1 && doc.querySelector('h1').textContent.trim().length > 0
        },
        {
          label: 'Include at least one <h2> subheading',
          hint: 'Add <h2>Your Section</h2> below the main heading.',
          test: ({ doc }) => Array.from(doc.querySelectorAll('h2')).some((el) => el.textContent.trim().length > 0)
        },
        {
          label: 'Include at least two <p> paragraphs',
          hint: 'Add two separate <p>...</p> elements.',
          test: ({ doc }) => Array.from(doc.querySelectorAll('p')).filter((el) => el.textContent.trim().length > 0).length >= 2
        },
        {
          label: 'Include an <em> tag for emphasized text',
          hint: 'Wrap a word with <em>...</em> inside one of your paragraphs.',
          test: ({ doc }) => Boolean(doc.querySelector('em') && doc.querySelector('em').textContent.trim().length > 0)
        }
      ]
    },
    quiz: [
      {
        question: 'How many <h1> tags should a typical page have?',
        options: ['None', 'Exactly one main <h1>', 'At least five', 'One for every paragraph'],
        answer: 1,
        explanation: 'Using one main <h1> clearly communicates the primary topic of the page to users and assistive technologies.'
      },
      {
        question: 'Which heading level comes logically right below <h2>?',
        options: ['<h1>', '<h3>', '<h5>', '<h6>'],
        answer: 1,
        explanation: 'Headings step down one level at a time: h1 → h2 → h3 → h4.'
      },
      {
        question: 'What is the semantic meaning of the <em> tag?',
        options: ['Empty space', 'Embedded media', 'Stress emphasis (usually italic)', 'Email link'],
        answer: 2,
        explanation: '<em> indicates emphasized text, which browsers render in italics by default.'
      }
    ]
  },

  'html-links': {
    summary: 'Links connect the web together, and images bring pages to life. Both rely on HTML attributes—extra name="value" settings placed inside the opening tag.',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    concepts: [
      { title: 'Anchor Links <a>', text: 'The href attribute sets the destination URL: <a href="https://example.com">Visit</a>.' },
      { title: 'Safe New-Tab Links', text: 'When using target="_blank", always pair it with rel="noopener noreferrer" for security.' },
      { title: 'Images & Alt Text', text: '<img src="..." alt="Description"> embeds a picture. Good alt text helps screen-reader users and shows if the image fails to load.' }
    ],
    examples: [
      {
        title: 'External Link & Accessible Image',
        lang: 'html',
        code: `<a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">
  Read MDN Docs
</a>

<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='100'%3E%3Crect width='220' height='100' rx='12' fill='%2306b6d4'/%3E%3Ctext x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='sans-serif' font-size='18'%3ESkillTree%3C/text%3E%3C/svg%3E" alt="SkillTree cyan banner">`,
        explanation: 'Notice how attributes live inside the opening tag. The <img> tag is self-closing and uses alt to describe the picture clearly.'
      }
    ],
    mistakes: [
      { wrong: '<img src="cat.png">', right: '<img src="cat.png" alt="Orange cat sleeping on a sofa">', reason: 'Omitting alt leaves screen-reader users with no idea what the image shows.' },
      { wrong: '<a href="example.com">Site</a>', right: '<a href="https://example.com">Site</a>', reason: 'Without https://, the browser thinks example.com is a local file folder on your computer.' }
    ],
    starter: {
      html: `<h2>My Resources</h2>\n<!-- Add an <a> link and an <img> with alt text below -->\n`,
      css: `body {\n  font-family: system-ui, sans-serif;\n  padding: 20px;\n  background: #f8fafc;\n  color: #0f172a;\n}\na { color: #0284c7; font-weight: 600; }\nimg { display: block; margin-top: 14px; border-radius: 10px; max-width: 100%; }`,
      js: ``
    },
    challenge: {
      title: 'Create a Link & Accessible Image',
      instructions: 'Add an <a> link pointing to an https:// URL that opens in a new tab (target="_blank"), plus an <img> element with a non-empty src and descriptive alt text (at least 5 characters).',
      hint: 'You can use a data URI or https:// image URL for src, e.g. src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'180\' height=\'80\'%3E%3Crect width=\'180\' height=\'80\' fill=\'%233b82f6\'/%3E%3C/svg%3E".',
      checks: [
        {
          label: 'Include an <a> link with an https:// href',
          hint: 'Use <a href="https://example.com" target="_blank" rel="noopener noreferrer">...</a>.',
          test: ({ doc }) => Array.from(doc.querySelectorAll('a')).some((a) => /^https?:\/\//i.test(a.getAttribute('href') || ''))
        },
        {
          label: 'Set target="_blank" on the link',
          hint: 'Add target="_blank" so the external link opens in a new tab.',
          test: ({ doc }) => Boolean(doc.querySelector('a[target="_blank"]'))
        },
        {
          label: 'Add an <img> with non-empty src',
          hint: 'Include <img src="..." alt="...">.',
          test: ({ doc }) => Array.from(doc.querySelectorAll('img')).some((img) => (img.getAttribute('src') || '').trim().length > 0)
        },
        {
          label: 'Provide descriptive alt text (at least 5 characters)',
          hint: 'Describe the image inside alt="Blue sample banner".',
          test: ({ doc }) => Array.from(doc.querySelectorAll('img')).some((img) => (img.getAttribute('alt') || '').trim().length >= 5)
        }
      ]
    },
    quiz: [
      {
        question: 'Which attribute specifies where an <a> link navigates?',
        options: ['src', 'href', 'alt', 'link'],
        answer: 1,
        explanation: 'href (Hypertext Reference) holds the destination URL for an anchor <a> tag.'
      },
      {
        question: 'Why is the alt attribute important on <img> tags?',
        options: ['It makes images load twice as fast', 'It describes the image for screen readers and fallback display', 'It automatically compresses the file', 'It turns the image into a link'],
        answer: 1,
        explanation: 'alt text ensures accessibility for blind/low-vision users and displays when an image cannot load.'
      },
      {
        question: 'What happens if you omit https:// from an external URL like href="google.com"?',
        options: ['It still opens Google normally', 'The browser treats it as a relative path on the current site', 'HTML refuses to render the page', 'It opens in a new tab automatically'],
        answer: 1,
        explanation: 'Without a protocol (https://), browsers treat the value as a local relative file path.'
      }
    ]
  },

  'html-lists': {
    summary: 'Lists group related items cleanly, and tables organize data into rows and columns so information is easy to scan.',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    concepts: [
      { title: 'Unordered vs Ordered Lists', text: 'Use <ul> for bullets (no order needed) and <ol> for numbered steps. Every item goes inside <li>.' },
      { title: 'Table Anatomy', text: 'Tables use <table>, <thead> for header rows, <tbody> for data rows, <tr> for each row, <th> for header cells, and <td> for normal data cells.' },
      { title: 'Never Use Tables for Layout', text: 'Tables are for tabular data (like schedules or scores)—use Flexbox or CSS Grid for page layouts.' }
    ],
    examples: [
      {
        title: 'Goal List & Study Schedule Table',
        lang: 'html',
        code: `<ul>
  <li>Read lesson notes</li>
  <li>Run code example</li>
</ul>

<table>
  <thead>
    <tr>
      <th>Day</th>
      <th>Topic</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Monday</td>
      <td>HTML Lists</td>
    </tr>
  </tbody>
</table>`,
        explanation: '<th> cells render bold and centered by default and tell screen readers what each column means. <td> cells hold the actual values.'
      }
    ],
    mistakes: [
      { wrong: '<ul>\n  <p>Item 1</p>\n</ul>', right: '<ul>\n  <li>Item 1</li>\n</ul>', reason: 'Direct children of <ul> and <ol> should always be <li> list items.' },
      { wrong: '<tr><td>Day</td><td>Topic</td></tr>', right: '<thead><tr><th>Day</th><th>Topic</th></tr></thead>', reason: 'Column headers should use <th> inside <thead>, not plain <td> cells.' }
    ],
    starter: {
      html: `<h3>Daily Plan</h3>\n<!-- Add a <ul> with 3 <li> items and a <table> with <thead>, <th>, and <td> -->\n`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #f8fafc; color: #0f172a; }\ntable { width: 100%; border-collapse: collapse; margin-top: 14px; }\nth, td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }\nth { background: #e2e8f0; }`,
      js: ``
    },
    challenge: {
      title: 'Build a Checklist & Mini Table',
      instructions: 'Create a <ul> (or <ol>) list containing at least 3 <li> items, and a <table> containing at least 2 <th> header cells and 2 <td> data cells.',
      hint: 'Wrap your header row in <thead><tr><th>...</th><th>...</th></tr></thead> and data row in <tbody><tr><td>...</td><td>...</td></tr></tbody>.',
      checks: [
        {
          label: 'Include a <ul> or <ol> list with at least 3 <li> items',
          hint: 'Make sure every <li> has text inside it.',
          test: ({ doc }) => {
            const list = doc.querySelector('ul, ol');
            return Boolean(list && Array.from(list.querySelectorAll('li')).filter((li) => li.textContent.trim().length > 0).length >= 3);
          }
        },
        {
          label: 'Include a <table> with at least 2 <th> header cells',
          hint: 'Add column headers using <th>...</th>.',
          test: ({ doc }) => Array.from(doc.querySelectorAll('table th')).filter((th) => th.textContent.trim().length > 0).length >= 2
        },
        {
          label: 'Include at least 2 <td> data cells inside the table',
          hint: 'Add a data row with <td>...</td> values.',
          test: ({ doc }) => Array.from(doc.querySelectorAll('table td')).filter((td) => td.textContent.trim().length > 0).length >= 2
        }
      ]
    },
    quiz: [
      {
        question: 'Which tag creates a numbered list?',
        options: ['<ul>', '<ol>', '<nl>', '<list>'],
        answer: 1,
        explanation: '<ol> stands for Ordered List and numbers each <li> automatically.'
      },
      {
        question: 'What is the correct tag for a table header cell?',
        options: ['<td>', '<tr>', '<th>', '<head>'],
        answer: 2,
        explanation: '<th> marks a header cell so browsers and screen readers know it labels a column or row.'
      },
      {
        question: 'Which element must wrap each individual item in a <ul> or <ol>?',
        options: ['<item>', '<li>', '<p>', '<div>'],
        answer: 1,
        explanation: '<li> stands for List Item and is the required child tag for HTML lists.'
      }
    ]
  },

  'html-forms': {
    summary: 'Forms let users type text, pick options, check boxes, and submit data. Well-built forms pair every input with a clear <label> and use built-in HTML validation.',
    difficulty: 'Beginner',
    estimatedMinutes: 10,
    concepts: [
      { title: 'Label + Input Pairing', text: 'Set for="email" on <label> and id="email" on <input>. Clicking the label focuses the input and helps screen readers.' },
      { title: 'Input Types', text: 'Use type="email", type="password", type="number", type="checkbox", or <textarea> so browsers show helpful keyboards and checks.' },
      { title: 'Native Validation', text: 'Adding required prevents empty submissions automatically without writing JavaScript.' }
    ],
    examples: [
      {
        title: 'Signup Form Snippet',
        lang: 'html',
        code: `<form>
  <label for="user-email">Email Address</label>
  <input id="user-email" type="email" placeholder="you@example.com" required>
  <button type="submit">Join Now</button>
</form>`,
        explanation: 'Because the label has for="user-email" matching the input id, both mouse users and screen readers know exactly what the field expects.'
      }
    ],
    mistakes: [
      { wrong: '<input type="text" placeholder="Your Name">', right: '<label for="name">Your Name</label>\n<input id="name" type="text">', reason: 'Placeholders disappear while typing—never use placeholder as a replacement for a real <label>.' },
      { wrong: '<button>Click</button> (outside form)', right: '<form>...<button type="submit">Send</button></form>', reason: 'Inputs and submit buttons work together inside a <form> element.' }
    ],
    starter: {
      html: `<form>\n  <!-- Add a labeled email input (required) and a submit button -->\n</form>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #f8fafc; color: #0f172a; }\nform { display: grid; gap: 10px; max-width: 280px; }\nlabel { font-weight: 600; font-size: 14px; }\ninput { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 8px; }\nbutton { padding: 9px 14px; background: #2563eb; color: #fff; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; }`,
      js: `document.querySelector('form')?.addEventListener('submit', (e) => {\n  e.preventDefault();\n  console.log('Form validated and submitted!');\n});`
    },
    challenge: {
      title: 'Build an Accessible Contact Form',
      instructions: 'Inside a <form>, include a <label> linked to an <input type="email" required> (matching for & id attributes), plus a <button type="submit">.',
      hint: 'Example: <label for="email">Email</label><input id="email" type="email" required><button type="submit">Send</button>',
      checks: [
        {
          label: 'Contain an <input type="email"> inside a <form>',
          hint: 'Place <input id="email" type="email" required> inside <form>...</form>.',
          test: ({ doc }) => Boolean(doc.querySelector('form input[type="email"]'))
        },
        {
          label: 'Mark the email input as required',
          hint: 'Add the required attribute to your email input.',
          test: ({ doc }) => Boolean(doc.querySelector('form input[type="email"][required]'))
        },
        {
          label: 'Pair a <label for="..."> with the email input id',
          hint: 'Give the input an id (e.g. id="email") and give the label for="email".',
          test: ({ doc }) => {
            const input = doc.querySelector('form input[type="email"]');
            if (!input || !input.id) return false;
            return Boolean(doc.querySelector(`label[for="${CSS.escape ? input.id : input.id}"]`));
          }
        },
        {
          label: 'Include a <button type="submit"> inside the form',
          hint: 'Add <button type="submit">Submit</button> inside your <form>.',
          test: ({ doc }) => Boolean(doc.querySelector('form button[type="submit"]'))
        }
      ]
    },
    quiz: [
      {
        question: 'How do you properly connect a <label> to an <input>?',
        options: ['Give them the same class name', 'Match the label for attribute to the input id attribute', 'Put the input inside a <p> tag', 'Use identical placeholder text'],
        answer: 1,
        explanation: 'label[for="x"] binds explicitly to input[id="x"], improving click targets and accessibility.'
      },
      {
        question: 'Which attribute prevents a form from submitting an empty field?',
        options: ['mandatory', 'needed', 'required', 'check'],
        answer: 2,
        explanation: 'HTML5 uses the boolean attribute required for native empty-field validation.'
      },
      {
        question: 'Why should you NOT rely on placeholder text instead of a <label>?',
        options: ['Placeholders disappear once the user starts typing', 'Placeholders break CSS Flexbox', 'Placeholders only work in dark mode', 'Browsers ignore placeholders completely'],
        answer: 0,
        explanation: 'Once a user types, the placeholder vanishes, making it harder to remember what the field is asking for.'
      }
    ]
  },

  'html-semantic': {
    summary: 'Semantic HTML uses meaningful landmark tags like <header>, <nav>, <main>, <article>, and <footer> instead of generic <div> boxes everywhere.',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    concepts: [
      { title: 'Why Semantics Matter', text: 'Semantic tags describe the role of each section. Screen readers let users jump straight to <nav> or <main>, and search engines understand your page better.' },
      { title: 'Key Landmark Tags', text: '<header> (top bar/intro), <nav> (menu links), <main> (unique primary content), <article> (self-contained post/card), and <footer> (bottom info).' },
      { title: 'No More Div Soup', text: 'Use <div> only when you purely need a styling wrapper with no special meaning.' }
    ],
    examples: [
      {
        title: 'Semantic Page Skeleton',
        lang: 'html',
        code: `<header>
  <h1>Dev Notes</h1>
  <nav>
    <a href="#home">Home</a>
    <a href="#posts">Posts</a>
  </nav>
</header>
<main>
  <article>
    <h2>Why Learn HTML First?</h2>
    <p>Strong fundamentals make CSS and JS effortless.</p>
  </article>
</main>
<footer>
  <p>Built with Semantic HTML</p>
</footer>`,
        explanation: 'Anyone reading this code—human or browser—immediately sees the header, navigation, main article, and footer.'
      }
    ],
    mistakes: [
      { wrong: '<div class="header">...</div>\n<div class="footer">...</div>', right: '<header>...</header>\n<footer>...</footer>', reason: 'A class name only helps CSS; browsers and screen readers only recognize real semantic tags.' },
      { wrong: '<main>...</main>\n<main>...</main>', right: '<main>...</main>', reason: 'Each webpage should only have one visible <main> landmark.' }
    ],
    starter: {
      html: `<!-- Refactor this generic div layout into semantic HTML! -->\n<div>\n  <h1>My Blog</h1>\n  <a href="#about">About</a>\n</div>\n<div>\n  <h2>First Post</h2>\n  <p>Semantic tags make pages clear and accessible.</p>\n</div>\n<div>\n  <p>Footer note</p>\n</div>`,
      css: `body { font-family: system-ui, sans-serif; padding: 16px; background: #f8fafc; color: #0f172a; }\nheader, main, footer { padding: 12px; border-radius: 8px; margin-bottom: 10px; border: 1px solid #cbd5e1; background: #fff; }\nnav a { margin-right: 12px; color: #0284c7; }`,
      js: ``
    },
    challenge: {
      title: 'Refactor Div Soup Into Semantic Landmarks',
      instructions: 'Build a page layout using <header>, a <nav> containing at least one link, a single <main> containing an <article>, and a <footer>.',
      hint: 'Wrap the top heading in <header>, links in <nav>, post content in <main><article>...</article></main>, and bottom text in <footer>.',
      checks: [
        { label: 'Include a <header> landmark', hint: 'Add <header>...</header> at the top.', test: ({ doc }) => Boolean(doc.querySelector('header')) },
        { label: 'Include a <nav> landmark with an <a> link', hint: 'Place an <a href="..."> inside <nav>...</nav>.', test: ({ doc }) => Boolean(doc.querySelector('nav a')) },
        { label: 'Include exactly one <main> with an <article> inside', hint: 'Wrap an <article> inside a single <main> element.', test: ({ doc }) => doc.querySelectorAll('main').length === 1 && Boolean(doc.querySelector('main article')) },
        { label: 'Include a <footer> landmark', hint: 'Add <footer>...</footer> at the bottom.', test: ({ doc }) => Boolean(doc.querySelector('footer')) }
      ]
    },
    quiz: [
      {
        question: 'Which tag is best for the main navigation menu?',
        options: ['<menu-bar>', '<nav>', '<main>', '<aside>'],
        answer: 1,
        explanation: '<nav> identifies the major navigation links for browsers and screen readers.'
      },
      {
        question: 'When should you use a plain <div>?',
        options: ['For every heading', 'Only as a generic layout/styling wrapper with no semantic role', 'Instead of <button>', 'For page footers'],
        answer: 1,
        explanation: 'Prefer semantic tags first; use <div> purely for visual grouping or styling hooks.'
      },
      {
        question: 'Which tag represents a self-contained piece of content like a blog post?',
        options: ['<article>', '<span>', '<br>', '<nav>'],
        answer: 0,
        explanation: '<article> represents independent content that makes sense on its own.'
      }
    ]
  },

  /* ========================================================================
     CSS PATH (8 Lessons)
     ======================================================================== */

  'css-basics': {
    summary: 'CSS (Cascading Style Sheets) controls how your HTML looks—colors, spacing, fonts, and layouts. Every CSS rule selects an element and sets property: value pairs.',
    difficulty: 'Beginner',
    estimatedMinutes: 7,
    concepts: [
      { title: 'Rule Anatomy', text: 'A rule looks like h1 { color: #06b6d4; }. Here h1 is the selector, color is the property, and #06b6d4 is the value.' },
      { title: 'Semicolons & Braces', text: 'Wrap declarations inside { } curly braces and end every declaration with a ; semicolon.' },
      { title: 'The Cascade', text: 'CSS reads top to bottom—if two identical selectors set color, the later rule wins.' }
    ],
    examples: [
      {
        title: 'Styling Headings & Paragraphs',
        lang: 'css',
        code: `body {
  background: #0f172a;
  color: #f8fafc;
}

h1 {
  color: #38bdf8;
}`,
        explanation: 'The first rule paints the whole page dark navy with light text. The second rule overrides just the <h1> color to sky blue.'
      }
    ],
    mistakes: [
      { wrong: 'h1 { color: blue font-size: 32px; }', right: 'h1 { color: blue; font-size: 32px; }', reason: 'Missing the semicolon between declarations breaks both lines.' },
      { wrong: 'h1 { colour: blue; }', right: 'h1 { color: blue; }', reason: 'CSS always uses American English spelling (color, center, background-color).' }
    ],
    starter: {
      html: `<h1>Hello CSS!</h1>\n<p>Style me using the CSS editor tab.</p>`,
      css: `body {\n  font-family: system-ui, sans-serif;\n  padding: 24px;\n}\n/* Style h1 color and p font-size below */\n`,
      js: ``
    },
    challenge: {
      title: 'Apply Your First CSS Styles',
      instructions: 'In the CSS panel, style body with a background (or background-color), style h1 with a color property, and style p with a font-size property.',
      hint: 'Switch to the CSS tab and add rules like body { background: #0f172a; color: white; }, h1 { color: #38bdf8; }, and p { font-size: 18px; }.',
      checks: [
        { label: 'Set background or background-color on body', hint: 'Example: body { background: #0f172a; }', test: ({ cssClean }) => /body\s*\{[^}]*background(?:-color)?\s*:/i.test(cssClean) },
        { label: 'Set color on h1', hint: 'Example: h1 { color: #06b6d4; }', test: ({ cssClean }) => /h1\s*\{[^}]*(?:^|[;\s{])color\s*:/i.test(cssClean) },
        { label: 'Set font-size on p', hint: 'Example: p { font-size: 18px; }', test: ({ cssClean }) => /p\s*\{[^}]*font-size\s*:/i.test(cssClean) }
      ]
    },
    quiz: [
      {
        question: 'In `p { color: cyan; }`, what is `color`?',
        options: ['Selector', 'Property', 'Value', 'Element'],
        answer: 1,
        explanation: 'p is the selector, color is the property, and cyan is the value.'
      },
      {
        question: 'What happens if the same selector sets `color: red;` and later `color: green;`?',
        options: ['Text turns yellow', 'Green wins because CSS cascades top to bottom', 'Red wins always', 'The browser throws an error'],
        answer: 1,
        explanation: 'With equal specificity, the rule declared later in the stylesheet takes effect.'
      },
      {
        question: 'Which spelling is valid in CSS?',
        options: ['colour: blue;', 'background-colour: black;', 'color: blue;', 'text-align: centre;'],
        answer: 2,
        explanation: 'CSS standard properties and keywords use US English spelling.'
      }
    ]
  },

  'css-selectors': {
    summary: 'Selectors tell CSS exactly which HTML elements to style—by tag name, reusable .class, unique #id, or interactive state like :hover.',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    concepts: [
      { title: 'Class Selectors (.name)', text: 'Classes can be reused on many elements. Target class="card" with .card { ... }.' },
      { title: 'ID Selectors (#name)', text: 'IDs are unique to one element. Target id="hero" with #hero { ... }. Prefer classes for everyday styling.' },
      { title: 'Pseudo-classes (:hover)', text: 'Style elements based on user interaction—like button:hover when the mouse moves over a button.' }
    ],
    examples: [
      {
        title: 'Class & Hover Rule',
        lang: 'css',
        code: `.action-btn {
  background: #3b82f6;
  color: white;
}

.action-btn:hover {
  background: #2563eb;
}`,
        explanation: 'The dot (.) matches every element with class="action-btn". Adding :hover changes the background color whenever the pointer hovers over it.'
      }
    ],
    mistakes: [
      { wrong: 'card { padding: 16px; }', right: '.card { padding: 16px; }', reason: 'Without the leading dot, CSS looks for a <card> HTML tag instead of class="card".' },
      { wrong: '.btn :hover { ... }', right: '.btn:hover { ... }', reason: 'A space before :hover targets hovered children inside .btn instead of .btn itself.' }
    ],
    starter: {
      html: `<div class="card">\n  <h2 id="title">Select Me</h2>\n  <button class="btn">Hover Me</button>\n</div>`,
      css: `body { font-family: system-ui, sans-serif; padding: 24px; background: #f8fafc; }\n/* Style .card, #title, and .btn:hover below */\n`,
      js: ``
    },
    challenge: {
      title: 'Target Elements With Class, ID & Hover',
      instructions: 'In CSS, write rules for: (1) a .card class selector, (2) a #title ID selector, and (3) a .btn:hover pseudo-class selector.',
      hint: 'Remember: dot (.) for class, hash (#) for id, and no space before :hover.',
      checks: [
        { label: 'Style the .card class selector', hint: 'Add .card { padding: 16px; background: white; border-radius: 10px; }', test: ({ cssClean }) => /\.card\s*\{[^}]+\}/.test(cssClean) },
        { label: 'Style the #title ID selector', hint: 'Add #title { color: #0284c7; }', test: ({ cssClean }) => /#title\s*\{[^}]+\}/.test(cssClean) },
        { label: 'Style the .btn:hover state (no space before :hover)', hint: 'Add .btn:hover { background: #1d4ed8; color: white; }', test: ({ cssClean }) => /\.btn:hover\s*\{[^}]+\}/.test(cssClean) }
      ]
    },
    quiz: [
      {
        question: 'Which symbol targets a class attribute in CSS?',
        options: ['#', '.', '@', '*'],
        answer: 1,
        explanation: 'A dot (.) matches class names; a hash (#) matches IDs.'
      },
      {
        question: 'Which selector has the HIGHEST specificity?',
        options: ['p', '.card', '#header', 'div p'],
        answer: 2,
        explanation: 'ID selectors (#header) outweigh class selectors (.card) and element selectors (p).'
      },
      {
        question: 'What does `a:hover` style?',
        options: ['Every link on page load', 'A link while the mouse pointer is over it', 'Only visited links', 'Only the first link'],
        answer: 1,
        explanation: 'The :hover pseudo-class activates when the user hovers a pointer over the element.'
      }
    ]
  },

  'css-typography': {
    summary: 'Good colors and typography turn plain pages into polished products. CSS custom properties (variables) keep your palette consistent and easy to update.',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    concepts: [
      { title: 'CSS Variables', text: 'Define reusable colors in :root { --brand: #06b6d4; } and reuse them anywhere with var(--brand).' },
      { title: 'Readable Type', text: 'Use line-height: 1.5 to 1.7 for body text and keep strong contrast between text and background.' },
      { title: 'Color Formats', text: 'CSS supports names (white), HEX (#06b6d4), RGB (rgb(6,182,212)), and HSL.' }
    ],
    examples: [
      {
        title: 'Palette With :root Variables',
        lang: 'css',
        code: `:root {
  --bg: #0f172a;
  --accent: #38bdf8;
}

body {
  background: var(--bg);
  color: #f8fafc;
  line-height: 1.6;
}

h1 {
  color: var(--accent);
}`,
        explanation: 'Changing --accent in one place automatically updates every element that uses var(--accent).'
      }
    ],
    mistakes: [
      { wrong: ':root { brand: #06b6d4; }', right: ':root { --brand: #06b6d4; }', reason: 'CSS custom properties must always start with two hyphens (--).' },
      { wrong: 'h1 { color: --brand; }', right: 'h1 { color: var(--brand); }', reason: 'You must wrap variable names in var(...) when reading their value.' }
    ],
    starter: {
      html: `<h1>Typography & Color</h1>\n<p>Clean spacing and strong contrast make reading effortless on any screen.</p>`,
      css: `:root {\n  /* Define a --accent variable here */\n}\nbody {\n  font-family: system-ui, sans-serif;\n  padding: 24px;\n}\n`,
      js: ``
    },
    challenge: {
      title: 'Build a Reusable Color Variable Theme',
      instructions: 'Define a CSS variable starting with -- inside :root, use it via var(--...) on h1, and set line-height on p (or body).',
      hint: 'Try :root { --accent: #8b5cf6; } h1 { color: var(--accent); } p { line-height: 1.6; }',
      checks: [
        { label: 'Define a CSS custom property (--name) in :root', hint: 'Add --accent: #06b6d4; inside :root { ... }.', test: ({ cssClean }) => /:root\s*\{[^}]*--[a-z0-9-]+\s*:/i.test(cssClean) },
        { label: 'Apply the variable using var(--...)', hint: 'Set color: var(--accent); on h1 or another rule.', test: ({ cssClean }) => /var\(\s*--[a-z0-9-]+\s*\)/i.test(cssClean) },
        { label: 'Set line-height for comfortable reading', hint: 'Add line-height: 1.6; to body or p.', test: ({ cssClean }) => /line-height\s*:\s*[^;]+/i.test(cssClean) }
      ]
    },
    quiz: [
      {
        question: 'How do you read a CSS variable named `--primary`?',
        options: ['$primary', '@primary', 'var(--primary)', 'get(--primary)'],
        answer: 2,
        explanation: 'CSS reads custom properties using the var() function.'
      },
      {
        question: 'Which `line-height` range is generally easiest to read for body paragraphs?',
        options: ['0.6 to 0.8', '1.0', '1.5 to 1.7', '4.0'],
        answer: 2,
        explanation: 'A line-height around 1.5–1.7 gives lines enough breathing room without drifting too far apart.'
      },
      {
        question: 'Where are global CSS variables normally declared?',
        options: ['Inside :root', 'Inside <title>', 'Inside a <p> tag', 'Inside HTML comments'],
        answer: 0,
        explanation: ':root matches the top-level document element, making its variables available everywhere.'
      }
    ]
  },

  'css-box-model': {
    summary: 'Every HTML element is a rectangular box made of four layers from inside out: content, padding, border, and margin.',
    difficulty: 'Beginner',
    estimatedMinutes: 9,
    concepts: [
      { title: 'Padding vs Margin', text: 'Padding is space INSIDE the border (around text). Margin is space OUTSIDE the border (between boxes).' },
      { title: 'Borders & Radius', text: 'border: 2px solid #06b6d4 draws an outline; border-radius: 12px rounds its corners.' },
      { title: 'box-sizing: border-box', text: 'Without border-box, padding adds to your declared width! Always use box-sizing: border-box; for predictable sizes.' }
    ],
    examples: [
      {
        title: 'Clean Card Using the Box Model',
        lang: 'css',
        code: `* {
  box-sizing: border-box;
}

.box {
  width: 240px;
  padding: 20px;
  border: 2px solid #06b6d4;
  margin: 16px;
  border-radius: 12px;
}`,
        explanation: 'With border-box, the total box width stays exactly 240px even after adding 20px padding and a 2px border.'
      }
    ],
    mistakes: [
      { wrong: 'width: 300px; padding: 20px; (default content-box)', right: 'box-sizing: border-box; width: 300px; padding: 20px;', reason: 'content-box actually makes the box 340px wide, often breaking layouts.' },
      { wrong: 'margin: 20px; (expecting background color inside gap)', right: 'padding: 20px;', reason: 'Margin is transparent outside space; padding expands the background area inside the border.' }
    ],
    starter: {
      html: `<div class="box">Box Model Card</div>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #f8fafc; }\n.box {\n  background: #e0f2fe;\n  /* Add box-sizing, padding, border, and margin */\n}\n`,
      js: ``
    },
    challenge: {
      title: 'Style a Predictable Box Model Card',
      instructions: 'Add box-sizing: border-box; and give .box a padding, a border, a margin, and rounded corners with border-radius.',
      hint: 'Add box-sizing: border-box; padding: 20px; border: 2px solid #0284c7; margin: 16px; border-radius: 12px;',
      checks: [
        { label: 'Use box-sizing: border-box', hint: 'Add box-sizing: border-box; on * or .box.', test: ({ cssClean }) => /box-sizing\s*:\s*border-box/i.test(cssClean) },
        { label: 'Set padding inside .box', hint: 'Add padding: 20px; inside .box { ... }.', test: ({ cssClean }) => /\.box\s*\{[^}]*padding\s*:/i.test(cssClean) },
        { label: 'Add a border to .box', hint: 'Add border: 2px solid #0284c7; inside .box { ... }.', test: ({ cssClean }) => /\.box\s*\{[^}]*border\s*:/i.test(cssClean) },
        { label: 'Set margin and border-radius on .box', hint: 'Add margin: 16px; and border-radius: 12px; inside .box { ... }.', test: ({ cssClean }) => /\.box\s*\{[^}]*margin\s*:/i.test(cssClean) && /\.box\s*\{[^}]*border-radius\s*:/i.test(cssClean) }
      ]
    },
    quiz: [
      {
        question: 'Which layer sits BETWEEN the content and the border?',
        options: ['Margin', 'Padding', 'Outline', 'Width'],
        answer: 1,
        explanation: 'Order from inside out: Content → Padding → Border → Margin.'
      },
      {
        question: 'What does `box-sizing: border-box;` do?',
        options: ['Removes all borders', 'Includes padding and border inside the element width/height', 'Doubles margin space', 'Centers the box'],
        answer: 1,
        explanation: 'border-box prevents padding and borders from unexpectedly expanding an element past its set width.'
      },
      {
        question: 'Which property pushes two sibling cards farther apart?',
        options: ['padding', 'margin', 'color', 'font-size'],
        answer: 1,
        explanation: 'margin creates outer spacing between separate boxes.'
      }
    ]
  },

  'css-flexbox': {
    summary: 'Flexbox arranges items along one row or column with effortless alignment and even gaps—perfect for navbars, toolbars, and centering.',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    concepts: [
      { title: 'Flex Container', text: 'Set display: flex; on the parent element to turn its direct children into flexible items.' },
      { title: 'Main vs Cross Axis', text: 'In a row, justify-content aligns left-to-right (horizontal) and align-items aligns top-to-bottom (vertical).' },
      { title: 'Gap', text: 'gap: 12px; adds clean spacing strictly between items without messy outer margins.' }
    ],
    examples: [
      {
        title: 'Centered Navbar Row',
        lang: 'css',
        code: `.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}`,
        explanation: 'space-between pushes items evenly across the row, align-items: center lines them up vertically, and gap guarantees breathing room.'
      }
    ],
    mistakes: [
      { wrong: '.item { display: flex; justify-content: center; }', right: '.parent { display: flex; justify-content: center; }', reason: 'Flexbox properties belong on the PARENT container, not on the child item itself.' },
      { wrong: 'justify-content: center; (without display: flex)', right: 'display: flex; justify-content: center;', reason: 'justify-content does nothing on a normal block element.' }
    ],
    starter: {
      html: `<div class="row">\n  <div class="box">A</div>\n  <div class="box">B</div>\n  <div class="box">C</div>\n</div>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #f8fafc; }\n.row {\n  background: #e2e8f0;\n  padding: 16px;\n  border-radius: 12px;\n  /* Make this a flex container! */\n}\n.box { background: #2563eb; color: white; padding: 14px 20px; border-radius: 8px; font-weight: 700; }`,
      js: ``
    },
    challenge: {
      title: 'Align Boxes With Flexbox',
      instructions: 'Turn .row into a Flexbox container using display: flex;, center items vertically with align-items: center;, distribute them horizontally using justify-content, and add a gap.',
      hint: 'Inside .row { ... }, add display: flex; justify-content: center; align-items: center; gap: 16px;',
      checks: [
        { label: 'Set display: flex on .row', hint: 'Add display: flex; inside .row { ... }.', test: ({ cssClean }) => /\.row\s*\{[^}]*display\s*:\s*flex/i.test(cssClean) },
        { label: 'Set justify-content on .row', hint: 'Try justify-content: center; or space-between;', test: ({ cssClean }) => /\.row\s*\{[^}]*justify-content\s*:/i.test(cssClean) },
        { label: 'Set align-items on .row', hint: 'Add align-items: center;', test: ({ cssClean }) => /\.row\s*\{[^}]*align-items\s*:/i.test(cssClean) },
        { label: 'Set gap between flex items', hint: 'Add gap: 16px;', test: ({ cssClean }) => /\.row\s*\{[^}]*gap\s*:/i.test(cssClean) }
      ]
    },
    quiz: [
      {
        question: 'Where do you put `display: flex;`?',
        options: ['On every child element', 'On the parent container', 'On the HTML <title>', 'Inside :hover only'],
        answer: 1,
        explanation: 'Making the parent a flex container controls the layout of its direct children.'
      },
      {
        question: 'In the default row direction, which property aligns items horizontally?',
        options: ['align-items', 'justify-content', 'vertical-align', 'float'],
        answer: 1,
        explanation: 'justify-content aligns items along the main axis (horizontal for rows).'
      },
      {
        question: 'Which property adds consistent space BETWEEN flex items only?',
        options: ['gap', 'padding', 'border', 'text-indent'],
        answer: 0,
        explanation: 'gap inserts space solely between adjacent flex or grid items.'
      }
    ]
  },

  'css-grid': {
    summary: 'CSS Grid builds full two-dimensional layouts—rows AND columns at the same time—ideal for dashboards, galleries, and multi-column cards.',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    concepts: [
      { title: 'Grid Columns', text: 'grid-template-columns: repeat(3, 1fr); creates 3 equal flexible columns using the fraction (fr) unit.' },
      { title: 'Auto-Responsive Grids', text: 'repeat(auto-fit, minmax(160px, 1fr)) lets cards wrap automatically with zero media queries!' },
      { title: 'Uniform Gaps', text: 'gap: 16px; spaces both rows and columns evenly.' }
    ],
    examples: [
      {
        title: '3-Column Card Grid',
        lang: 'css',
        code: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}`,
        explanation: '1fr means "one equal share of remaining space". Three 1fr columns always split the container cleanly into thirds.'
      }
    ],
    mistakes: [
      { wrong: 'grid-template-columns: 33% 33% 33%; gap: 16px;', right: 'grid-template-columns: repeat(3, 1fr); gap: 16px;', reason: 'Percentages do not subtract the gap, causing overflow; fr units automatically share remaining space.' }
    ],
    starter: {
      html: `<div class="grid">\n  <div class="tile">1</div>\n  <div class="tile">2</div>\n  <div class="tile">3</div>\n  <div class="tile">4</div>\n</div>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #f8fafc; }\n.grid {\n  /* Convert to a 2-column (or responsive) CSS Grid */\n}\n.tile { background: #6366f1; color: white; padding: 22px; border-radius: 10px; font-weight: 700; text-align: center; }`,
      js: ``
    },
    challenge: {
      title: 'Build a Multi-Column CSS Grid',
      instructions: 'Turn .grid into a grid container (display: grid;), define at least 2 columns using grid-template-columns (try repeat() or fr units), and add a gap.',
      hint: 'Add display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; inside .grid { ... }.',
      checks: [
        { label: 'Set display: grid on .grid', hint: 'Add display: grid; inside .grid { ... }.', test: ({ cssClean }) => /\.grid\s*\{[^}]*display\s*:\s*grid/i.test(cssClean) },
        { label: 'Define grid-template-columns', hint: 'Example: grid-template-columns: repeat(2, 1fr);', test: ({ cssClean }) => /\.grid\s*\{[^}]*grid-template-columns\s*:/i.test(cssClean) },
        { label: 'Add gap between tiles', hint: 'Add gap: 14px; inside .grid { ... }.', test: ({ cssClean }) => /\.grid\s*\{[^}]*gap\s*:/i.test(cssClean) }
      ]
    },
    quiz: [
      {
        question: 'What does the `fr` unit mean in CSS Grid?',
        options: ['Frames per second', 'A fractional share of available free space', 'Fixed resolution pixels', 'Font ratio'],
        answer: 1,
        explanation: '1fr divides remaining space (after subtracting gaps and fixed tracks) proportionally.'
      },
      {
        question: 'When is CSS Grid usually a better fit than Flexbox?',
        options: ['When styling a single bold word', 'When laying out both rows AND columns together', 'When changing text color', 'When embedding a video'],
        answer: 1,
        explanation: 'Grid excels at two-dimensional layouts; Flexbox is ideal for single-row or single-column alignment.'
      },
      {
        question: 'What does `repeat(3, 1fr)` produce?',
        options: ['3 equal-width columns', '3 rows of 1px height', '3 identical fonts', '1 column repeated 3 times vertically'],
        answer: 0,
        explanation: 'It is shorthand for `1fr 1fr 1fr`—three equal columns.'
      }
    ]
  },

  'css-responsive': {
    summary: 'Responsive design ensures your website looks crisp on phones, tablets, and desktops by using fluid sizes and @media query breakpoints.',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    concepts: [
      { title: 'Fluid Widths', text: 'Use max-width: 100% and relative units (%, rem, fr) so elements shrink smoothly instead of overflowing.' },
      { title: 'Media Queries', text: '@media (max-width: 600px) { ... } applies CSS rules only when the screen is 600px wide or narrower.' },
      { title: 'Mobile-Friendly Stacking', text: 'Switch multi-column grids or flex rows to a single column on small screens.' }
    ],
    examples: [
      {
        title: 'Stacking Columns on Mobile',
        lang: 'css',
        code: `.layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

@media (max-width: 600px) {
  .layout {
    grid-template-columns: 1fr;
  }
}`,
        explanation: 'Desktop screens show two columns side by side. Below 600px wide, the media query switches to one clean column.'
      }
    ],
    mistakes: [
      { wrong: '.container { width: 1200px; }', right: '.container { width: 100%; max-width: 1200px; }', reason: 'A fixed pixel width forces horizontal scrolling on laptops and phones.' }
    ],
    starter: {
      html: `<div class="layout">\n  <div class="panel">Sidebar</div>\n  <div class="panel">Main Content</div>\n</div>`,
      css: `body { font-family: system-ui, sans-serif; padding: 16px; background: #f8fafc; }\n.layout {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n.panel { background: #0f172a; color: white; padding: 18px; border-radius: 10px; }\n/* Add an @media (max-width: ...) rule below */\n`,
      js: ``
    },
    challenge: {
      title: 'Add a Mobile Breakpoint Media Query',
      instructions: 'Add an @media (max-width: ...) rule that changes .layout to a single column (grid-template-columns: 1fr; or flex-direction: column;), and use max-width on a fluid element.',
      hint: 'Add @media (max-width: 600px) { .layout { grid-template-columns: 1fr; } } and img, .layout { max-width: 100%; }.',
      checks: [
        { label: 'Include an @media query with max-width', hint: 'Write @media (max-width: 600px) { ... }.', test: ({ cssClean }) => /@media\s*\([^)]*max-width\s*:\s*\d+/i.test(cssClean) },
        { label: 'Stack .layout into one column inside @media', hint: 'Set grid-template-columns: 1fr; or flex-direction: column; for .layout.', test: ({ cssClean }) => /@media[\s\S]*?(?:grid-template-columns\s*:\s*1fr|flex-direction\s*:\s*column)/i.test(cssClean) },
        { label: 'Use a fluid max-width rule', hint: 'Add max-width: 100%; on .layout or a container.', test: ({ cssClean }) => /max-width\s*:\s*\d+(?:%|px|rem)/i.test(cssClean) }
      ]
    },
    quiz: [
      {
        question: 'When does `@media (max-width: 600px)` apply?',
        options: ['Only on screens wider than 600px', 'On screens 600px wide or narrower', 'Only when printing', 'Only on dark mode'],
        answer: 1,
        explanation: 'max-width: 600px targets viewports up to and including 600px wide.'
      },
      {
        question: 'Why is `max-width: 100%` better than `width: 900px` for cards?',
        options: ['It prevents horizontal overflow on smaller screens', 'It makes fonts bold', 'It adds shadows automatically', 'It works only on Safari'],
        answer: 0,
        explanation: 'max-width lets the element fill wide screens up to a cap while shrinking cleanly on narrow screens.'
      },
      {
        question: 'What is the purpose of `<meta name="viewport" content="width=device-width, initial-scale=1.0">`?',
        options: ['Loads Google Fonts', 'Tells mobile browsers to match CSS width to the device screen width', 'Blocks JavaScript errors', 'Enables LocalStorage'],
        answer: 1,
        explanation: 'Without the viewport meta tag, mobile browsers zoom out to pretend the screen is desktop-sized.'
      }
    ]
  },

  'css-animations': {
    summary: 'Subtle transitions and @keyframes animations give interfaces tactile feedback—making hovers feel alive and state changes smooth.',
    difficulty: 'Intermediate',
    estimatedMinutes: 9,
    concepts: [
      { title: 'Transitions', text: 'transition: transform 200ms ease; smoothly animates changes between states like normal and :hover.' },
      { title: '@keyframes', text: 'Define custom multi-step motion with @keyframes and attach it via animation: pulse 2s infinite;.' },
      { title: 'Smooth Performance', text: 'Prefer animating transform and opacity instead of width or top for silky 60fps animations.' }
    ],
    examples: [
      {
        title: 'Hover Lift + Gentle Pulse',
        lang: 'css',
        code: `.badge {
  transition: transform 200ms ease;
  animation: pulse 2s ease-in-out infinite;
}

.badge:hover {
  transform: translateY(-4px);
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}`,
        explanation: 'The transition lifts the badge smoothly when hovered, while @keyframes gently breathes opacity in a loop.'
      }
    ],
    mistakes: [
      { wrong: '.btn:hover { transition: all 0.2s; }', right: '.btn { transition: transform 0.2s; }', reason: 'Putting transition only on :hover makes the element snap back abruptly when the mouse leaves.' }
    ],
    starter: {
      html: `<button class="glow-btn">Hover or Watch Me</button>`,
      css: `body { font-family: system-ui, sans-serif; padding: 36px; background: #0f172a; display: flex; justify-content: center; }\n.glow-btn {\n  padding: 14px 26px;\n  border: none;\n  border-radius: 12px;\n  background: linear-gradient(90deg, #06b6d4, #8b5cf6);\n  color: white;\n  font-weight: 700;\n  cursor: pointer;\n  /* Add transition and animation below */\n}\n`,
      js: ``
    },
    challenge: {
      title: 'Animate a Button Smoothly',
      instructions: 'Add a transition on .glow-btn, a :hover rule using transform, and a custom @keyframes animation attached with animation:.',
      hint: 'Add transition: transform 200ms ease; animation: float 2s ease-in-out infinite; and @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }',
      checks: [
        { label: 'Add a transition rule on .glow-btn', hint: 'Put transition: transform 200ms ease; on .glow-btn (not only :hover).', test: ({ cssClean }) => /\.glow-btn\s*\{[^}]*transition\s*:/i.test(cssClean) },
        { label: 'Use transform on .glow-btn:hover', hint: 'Add .glow-btn:hover { transform: scale(1.06); }', test: ({ cssClean }) => /\.glow-btn:hover\s*\{[^}]*transform\s*:/i.test(cssClean) },
        { label: 'Define a @keyframes rule and apply animation:', hint: 'Write @keyframes pulse { ... } and set animation: pulse 2s infinite;', test: ({ cssClean }) => /@keyframes\s+[a-z0-9_-]+/i.test(cssClean) && /animation\s*:/i.test(cssClean) }
      ]
    },
    quiz: [
      {
        question: 'Where should `transition` be placed so hover lifts AND lowers smoothly?',
        options: ['Only on :hover', 'On the base element selector', 'Inside @keyframes', 'Inside HTML style title'],
        answer: 1,
        explanation: 'Placing transition on the base state animates both entering and leaving :hover.'
      },
      {
        question: 'Which two CSS properties animate with the best performance?',
        options: ['width and height', 'transform and opacity', 'margin and padding', 'border and font-size'],
        answer: 1,
        explanation: 'transform and opacity run cleanly on the GPU without recalculating the whole page layout.'
      },
      {
        question: 'Which at-rule defines custom multi-step animation frames?',
        options: ['@media', '@keyframes', '@import', '@frames'],
        answer: 1,
        explanation: '@keyframes defines named animation steps from 0% to 100%.'
      }
    ]
  }
};

/* ==========================================================================
   JAVASCRIPT PATH (11 Lessons) & ADVANCED PATH (4 Lessons)
   ========================================================================== */

Object.assign(window.SKILLTREE_LESSONS, {
  'js-variables': {
    summary: 'Variables are labeled containers that store information—like a player name, score, or XP—so your JavaScript code can remember and reuse it.',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    concepts: [
      { title: 'const (Default Choice)', text: 'Use const for values that will not be reassigned: const appName = "SkillTree";.' },
      { title: 'let (Changing Values)', text: 'Use let when a value needs to change later: let xp = 0; xp = 50;.' },
      { title: 'Clear Naming', text: 'Use camelCase names like userScore or totalXp so your code reads like English.' }
    ],
    examples: [
      {
        title: 'Declaring & Updating Variables',
        lang: 'js',
        code: `const playerName = 'Aniket';
let score = 0;
score = 100;

console.log(playerName, 'earned', score, 'XP');`,
        explanation: 'playerName stays fixed using const, while score starts at 0 and gets updated to 100 using let. console.log() prints the result to the Console panel below the preview.'
      }
    ],
    mistakes: [
      { wrong: 'const score = 0;\nscore = 50;', right: 'let score = 0;\nscore = 50;', reason: 'Reassigning a const throws a TypeError. Use let when a value must change.' },
      { wrong: 'let my name = "Alex";', right: 'let myName = "Alex";', reason: 'Variable names cannot contain spaces—use camelCase instead.' }
    ],
    starter: {
      html: `<div class="out">Check the <strong>Console</strong> output below after clicking Run!</div>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #0f172a; color: #e2e8f0; }\n.out { padding: 14px; border: 1px solid #334155; border-radius: 10px; background: #1e293b; }`,
      js: `// Create a const playerName and a let score, then update score and log both\n`
    },
    challenge: {
      title: 'Store & Update Player State',
      instructions: 'Declare a const variable, declare a let variable (e.g. score), update its value later, and print a message using console.log().',
      hint: 'Example:\nconst player = "Aniket";\nlet score = 10;\nscore = 50;\nconsole.log(player, score);',
      checks: [
        { label: 'Declare a variable using const', hint: 'Write const name = "Your Name";', test: ({ jsClean }) => /\bconst\s+[a-zA-Z_$][\w$]*\s*=/.test(jsClean) },
        { label: 'Declare a changeable variable using let', hint: 'Write let score = 0;', test: ({ jsClean }) => /\blet\s+[a-zA-Z_$][\w$]*\s*=/.test(jsClean) },
        { label: 'Reassign your let variable to a new value', hint: 'On another line, update it like score = 50; or score += 10;', test: ({ jsClean }) => {
          const m = jsClean.match(/\blet\s+([a-zA-Z_$][\w$]*)\s*=/);
          if (!m) return false;
          const v = m[1];
          return new RegExp(`(?<!let\\s)\\b${v}\\s*(?:=|\\+=|-=)`).test(jsClean);
        }},
        { label: 'Output a value with console.log()', hint: 'Call console.log(...) and press Run to verify output.', test: ({ consoleLogs }) => consoleLogs.length > 0 }
      ]
    },
    quiz: [
      {
        question: 'Which keyword should you use by default when declaring a variable that will NOT be reassigned?',
        options: ['var', 'let', 'const', 'fixed'],
        answer: 2,
        explanation: 'Using const by default prevents accidental reassignments and makes code clearer.'
      },
      {
        question: 'What happens if you try to reassign a `const` variable?',
        options: ['JavaScript silently ignores it', 'It throws a TypeError', 'It converts to let automatically', 'It deletes the variable'],
        answer: 1,
        explanation: 'JavaScript throws a TypeError: Assignment to constant variable.'
      },
      {
        question: 'Which is a valid JavaScript variable name?',
        options: ['2ndPlayer', 'user name', 'totalXp', 'let'],
        answer: 2,
        explanation: 'Variable names cannot start with digits, contain spaces, or reuse reserved keywords.'
      }
    ]
  },

  'js-types': {
    summary: 'Every value in JavaScript has a data type—most commonly strings (text), numbers, booleans (true/false), null, and undefined.',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    concepts: [
      { title: 'Strings & Template Literals', text: 'Wrap text in quotes or backticks. Backticks let you embed variables: `Hello, ${name}!`.' },
      { title: 'Numbers & Booleans', text: 'Numbers have no quotes (42, 3.14). Booleans are strictly true or false—great for flags like isLoggedIn.' },
      { title: 'typeof Operator', text: 'Use typeof value to inspect what type something is (e.g. typeof "hi" === "string").' }
    ],
    examples: [
      {
        title: 'Inspecting Types & Template Literals',
        lang: 'js',
        code: `const title = 'SkillTree';
const level = 2;
const active = true;

console.log(\`\${title} - Level \${level} (Active: \${active})\`);
console.log(typeof level);`,
        explanation: 'Backticks (`) allow ${...} placeholders right inside the text. typeof level prints "number".'
      }
    ],
    mistakes: [
      { wrong: 'const msg = "Level ${level}";', right: 'const msg = `Level ${level}`;', reason: '${...} interpolation only works inside backticks (`), not single or double quotes.' },
      { wrong: 'const count = "10"; // then count + 5 gives "105"', right: 'const count = 10; // count + 5 gives 15', reason: 'Quotes turn a number into a string, so + joins text instead of adding.' }
    ],
    starter: {
      html: `<p class="out">Check the Console output below!</p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #0f172a; color: #e2e8f0; }`,
      js: `const user = 'Learner';\nconst xp = 120;\n// Add a boolean, a template literal using backticks, and log typeof xp\n`
    },
    challenge: {
      title: 'Combine Data Types With a Template Literal',
      instructions: 'Create a boolean variable (true or false), format a message with a backtick template literal (${...}), check a type using typeof, and log your results with console.log().',
      hint: 'Try:\nconst isReady = true;\nconsole.log(`${user} has ${xp} XP, ready: ${isReady}`);\nconsole.log(typeof xp);',
      checks: [
        { label: 'Declare a boolean variable (true or false)', hint: 'Example: const isReady = true;', test: ({ jsClean }) => /=\s*(?:true|false)\b/.test(jsClean) },
        { label: 'Use a backtick template literal with ${...}', hint: 'Use backticks `... ${variable} ...` (not regular quotes).', test: ({ jsClean }) => /`[^`]*\$\{[^}]+\}[^`]*`/.test(jsClean) },
        { label: 'Inspect a type with typeof', hint: 'Add console.log(typeof xp);', test: ({ jsClean }) => /\btypeof\s+/.test(jsClean) },
        { label: 'Print output with console.log()', hint: 'Log at least one message to the console.', test: ({ consoleLogs }) => consoleLogs.length > 0 }
      ]
    },
    quiz: [
      {
        question: 'Which quotes enable `${variable}` interpolation in JavaScript?',
        options: ['Single quotes \'...\'', 'Double quotes "..."', 'Backticks `...`', 'Square brackets [...]'],
        answer: 2,
        explanation: 'Only template literals (backticks) evaluate embedded ${...} expressions.'
      },
      {
        question: 'What does `"10" + 5` evaluate to in JavaScript?',
        options: ['15', '"105"', 'Error', '5'],
        answer: 1,
        explanation: 'When either side of + is a string, JavaScript joins them as text (concatenation).'
      },
      {
        question: 'What does `typeof false` return?',
        options: ['"number"', '"string"', '"boolean"', '"null"'],
        answer: 2,
        explanation: 'Both true and false belong to the "boolean" primitive type.'
      }
    ]
  },

  'js-operators': {
    summary: 'Operators let your code calculate values, compare data, and combine true/false conditions safely.',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    concepts: [
      { title: 'Arithmetic Operators', text: '+, -, *, /, and % (remainder) compute numbers. Parentheses control order just like math.' },
      { title: 'Strict Equality (===)', text: 'Always prefer === and !== over == and !=. Strict equality checks BOTH value and type.' },
      { title: 'Logical Operators', text: '&& means BOTH must be true, || means EITHER can be true, and ! flips true ↔ false.' }
    ],
    examples: [
      {
        title: 'Calculating XP Progress Percentage',
        lang: 'js',
        code: `const earned = 75;
const goal = 100;
const pct = (earned / goal) * 100;
const passed = earned >= 75 && goal === 100;

console.log(pct + '%', 'Passed:', passed);`,
        explanation: 'Parentheses divide 75 by 100 first, then multiply by 100. && checks that both comparisons are true.'
      }
    ],
    mistakes: [
      { wrong: 'if (score == "10") // true even for string!', right: 'if (score === 10)', reason: 'Loose == converts types unpredictably; strict === avoids subtle bugs.' },
      { wrong: 'if (x = 5) // assigns 5 instead of comparing!', right: 'if (x === 5)', reason: 'A single = assigns a value. Use === to compare.' }
    ],
    starter: {
      html: `<p>Calculate an XP percentage and compare using === and &&.</p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #0f172a; color: #e2e8f0; }`,
      js: `const currentXp = 60;\nconst nextLevelXp = 100;\n// Compute percentage, check strict equality / comparison, and log it\n`
    },
    challenge: {
      title: 'Compute Progress & Check Conditions Safely',
      instructions: 'Use arithmetic operators (/, *) to calculate a percentage, use strict equality (===) or comparison (>= / >) combined with && (or ||), and log the result.',
      hint: 'const pct = (currentXp / nextLevelXp) * 100;\nconst ready = currentXp >= 50 && nextLevelXp === 100;\nconsole.log(pct, ready);',
      checks: [
        { label: 'Use arithmetic calculation (/ or *)', hint: 'Compute pct = (currentXp / nextLevelXp) * 100;', test: ({ jsClean }) => /[/*]/.test(jsClean) },
        { label: 'Use strict equality (===) or strict inequality (!==)', hint: 'Compare with === instead of ==.', test: ({ jsClean }) => /===|!==/.test(jsClean) },
        { label: 'Use a logical operator (&& or ||)', hint: 'Combine two checks like currentXp >= 50 && nextLevelXp === 100.', test: ({ jsClean }) => /&&|\|\|/.test(jsClean) },
        { label: 'Log output to console', hint: 'Call console.log(pct, ready);', test: ({ consoleLogs }) => consoleLogs.length > 0 }
      ]
    },
    quiz: [
      {
        question: 'What is `5 === "5"` in JavaScript?',
        options: ['true', 'false', 'undefined', 'SyntaxError'],
        answer: 1,
        explanation: 'Strict equality (===) checks value AND type—a number is not equal to a string.'
      },
      {
        question: 'Which operator checks whether BOTH conditions are true?',
        options: ['||', '&&', '!=', '??'],
        answer: 1,
        explanation: '&& (logical AND) evaluates to true only when both sides are true.'
      },
      {
        question: 'What does `10 % 3` return?',
        options: ['3', '3.33', '1', '0'],
        answer: 2,
        explanation: '% is the remainder (modulo) operator: 10 divided by 3 leaves a remainder of 1.'
      }
    ]
  },

  'js-conditions': {
    summary: 'Conditionals let your program make decisions—showing a morning greeting before noon, unlocking a badge at 100 XP, or handling errors gracefully.',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    concepts: [
      { title: 'if / else if / else', text: 'Checks conditions from top to bottom and runs the FIRST branch that evaluates to true.' },
      { title: 'Ternary Operator', text: 'A compact one-line choice: const status = xp >= 100 ? "Pro" : "Rookie";.' },
      { title: 'Guard Clauses', text: 'Check invalid cases first and exit early to keep logic flat and readable.' }
    ],
    examples: [
      {
        title: 'Time-Based Greeting',
        lang: 'js',
        code: `const hour = 14;
let greeting = 'Good evening';

if (hour < 12) {
  greeting = 'Good morning';
} else if (hour < 18) {
  greeting = 'Good afternoon';
}

console.log(greeting);`,
        explanation: 'Because 14 is not less than 12, JavaScript checks else if (14 < 18), sets "Good afternoon", and prints it.'
      }
    ],
    mistakes: [
      { wrong: 'if (score >= 50) { ... } else if (score >= 90) { ... }', right: 'if (score >= 90) { ... } else if (score >= 50) { ... }', reason: 'Always test stricter thresholds first; 95 would already match >= 50 and never reach >= 90.' }
    ],
    starter: {
      html: `<p>Write an if / else if / else grading check and log the result.</p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #0f172a; color: #e2e8f0; }`,
      js: `const score = 85;\n// Use if, else if, and else to assign a rank or grade and console.log it\n`
    },
    challenge: {
      title: 'Build a Score Rank Decision Tree',
      instructions: 'Write an if / else if / else statement checking score (e.g. >= 90, >= 70, else) and log the resulting rank/grade to the console.',
      hint: 'if (score >= 90) { console.log("A"); } else if (score >= 70) { console.log("B"); } else { console.log("Keep going!"); }',
      checks: [
        { label: 'Use an if (...) statement', hint: 'Start with if (score >= 90) { ... }', test: ({ jsClean }) => /\bif\s*\(/.test(jsClean) },
        { label: 'Use else if (...)', hint: 'Add a second branch with else if (score >= 70) { ... }', test: ({ jsClean }) => /\belse\s+if\s*\(/.test(jsClean) },
        { label: 'Use an else fallback branch', hint: 'End with else { ... } for lower scores.', test: ({ jsClean }) => /\belse\s*\{/.test(jsClean) },
        { label: 'Print the chosen outcome with console.log()', hint: 'Ensure at least one message appears in console output.', test: ({ consoleLogs }) => consoleLogs.length > 0 }
      ]
    },
    quiz: [
      {
        question: 'In an if / else if / else chain, how many branches run?',
        options: ['All matching branches', 'Only the FIRST matching branch', 'Only the last branch', 'Two branches maximum'],
        answer: 1,
        explanation: 'As soon as one condition evaluates to true, the rest of the chain is skipped.'
      },
      {
        question: 'What does `const msg = score >= 100 ? "Win" : "Try again";` do?',
        options: ['Loops 100 times', 'Assigns "Win" if score >= 100, otherwise "Try again"', 'Throws an error', 'Always assigns "Win"'],
        answer: 1,
        explanation: 'That is a ternary conditional expression: condition ? valueIfTrue : valueIfFalse.'
      },
      {
        question: 'Why should `score >= 90` come BEFORE `score >= 50`?',
        options: ['JavaScript sorts numbers alphabetically', 'Otherwise 95 matches >= 50 first and skips the >= 90 branch', 'It runs 10× faster', 'It is a syntax error otherwise'],
        answer: 1,
        explanation: 'Order overlapping conditions from most specific (highest threshold) to broadest.'
      }
    ]
  },

  'js-loops': {
    summary: 'Loops repeat a block of code automatically so you never copy-paste the same lines 10 or 1,000 times.',
    difficulty: 'Beginner',
    estimatedMinutes: 9,
    concepts: [
      { title: 'for Loop', text: 'Great when you know how many times to repeat: for (let i = 1; i <= 5; i++) { ... }.' },
      { title: 'for...of Loop', text: 'Cleanly visits every item in an array: for (const skill of skills) { console.log(skill); }.' },
      { title: 'Stopping Safely', text: 'Always make sure the loop condition eventually becomes false so the browser does not freeze.' }
    ],
    examples: [
      {
        title: 'Summing Numbers With a Loop',
        lang: 'js',
        code: `let total = 0;
for (let i = 1; i <= 5; i++) {
  total += i;
}
console.log('Total:', total);`,
        explanation: 'i counts from 1 to 5. Each pass adds i to total (1+2+3+4+5), finishing at Total: 15.'
      }
    ],
    mistakes: [
      { wrong: 'for (let i = 0; i <= arr.length; i++)', right: 'for (let i = 0; i < arr.length; i++)', reason: 'Arrays start at index 0, so the last item is at length - 1 (use <, not <=).' }
    ],
    starter: {
      html: `<p>Loop through numbers 1 to 5 and log the running total.</p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #0f172a; color: #e2e8f0; }`,
      js: `// Write a for loop that prints or sums numbers 1 through 5\n`
    },
    challenge: {
      title: 'Repeat & Total With a Loop',
      instructions: 'Write a for loop (or for...of loop) that runs multiple times and logs at least 3 outputs (or sums values and logs the result).',
      hint: 'for (let i = 1; i <= 5; i++) {\n  console.log("Step", i);\n}',
      checks: [
        { label: 'Write a for, for...of, or while loop', hint: 'Example: for (let i = 1; i <= 5; i++) { ... }', test: ({ jsClean }) => /\b(?:for|while)\s*\(/.test(jsClean) },
        { label: 'Run the loop and log output with console.log()', hint: 'Log each step inside the loop or log the accumulated total after.', test: ({ consoleLogs }) => consoleLogs.length >= 1 },
        { label: 'Produce at least 3 iterations or show the numeric sum 15', hint: 'Loop 1..5 printing each step, or sum 1..5 and console.log(total).', test: ({ consoleLogs }) => consoleLogs.length >= 3 || consoleLogs.some((l) => /\b15\b/.test(l)) }
      ]
    },
    quiz: [
      {
        question: 'How many times does `for (let i = 0; i < 3; i++)` run?',
        options: ['2 times', '3 times', '4 times', 'Infinitely'],
        answer: 1,
        explanation: 'i takes values 0, 1, and 2—totaling 3 iterations.'
      },
      {
        question: 'Which loop reads most cleanly for visiting every item in an array?',
        options: ['for (const item of items)', 'if (item in items)', 'switch (items)', 'repeat (items)'],
        answer: 0,
        explanation: 'for...of gives you each value directly without managing index counters.'
      },
      {
        question: 'What happens if a `while (true)` loop has no `break`?',
        options: ['It stops after 100 steps', 'It causes an infinite loop and freezes the tab', 'It returns null', 'It skips the block'],
        answer: 1,
        explanation: 'Loops must have an exit condition that eventually becomes false (or a break).'
      }
    ]
  },

  'js-functions': {
    summary: 'Functions bundle reusable logic into a named recipe—pass in inputs (parameters), run steps, and return a result.',
    difficulty: 'Beginner',
    estimatedMinutes: 9,
    concepts: [
      { title: 'Parameters & Return', text: 'function addXp(a, b) { return a + b; } takes two inputs and hands back the sum.' },
      { title: 'Arrow Functions', text: 'Modern short syntax: const addXp = (a, b) => a + b;.' },
      { title: 'Calling vs Defining', text: 'Defining a function stores the recipe; calling addXp(50, 25) actually cooks it!' }
    ],
    examples: [
      {
        title: 'Reusable Greeting Function',
        lang: 'js',
        code: `function greet(name) {
  return \`Welcome, \${name}!\`;
}

console.log(greet('Aniket'));
console.log(greet('Coder'));`,
        explanation: 'Write the greeting logic once, then reuse it with any name you pass in.'
      }
    ],
    mistakes: [
      { wrong: 'function double(n) { n * 2; } // returns undefined!', right: 'function double(n) { return n * 2; }', reason: 'Without return, a block function always hands back undefined.' }
    ],
    starter: {
      html: `<p>Define a function that returns a value, call it, and log the result.</p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #0f172a; color: #e2e8f0; }`,
      js: `// Write a function (e.g. calculateXp(missions, bonus)) that returns a value\n`
    },
    challenge: {
      title: 'Write & Call a Reusable Function',
      instructions: 'Define a function (regular or arrow) that accepts at least one parameter, uses return, call it at least twice with different arguments, and log the results.',
      hint: 'function addBonus(xp, bonus) {\n  return xp + bonus;\n}\nconsole.log(addBonus(50, 20));\nconsole.log(addBonus(100, 50));',
      checks: [
        { label: 'Define a function with a parameter', hint: 'Use function name(param) { ... } or const name = (param) => { ... }.', test: ({ jsClean }) => /function\s+\w+\s*\(\s*\w+/.test(jsClean) || /const\s+\w+\s*=\s*\(\s*\w+[^)]*\)\s*=>/.test(jsClean) },
        { label: 'Return a value from the function', hint: 'Include the return keyword inside your function.', test: ({ jsClean }) => /\breturn\s+[^;\n}]+/.test(jsClean) },
        { label: 'Produce at least 2 logged outputs by calling your function', hint: 'Call console.log(yourFn(...)) twice with different inputs.', test: ({ consoleLogs }) => consoleLogs.length >= 2 }
      ]
    },
    quiz: [
      {
        question: 'What does a block function return if you forget the `return` keyword?',
        options: ['0', 'null', 'undefined', 'false'],
        answer: 2,
        explanation: 'Functions without an explicit return statement always return undefined.'
      },
      {
        question: 'In `function greet(name) { ... }`, what is `name`?',
        options: ['A parameter', 'A loop counter', 'A CSS selector', 'A DOM node'],
        answer: 0,
        explanation: 'Parameters are named placeholders for input values passed when the function is called.'
      },
      {
        question: 'Which is valid arrow function syntax?',
        options: ['const sum = (a, b) => a + b;', 'const sum = (a, b) -> a + b;', 'arrow sum(a, b) { a + b }', 'function => (a, b) a + b;'],
        answer: 0,
        explanation: 'Arrow functions use the fat arrow => between parameters and body.'
      }
    ]
  },

  'js-arrays': {
    summary: 'Arrays store ordered lists of items—like skills, scores, or missions—and offer powerful helpers like .map(), .filter(), and .reduce().',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    concepts: [
      { title: 'Zero-Based Indexing', text: 'const items = ["HTML", "CSS"]; — items[0] is "HTML", items[1] is "CSS", items.length is 2.' },
      { title: '.filter() & .map()', text: '.filter() keeps matching items; .map() transforms every item into a new array without mutating the original.' },
      { title: '.reduce()', text: 'Combines all items into one value, like summing an array of XP scores.' }
    ],
    examples: [
      {
        title: 'Filter & Sum XP Scores',
        lang: 'js',
        code: `const scores = [40, 80, 120, 30];
const bigScores = scores.filter((s) => s >= 50);
const total = bigScores.reduce((sum, s) => sum + s, 0);

console.log('Big scores:', bigScores);
console.log('Total:', total);`,
        explanation: 'filter keeps [80, 120], then reduce adds them together to produce 200—leaving the original scores array untouched.'
      }
    ],
    mistakes: [
      { wrong: 'const first = skills[1]; // expects first item', right: 'const first = skills[0];', reason: 'JavaScript arrays start counting at index 0, not 1.' }
    ],
    starter: {
      html: `<p>Use .filter() and .reduce() (or .map()) on an array of XP values.</p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #0f172a; color: #e2e8f0; }`,
      js: `const xpRewards = [30, 50, 80, 100];\n// Filter rewards >= 50, sum them with reduce, and log the result\n`
    },
    challenge: {
      title: 'Transform & Sum an Array',
      instructions: 'Use .filter() on an array, use .reduce() or .map() to compute a new result, and print the output with console.log().',
      hint: 'const big = xpRewards.filter((n) => n >= 50);\nconst sum = big.reduce((acc, n) => acc + n, 0);\nconsole.log(big, sum);',
      checks: [
        { label: 'Create an array literal [...] with at least 3 items', hint: 'Example: const xp = [30, 50, 80, 100];', test: ({ jsClean }) => /\[[^\]]*,[^\]]*,[^\]]*\]/.test(jsClean) },
        { label: 'Use .filter() to keep matching items', hint: 'Call array.filter((item) => ...).', test: ({ jsClean }) => /\.filter\s*\(/.test(jsClean) },
        { label: 'Use .reduce() or .map()', hint: 'Transform or sum the array with .reduce() or .map().', test: ({ jsClean }) => /\.(?:reduce|map)\s*\(/.test(jsClean) },
        { label: 'Log the result to console', hint: 'Call console.log(...) and hit Run.', test: ({ consoleLogs }) => consoleLogs.length > 0 }
      ]
    },
    quiz: [
      {
        question: 'What index accesses the FIRST element of an array `skills`?',
        options: ['skills[1]', 'skills[0]', 'skills.first', 'skills[-1]'],
        answer: 1,
        explanation: 'JavaScript arrays are zero-indexed, so index 0 is always the first item.'
      },
      {
        question: 'Which method creates a NEW array containing only items that pass a test?',
        options: ['.push()', '.filter()', '.pop()', '.sort()'],
        answer: 1,
        explanation: '.filter() returns a new array keeping only elements for which the callback returns true.'
      },
      {
        question: 'Which method combines all array items into a single sum?',
        options: ['.reduce()', '.join()', '.slice()', '.includes()'],
        answer: 0,
        explanation: '.reduce() carries an accumulator across every element to produce a single summary value.'
      }
    ]
  },

  'js-objects': {
    summary: 'Objects group related properties together under descriptive keys—perfect for representing a user profile, skill node, or mission.',
    difficulty: 'Intermediate',
    estimatedMinutes: 9,
    concepts: [
      { title: 'Key-Value Pairs', text: 'const user = { name: "Aniket", level: 2 }; stores labeled fields inside curly braces.' },
      { title: 'Dot & Destructuring', text: 'Read with user.name, or unpack cleanly with const { name, level } = user;.' },
      { title: 'Safe Access (?.)', text: 'Optional chaining user.stats?.xp safely returns undefined instead of crashing if stats is missing.' }
    ],
    examples: [
      {
        title: 'User Profile Object',
        lang: 'js',
        code: `const profile = {
  name: 'Aniket',
  level: 2,
  role: 'Learner'
};

const { name, level } = profile;
console.log(\`\${name} is Level \${level}\`);`,
        explanation: 'Destructuring pulls name and level out of profile into neat local variables.'
      }
    ],
    mistakes: [
      { wrong: 'console.log(profile.missing.nested); // crashes!', right: 'console.log(profile.missing?.nested);', reason: 'Reading a property of undefined throws a TypeError—use ?. when nested data might not exist.' }
    ],
    starter: {
      html: `<p>Create a developer object, destructure its properties, and log a summary.</p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #0f172a; color: #e2e8f0; }`,
      js: `// Create an object with at least 3 properties (e.g. name, level, xp), destructure, and log\n`
    },
    challenge: {
      title: 'Model & Unpack a Developer Profile Object',
      instructions: 'Create an object with at least 3 key: value properties, use object destructuring (`const { ... } = obj;`), and print a summary with console.log().',
      hint: 'const dev = { name: "Aniket", level: 2, xp: 170 };\nconst { name, level } = dev;\nconsole.log(`${name} - Level ${level}`);',
      checks: [
        { label: 'Create an object with at least 3 properties', hint: 'Example: const dev = { name: "Aniket", level: 2, xp: 170 };', test: ({ jsClean }) => /\{\s*[a-zA-Z_$][\w$]*\s*:[^}]*,[^}]*,[^}]*\}/.test(jsClean) },
        { label: 'Use object destructuring (const { ... } = ...)', hint: 'Example: const { name, level } = dev;', test: ({ jsClean }) => /\b(?:const|let)\s*\{[^}]+\}\s*=/.test(jsClean) },
        { label: 'Log output to console', hint: 'Call console.log(...) with the unpacked properties.', test: ({ consoleLogs }) => consoleLogs.length > 0 }
      ]
    },
    quiz: [
      {
        question: 'How do you access the `level` property of `const user = { level: 3 }`?',
        options: ['user(level)', 'user.level', 'user->level', 'level::user'],
        answer: 1,
        explanation: 'Dot notation (`user.level`) or bracket notation (`user["level"]`) reads object properties.'
      },
      {
        question: 'What does `const { name } = user;` do?',
        options: ['Deletes name from user', 'Creates a variable `name` holding `user.name`', 'Converts user to an array', 'Throws an error'],
        answer: 1,
        explanation: 'Object destructuring extracts named properties into local variables.'
      },
      {
        question: 'Why is optional chaining (`?.`) helpful?',
        options: ['It prevents crashes when reading properties on null/undefined', 'It makes objects read-only', 'It loops through keys faster', 'It saves objects to LocalStorage'],
        answer: 0,
        explanation: 'Optional chaining short-circuits safely and returns undefined instead of throwing.'
      }
    ]
  },

  'js-dom': {
    summary: 'The DOM (Document Object Model) lets JavaScript find HTML elements, change their text, toggle classes, and build dynamic UI without refreshing the page.',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    concepts: [
      { title: 'Selecting Elements', text: 'document.querySelector("#title") grabs the first element matching any CSS selector.' },
      { title: 'Updating Text Safely', text: 'Prefer element.textContent = "..." over innerHTML for plain text to avoid accidental HTML injection.' },
      { title: 'Toggling Styles', text: 'element.classList.add("active") lets CSS handle colors and animations cleanly.' }
    ],
    examples: [
      {
        title: 'Update Heading & Style Dynamically',
        lang: 'js',
        code: `const heading = document.querySelector('#heading');
heading.textContent = 'DOM Updated!';
heading.classList.add('highlight');`,
        explanation: 'querySelector locates #heading, textContent safely replaces its words, and classList.add applies the CSS .highlight style.'
      }
    ],
    mistakes: [
      { wrong: 'document.querySelector("heading")', right: 'document.querySelector("#heading")', reason: 'Just like CSS, you must include # for IDs and . for classes.' }
    ],
    starter: {
      html: `<h2 id="status">Waiting for JS...</h2>\n<p id="note">Use querySelector to update #status text and add the "ready" class!</p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 22px; background: #0f172a; color: #cbd5e1; }\n#status { padding: 12px 16px; border-radius: 10px; background: #1e293b; display: inline-block; }\n#status.ready { background: #065f46; color: #6ee7b7; border: 1px solid #10b981; }`,
      js: `// Select #status, change its textContent, and call classList.add('ready')\n`
    },
    challenge: {
      title: 'Update the Page Using the DOM',
      instructions: 'Use document.querySelector() to select #status, change its textContent to something new, and add the "ready" class using classList.add("ready").',
      hint: 'const el = document.querySelector("#status");\nel.textContent = "DOM Ready!";\nel.classList.add("ready");',
      checks: [
        { label: 'Select #status using querySelector or getElementById', hint: 'Use document.querySelector("#status").', test: ({ jsClean }) => /(?:querySelector|getElementById)\s*\(\s*['"]#?status['"]/.test(jsClean) },
        { label: 'Change #status text dynamically (textContent or innerText)', hint: 'Set el.textContent = "DOM Ready!";', test: ({ jsClean }) => /\.textContent\s*=|\.innerText\s*=/.test(jsClean) },
        { label: 'Add the "ready" class via classList', hint: 'Call el.classList.add("ready") or classList.toggle("ready").', test: ({ jsClean }) => /classList\.(?:add|toggle)\s*\(\s*['"]ready['"]/.test(jsClean) }
      ]
    },
    quiz: [
      {
        question: 'Which method finds the first element matching a CSS selector?',
        options: ['document.find()', 'document.querySelector()', 'document.getCss()', 'window.select()'],
        answer: 1,
        explanation: 'document.querySelector() accepts any CSS selector like "#id", ".class", or "nav a".'
      },
      {
        question: 'Why is `textContent` safer than `innerHTML` for user-entered text?',
        options: ['It renders plain text without executing injected HTML/scripts', 'It runs CSS faster', 'It saves automatically to LocalStorage', 'It supports colors directly'],
        answer: 0,
        explanation: 'textContent escapes HTML characters, preventing Cross-Site Scripting (XSS).'
      },
      {
        question: 'What does `card.classList.toggle("active")` do?',
        options: ['Deletes the element', 'Adds "active" if missing, or removes it if already present', 'Turns text bold permanently', 'Refreshes the browser'],
        answer: 1,
        explanation: 'toggle() switches a class on and off with one line.'
      }
    ]
  },

  'js-events': {
    summary: 'Events turn static pages into interactive apps—responding whenever a user clicks a button, submits a form, or presses a key.',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    concepts: [
      { title: 'addEventListener', text: 'btn.addEventListener("click", () => { ... }) keeps JavaScript separate from HTML cleanly.' },
      { title: 'Updating UI State', text: 'Track a counter or boolean in JS, update it inside the listener, and update the DOM to reflect it.' },
      { title: 'preventDefault()', text: 'Inside a form submit listener, call e.preventDefault() so the page does not reload.' }
    ],
    examples: [
      {
        title: 'Interactive Click Counter',
        lang: 'js',
        code: `let count = 0;
const btn = document.querySelector('#inc-btn');
const out = document.querySelector('#count');

btn.addEventListener('click', () => {
  count += 1;
  out.textContent = count;
});`,
        explanation: 'Every click triggers the callback function, increments count, and updates the #count text immediately.'
      }
    ],
    mistakes: [
      { wrong: 'btn.addEventListener("click", handleClick());', right: 'btn.addEventListener("click", handleClick);', reason: 'Adding () runs handleClick immediately on load instead of waiting for a click!' }
    ],
    starter: {
      html: `<button id="click-btn">Click Me (+1)</button>\n<p>Clicks: <strong id="count">0</strong></p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 24px; background: #0f172a; color: #f1f5f9; }\nbutton { padding: 10px 18px; background: #06b6d4; color: #0f172a; font-weight: 700; border: none; border-radius: 10px; cursor: pointer; }`,
      js: `let count = 0;\nconst btn = document.querySelector('#click-btn');\nconst display = document.querySelector('#count');\n// Attach a click event listener to increment count and update display.textContent\n`
    },
    challenge: {
      title: 'Wire Up an Interactive Click Counter',
      instructions: 'Attach a "click" event listener to #click-btn using addEventListener that increments count and updates #count textContent. Try clicking the button in the preview!',
      hint: 'btn.addEventListener("click", () => {\n  count += 1;\n  display.textContent = count;\n});',
      checks: [
        { label: 'Use addEventListener("click", ...)', hint: 'Attach the handler with btn.addEventListener("click", () => { ... }).', test: ({ jsClean }) => /addEventListener\s*\(\s*['"]click['"]/.test(jsClean) },
        { label: 'Increment count inside the handler', hint: 'Use count++ or count += 1.', test: ({ jsClean }) => /count\s*(?:\+\+|\+=\s*1|=\s*count\s*\+\s*1)/.test(jsClean) },
        { label: 'Update display textContent with the new count', hint: 'Set display.textContent = count;', test: ({ jsClean }) => /\.textContent\s*=/.test(jsClean) }
      ]
    },
    quiz: [
      {
        question: 'What is the mistake in `btn.addEventListener("click", run())`?',
        options: ['"click" must be uppercase', 'Adding () calls run immediately instead of passing the function reference', 'addEventListener only works on forms', 'No mistake'],
        answer: 1,
        explanation: 'Pass the function itself (`run`) without parentheses so the browser calls it later when clicked.'
      },
      {
        question: 'What does `event.preventDefault()` do inside a form submit listener?',
        options: ['Deletes the form', 'Stops the browser from reloading the page', 'Validates passwords automatically', 'Clears LocalStorage'],
        answer: 1,
        explanation: 'preventDefault() cancels the default full-page reload so JS can handle submission smoothly.'
      },
      {
        question: 'Why prefer `addEventListener` over inline `onclick=""`?',
        options: ['Keeps HTML and JS cleanly separated and supports multiple listeners', 'Works without JavaScript', 'Changes button colors automatically', 'It is required for CSS Grid'],
        answer: 0,
        explanation: 'Separating behavior from markup improves maintainability and avoids global-scope clutter.'
      }
    ]
  },

  'js-storage': {
    summary: 'Browser LocalStorage lets web apps remember user data—like SkillTree XP and settings—even after refreshing or closing the browser.',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    concepts: [
      { title: 'Strings Only', text: 'LocalStorage only stores text! Use JSON.stringify(obj) to save objects and JSON.parse(str) to read them back.' },
      { title: 'setItem & getItem', text: 'localStorage.setItem("key", value) saves data; localStorage.getItem("key") reads it (or returns null if missing).' },
      { title: 'Defensive try/catch', text: 'Always wrap JSON.parse() in try/catch in case saved data gets corrupted or edited manually.' }
    ],
    examples: [
      {
        title: 'Save & Safely Load JSON',
        lang: 'js',
        code: `const profile = { name: 'Aniket', xp: 150 };
localStorage.setItem('demo_profile', JSON.stringify(profile));

try {
  const saved = JSON.parse(localStorage.getItem('demo_profile'));
  console.log('Loaded:', saved.name, saved.xp);
} catch {
  console.log('Fallback to defaults');
}`,
        explanation: 'JSON.stringify converts the object to a text string so LocalStorage can save it. try/catch protects your app if parsing ever fails.'
      }
    ],
    mistakes: [
      { wrong: 'localStorage.setItem("user", { name: "A" });', right: 'localStorage.setItem("user", JSON.stringify({ name: "A" }));', reason: 'Passing a raw object saves "[object Object]" instead of your actual data.' }
    ],
    starter: {
      html: `<p>Save an object with <code>localStorage.setItem</code> + <code>JSON.stringify</code> and read it back with <code>JSON.parse</code>! (Uses a safe in-memory mock storage inside this sandbox.)</p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #0f172a; color: #e2e8f0; } code { color: #38bdf8; }`,
      js: `const data = { theme: 'dark', streak: 3 };\n// Save with localStorage.setItem & JSON.stringify, then load with getItem & JSON.parse inside try/catch\n`
    },
    challenge: {
      title: 'Save & Restore State Safely',
      instructions: 'Save an object using localStorage.setItem() with JSON.stringify(), read it back using localStorage.getItem() with JSON.parse() inside a try/catch block, and log the restored value.',
      hint: 'localStorage.setItem("cfg", JSON.stringify(data));\ntry {\n  const loaded = JSON.parse(localStorage.getItem("cfg"));\n  console.log(loaded.theme, loaded.streak);\n} catch (err) { console.log(err); }',
      checks: [
        { label: 'Use localStorage.setItem with JSON.stringify', hint: 'Save JSON text using localStorage.setItem("key", JSON.stringify(data)).', test: ({ jsClean }) => /localStorage\.setItem\s*\(/.test(jsClean) && /JSON\.stringify\s*\(/.test(jsClean) },
        { label: 'Use localStorage.getItem with JSON.parse', hint: 'Read and parse with JSON.parse(localStorage.getItem("key")).', test: ({ jsClean }) => /localStorage\.getItem\s*\(/.test(jsClean) && /JSON\.parse\s*\(/.test(jsClean) },
        { label: 'Wrap JSON.parse in try / catch', hint: 'Use try { ... } catch { ... } for safe error handling.', test: ({ jsClean }) => /\btry\s*\{[\s\S]*?\}\s*catch/.test(jsClean) },
        { label: 'Log the restored data to console', hint: 'Call console.log(loaded) and press Run.', test: ({ consoleLogs }) => consoleLogs.length > 0 }
      ]
    },
    quiz: [
      {
        question: 'What happens if you pass a plain object directly to `localStorage.setItem("k", obj)`?',
        options: ['It saves perfectly as JSON', 'It converts to the useless string "[object Object]"', 'It stores it in the cloud', 'It deletes previous keys'],
        answer: 1,
        explanation: 'LocalStorage only accepts strings, so objects must be serialized via JSON.stringify().'
      },
      {
        question: 'Which method converts a JSON string back into a JavaScript object?',
        options: ['JSON.parse()', 'JSON.stringify()', 'Object.string()', 'localStorage.read()'],
        answer: 0,
        explanation: 'JSON.parse() turns valid JSON text back into usable JS arrays/objects.'
      },
      {
        question: 'Why wrap `JSON.parse()` in a `try/catch` block?',
        options: ['To make it run faster', 'To prevent corrupted storage data from crashing the whole app', 'It is required for CSS variables', 'To encrypt data'],
        answer: 1,
        explanation: 'Malformed JSON throws a SyntaxError; try/catch lets you fall back safely to default state.'
      }
    ]
  },

  /* ========================================================================
     ADVANCED PATH (4 Lessons)
     ======================================================================== */

  'adv-git': {
    summary: 'Git tracks every version of your code like a time machine, and GitHub hosts your repository online for backups, collaboration, and free GitHub Pages deployment.',
    difficulty: 'Intermediate',
    estimatedMinutes: 9,
    concepts: [
      { title: 'Core Local Workflow', text: 'git status (inspect) → git add . (stage changes) → git commit -m "message" (save snapshot).' },
      { title: 'Branching', text: 'git checkout -b feature-name lets you experiment safely without breaking main.' },
      { title: 'Pushing to GitHub', text: 'git push sends your committed history to GitHub so you can share or deploy it.' }
    ],
    examples: [
      {
        title: 'Everyday Git Workflow Commands',
        lang: 'js',
        code: `// Simulated Git workflow log in JavaScript
const steps = [
  'git init',
  'git add .',
  'git commit -m "Initial SkillTree build"',
  'git push -u origin main'
];
steps.forEach((cmd) => console.log('$', cmd));`,
        explanation: 'Think of staging (git add) as packing a box, committing (git commit) as labeling and sealing it, and pushing (git push) as shipping it to GitHub.'
      }
    ],
    mistakes: [
      { wrong: 'git commit -m "stuff"', right: 'git commit -m "Add Skill Tree quiz validation"', reason: 'Clear commit messages make it easy to find which change introduced or fixed a bug.' }
    ],
    starter: {
      html: `<div class="box">Practice the Git workflow sequence in the JS console simulator!</div>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #0f172a; color: #e2e8f0; }\n.box { padding: 14px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; }`,
      js: `const workflow = [\n  // Add the 3 essential commands: git add, git commit -m "...", and git push\n];\nworkflow.forEach((cmd) => console.log(cmd));\n`
    },
    challenge: {
      title: 'Sequence a Clean Git Save & Push Workflow',
      instructions: 'Fill the workflow array with the three core Git commands in order: git add, git commit -m "..." (with a descriptive message), and git push — then run it to print the log.',
      hint: 'const workflow = [\n  "git add .",\n  "git commit -m \\"Build SkillTree app\\"",\n  "git push origin main"\n];',
      checks: [
        { label: 'Include a git add command', hint: 'Add "git add ." to your workflow array.', test: ({ consoleLogs }) => consoleLogs.some((l) => /git\s+add\b/i.test(l)) },
        { label: 'Include a git commit -m "..." with a clear message', hint: 'Add "git commit -m \\"Your message\\"".', test: ({ consoleLogs }) => consoleLogs.some((l) => /git\s+commit\s+-m\s+["']?.{4,}/i.test(l)) },
        { label: 'Include a git push command after committing', hint: 'Add "git push" as the final step.', test: ({ consoleLogs }) => {
          const addIdx = consoleLogs.findIndex((l) => /git\s+add\b/i.test(l));
          const commitIdx = consoleLogs.findIndex((l) => /git\s+commit\b/i.test(l));
          const pushIdx = consoleLogs.findIndex((l) => /git\s+push\b/i.test(l));
          return addIdx !== -1 && commitIdx > addIdx && pushIdx > commitIdx;
        }}
      ]
    },
    quiz: [
      {
        question: 'Which command saves a snapshot of your staged changes into Git history?',
        options: ['git save', 'git commit -m "..."', 'git push', 'git copy'],
        answer: 1,
        explanation: 'git commit records staged changes permanently into the local repository history.'
      },
      {
        question: 'What is the purpose of creating a Git branch?',
        options: ['To delete the repo', 'To develop a feature safely without breaking main', 'To speed up CSS', 'To install npm packages'],
        answer: 1,
        explanation: 'Branches isolate work-in-progress until it is tested and ready to merge.'
      },
      {
        question: 'Which command uploads your local commits to GitHub?',
        options: ['git add', 'git status', 'git push', 'git init'],
        answer: 2,
        explanation: 'git push sends committed changes to your remote GitHub repository.'
      }
    ]
  },

  'adv-apis': {
    summary: 'APIs let applications talk to each other over HTTP—usually sending and receiving lightweight JSON data.',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    concepts: [
      { title: 'HTTP Methods', text: 'GET reads data, POST creates new data, PUT/PATCH updates it, and DELETE removes it.' },
      { title: 'Status Codes', text: '200 means OK, 404 means Not Found, and 500 means Server Error. Always check response.ok!' },
      { title: 'JSON Payloads', text: 'API responses typically look just like JavaScript objects and arrays.' }
    ],
    examples: [
      {
        title: 'Handling a Mock JSON API Response',
        lang: 'js',
        code: `const response = {
  status: 200,
  ok: true,
  data: { title: 'Learn APIs', xp: 110 }
};

if (!response.ok) {
  console.log('Error:', response.status);
} else {
  console.log(response.data.title, '+' + response.data.xp + ' XP');
}`,
        explanation: 'Checking response.ok first ensures your UI handles failed requests gracefully instead of crashing when reading missing data.'
      }
    ],
    mistakes: [
      { wrong: 'const data = await res.json(); // skips res.ok check!', right: 'if (!res.ok) throw new Error(res.status);', reason: 'fetch() does not throw on 404 or 500 errors—you must check response.ok yourself.' }
    ],
    starter: {
      html: `<p>Check the simulated API response safely and log its fields.</p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #0f172a; color: #e2e8f0; }`,
      js: `const response = { status: 200, ok: true, data: { name: 'SkillTree', version: 2 } };\n// Write an if check for response.ok, handle errors, and log response.data.name\n`
    },
    challenge: {
      title: 'Validate & Read a JSON API Response',
      instructions: 'Check response.ok with an if / else branch (logging an error message if not ok), and when ok, log a field from response.data (like response.data.name).',
      hint: 'if (!response.ok) {\n  console.log("API error:", response.status);\n} else {\n  console.log("Loaded:", response.data.name);\n}',
      checks: [
        { label: 'Check response.ok in an if condition', hint: 'Write if (response.ok) or if (!response.ok).', test: ({ jsClean }) => /\bif\s*\([^)]*response\.ok/.test(jsClean) },
        { label: 'Include an else error/success branch', hint: 'Handle both ok and non-ok responses with else.', test: ({ jsClean }) => /\belse\b/.test(jsClean) },
        { label: 'Log data from response.data', hint: 'Log response.data.name and press Run.', test: ({ consoleLogs }) => consoleLogs.some((l) => /SkillTree/i.test(l)) }
      ]
    },
    quiz: [
      {
        question: 'Which HTTP method is normally used to READ data from an API?',
        options: ['POST', 'GET', 'DELETE', 'PATCH'],
        answer: 1,
        explanation: 'GET requests retrieve data without modifying resources on the server.'
      },
      {
        question: 'What does HTTP status code `404` mean?',
        options: ['Success', 'Resource Not Found', 'Unauthorized', 'Server Restarting'],
        answer: 1,
        explanation: '404 means the requested endpoint or resource could not be found.'
      },
      {
        question: 'Which data format do modern web APIs use most commonly?',
        options: ['JSON', 'BMP', 'MP3', 'EXE'],
        answer: 0,
        explanation: 'JSON is compact, human-readable, and maps directly to JavaScript objects and arrays.'
      }
    ]
  },

  'adv-async': {
    summary: 'Async JavaScript lets your app wait for slow tasks—like timers or network requests—without freezing the interface, using Promises and async/await.',
    difficulty: 'Advanced',
    estimatedMinutes: 11,
    concepts: [
      { title: 'Promises', text: 'A Promise represents a future value in one of three states: pending, fulfilled, or rejected.' },
      { title: 'async / await', text: 'Write async functions and use await to pause inside that function cleanly until a Promise settles.' },
      { title: 'try / catch', text: 'Wrap awaited calls in try/catch to catch rejected Promises and show friendly error states.' }
    ],
    examples: [
      {
        title: 'Clean async/await Helper',
        lang: 'js',
        code: `function fakeFetch() {
  return Promise.resolve({ title: 'Async Mastered' });
}

async function loadLesson() {
  try {
    const data = await fakeFetch();
    console.log(data.title);
  } catch (err) {
    console.log('Failed:', err.message);
  }
}

loadLesson();`,
        explanation: 'await waits for fakeFetch() to resolve before logging data.title. If anything rejects, catch handles it safely.'
      }
    ],
    mistakes: [
      { wrong: 'function load() { const data = await fakeFetch(); }', right: 'async function load() { const data = await fakeFetch(); }', reason: 'The await keyword can only be used inside an async function.' }
    ],
    starter: {
      html: `<p>Write an async function using await and try/catch to resolve the mock Promise.</p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #0f172a; color: #e2e8f0; }`,
      js: `const fetchXp = () => Promise.resolve(130);\n// Create an async function loadXp() with try/catch and await fetchXp()\n`
    },
    challenge: {
      title: 'Consume a Promise With async / await',
      instructions: 'Declare an async function, use await to read fetchXp() inside a try/catch block, call your function, and log the resolved XP value.',
      hint: 'async function loadXp() {\n  try {\n    const xp = await fetchXp();\n    console.log("Earned:", xp);\n  } catch (err) {\n    console.log(err);\n  }\n}\nloadXp();',
      checks: [
        { label: 'Declare an async function', hint: 'Write async function loadXp() { ... }', test: ({ jsClean }) => /\basync\s+function\b|\basync\s*\([^)]*\)\s*=>/.test(jsClean) },
        { label: 'Use await inside the function', hint: 'Call const xp = await fetchXp();', test: ({ jsClean }) => /\bawait\s+/.test(jsClean) },
        { label: 'Handle errors with try / catch', hint: 'Wrap await inside try { ... } catch (err) { ... }.', test: ({ jsClean }) => /\btry\s*\{[\s\S]*?\}\s*catch/.test(jsClean) },
        { label: 'Log the resolved value (130)', hint: 'Call loadXp(); and press Run.', test: ({ consoleLogs }) => consoleLogs.some((l) => /130/.test(l)) }
      ]
    },
    quiz: [
      {
        question: 'Which three states can a JavaScript Promise be in?',
        options: ['open, closed, paused', 'pending, fulfilled, rejected', 'start, middle, end', 'true, false, null'],
        answer: 1,
        explanation: 'A Promise starts pending and settles into either fulfilled (success) or rejected (error).'
      },
      {
        question: 'Where is the `await` keyword valid?',
        options: ['Inside any CSS rule', 'Inside an `async` function', 'Only inside a `for` loop', 'Only in HTML attributes'],
        answer: 1,
        explanation: 'await must be inside an async function (or ES module top level).'
      },
      {
        question: 'How do you catch errors when using `async/await`?',
        options: ['if/else only', 'try / catch', 'switch / case', 'loop / break'],
        answer: 1,
        explanation: 'Rejected awaited Promises throw like synchronous errors and are caught by catch.'
      }
    ]
  },

  'adv-react': {
    summary: 'React turns UIs into reusable component functions driven by state and props: when state changes, React updates just the right parts of the screen automatically.',
    difficulty: 'Advanced',
    estimatedMinutes: 10,
    concepts: [
      { title: 'Components', text: 'A component is a function that takes props (inputs) and returns UI markup—like <SkillCard title="HTML" />.' },
      { title: 'Props vs State', text: 'Props are read-only inputs passed from a parent. State is internal data that can change over time.' },
      { title: 'Declarative Rendering', text: 'You describe WHAT the UI should look like for a given state—never manually hunt down 10 DOM nodes.' }
    ],
    examples: [
      {
        title: 'Component Function Pattern (Vanilla JS)',
        lang: 'js',
        code: `function SkillCard({ title, xp }) {
  return \`<div class="card"><h3>\${title}</h3><span>+\${xp} XP</span></div>\`;
}

const skills = [
  { title: 'HTML Basics', xp: 50 },
  { title: 'CSS Flexbox', xp: 90 }
];

document.querySelector('#app').innerHTML = skills.map(SkillCard).join('');`,
        explanation: 'This exact pattern—pure component function taking props + mapping data into UI—is the core mental model behind React!'
      }
    ],
    mistakes: [
      { wrong: 'function card(props) { props.xp = 999; }', right: 'function Card({ title, xp }) { return ... }', reason: 'Never mutate props directly inside a component—treat props as read-only inputs.' }
    ],
    starter: {
      html: `<div id="app"></div>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #0f172a; color: #f1f5f9; }\n#app { display: grid; gap: 10px; }\n.card { padding: 12px 16px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; display: flex; justify-content: space-between; }`,
      js: `const skills = [\n  { title: 'HTML', xp: 50 },\n  { title: 'CSS', xp: 70 },\n  { title: 'JS', xp: 90 }\n];\n// Write a component function SkillCard({ title, xp }) returning an HTML string,\n// then render skills.map(SkillCard).join('') into #app!\n`
    },
    challenge: {
      title: 'Build a Reusable Component Renderer',
      instructions: 'Write a component function accepting destructured props ({ title, xp }), map your skills array through it using .map(), and render the output into #app.',
      hint: 'function SkillCard({ title, xp }) {\n  return `<div class="card"><strong>${title}</strong><span>+${xp} XP</span></div>`;\n}\ndocument.querySelector("#app").innerHTML = skills.map(SkillCard).join("");',
      checks: [
        { label: 'Define a component function accepting destructured props', hint: 'Example: function SkillCard({ title, xp }) { ... }', test: ({ jsClean }) => /function\s+[A-Z]\w*\s*\(\s*\{[^}]+\}\s*\)|const\s+[A-Z]\w*\s*=\s*\(\s*\{[^}]+\}\s*\)\s*=>/.test(jsClean) },
        { label: 'Map the skills array through your component', hint: 'Use skills.map(SkillCard).join("")', test: ({ jsClean }) => /\.map\s*\(/.test(jsClean) },
        { label: 'Render into #app in the preview', hint: 'Set document.querySelector("#app").innerHTML = ... and click Run.', test: ({ jsClean }) => /querySelector\s*\(\s*['"]#app['"]\s*\)\.innerHTML\s*=|getElementById\s*\(\s*['"]app['"]\s*\)\.innerHTML\s*=/.test(jsClean) }
      ]
    },
    quiz: [
      {
        question: 'In React, how do you pass read-only input data into a child component?',
        options: ['Props', 'Loops', 'CSS classes', 'Global variables'],
        answer: 0,
        explanation: 'Props flow downward from parent to child and should never be mutated by the child.'
      },
      {
        question: 'What is the difference between props and state?',
        options: ['There is no difference', 'Props are passed in from outside; state is managed inside and can change over time', 'State is only for CSS', 'Props can only be numbers'],
        answer: 1,
        explanation: 'Updating state triggers React to re-render the component with the latest UI.'
      },
      {
        question: 'Why does React ask for a `key` prop when rendering lists with `.map()`?',
        options: ['To style items', 'To help React track which items changed, were added, or removed', 'To encrypt list values', 'To enable console.log'],
        answer: 1,
        explanation: 'Stable unique keys let React update list DOM nodes efficiently and accurately.'
      }
    ]
  }
});
