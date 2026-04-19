(function () {
  const form = document.getElementById("post-form");
  const list = document.getElementById("post-list");
  const clearButton = document.getElementById("clear-posts");
  const identitySelect = document.getElementById("identity");
  const nameField = document.getElementById("name-field");
  const reasonSelect = document.getElementById("reason");
  const reasonOtherField = document.getElementById("reason-other-field");
  const storageKey = "pic-community-posts";

  if (!form || !list || !clearButton) {
    return;
  }

  function newPostId() {
    return "post-" + Date.now() + "-" + Math.random().toString(36).slice(2, 11);
  }

  function readPosts() {
    try {
      const raw = JSON.parse(localStorage.getItem(storageKey) || "[]");
      let changed = false;
      const posts = raw.map((p, index) => {
        if (!p.id) {
          p.id = "post-" + p.createdAt + "-" + index;
          changed = true;
        }
        if (!Array.isArray(p.replies)) {
          p.replies = [];
          changed = true;
        }
        return p;
      });
      if (changed) {
        localStorage.setItem(storageKey, JSON.stringify(posts));
      }
      return posts;
    } catch (_) {
      return [];
    }
  }

  function writePosts(posts) {
    localStorage.setItem(storageKey, JSON.stringify(posts));
  }

  function fileToDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function buildReplyItem(reply) {
    const div = document.createElement("div");
    div.className = "reply-item";

    const head = document.createElement("div");
    head.className = "reply-item-head";
    const who = document.createElement("strong");
    who.textContent = reply.author;
    const when = document.createElement("small");
    when.textContent = " " + new Date(reply.createdAt).toLocaleString();
    head.appendChild(who);
    head.appendChild(when);
    div.appendChild(head);

    const text = document.createElement("p");
    text.className = "reply-item-text";
    text.textContent = reply.content;
    div.appendChild(text);

    if (reply.pdfData && reply.pdfName) {
      const link = document.createElement("a");
      link.href = reply.pdfData;
      link.download = reply.pdfName;
      link.className = "button pdf-link button-small";
      link.textContent = "\u{1F4CE} " + reply.pdfName;
      div.appendChild(link);
    }

    return div;
  }

  function buildReplyForm(postId) {
    const safeId = postId.replace(/[^a-zA-Z0-9-]/g, "");

    const formEl = document.createElement("form");
    formEl.className = "reply-form stack";
    formEl.dataset.parentId = postId;

    const idLabel = document.createElement("label");
    idLabel.htmlFor = "reply-identity-" + safeId;
    idLabel.textContent = "Reply as";
    const idSel = document.createElement("select");
    idSel.id = "reply-identity-" + safeId;
    idSel.name = "reply-identity";
    idSel.className = "reply-identity";
    idSel.innerHTML =
      '<option value="named">Use my name</option><option value="anonymous">Anonymous</option>';
    formEl.appendChild(idLabel);
    formEl.appendChild(idSel);

    const nameWrap = document.createElement("div");
    nameWrap.className = "reply-name-field";
    const nameLab = document.createElement("label");
    nameLab.htmlFor = "reply-author-" + safeId;
    nameLab.textContent = "Name";
    const nameIn = document.createElement("input");
    nameIn.id = "reply-author-" + safeId;
    nameIn.name = "reply-author";
    nameIn.maxLength = 40;
    nameIn.placeholder = "Your name";
    nameWrap.appendChild(nameLab);
    nameWrap.appendChild(nameIn);
    formEl.appendChild(nameWrap);

    const msgLab = document.createElement("label");
    msgLab.htmlFor = "reply-content-" + safeId;
    msgLab.textContent = "Your reply";
    const msgTa = document.createElement("textarea");
    msgTa.id = "reply-content-" + safeId;
    msgTa.name = "reply-content";
    msgTa.required = true;
    msgTa.maxLength = 1000;
    msgTa.placeholder = "Respond to this post. Share thoughts, questions, or your own take.";
    msgTa.rows = 4;
    formEl.appendChild(msgLab);
    formEl.appendChild(msgTa);

    const pdfLab = document.createElement("label");
    pdfLab.htmlFor = "reply-pdf-" + safeId;
    pdfLab.textContent = "Attach a worksheet (PDF, optional)";
    const pdfIn = document.createElement("input");
    pdfIn.id = "reply-pdf-" + safeId;
    pdfIn.name = "reply-pdf";
    pdfIn.type = "file";
    pdfIn.accept = "application/pdf";
    formEl.appendChild(pdfLab);
    formEl.appendChild(pdfIn);

    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.className = "button button-reply";
    submitBtn.textContent = "Post reply";
    formEl.appendChild(submitBtn);

    return formEl;
  }

  function renderPosts() {
    const posts = readPosts();
    list.innerHTML = "";

    if (!posts.length) {
      const empty = document.createElement("p");
      empty.textContent = "No posts yet. Be the first to share an idea.";
      list.appendChild(empty);
      return;
    }

    posts
      .slice()
      .reverse()
      .forEach((post) => {
        const article = document.createElement("article");
        article.className = "post";
        article.dataset.postId = post.id;

        const title = document.createElement("h3");
        title.textContent = post.chapter + " \u2014 " + post.author;

        const meta = document.createElement("small");
        meta.textContent = new Date(post.createdAt).toLocaleString();

        article.appendChild(title);
        article.appendChild(meta);

        if (post.reason) {
          const tag = document.createElement("span");
          tag.className = "reason-tag";
          tag.textContent = post.reason;
          article.appendChild(document.createElement("br"));
          article.appendChild(tag);
        }

        const text = document.createElement("p");
        text.textContent = post.content;
        article.appendChild(text);

        if (post.pdfData && post.pdfName) {
          const link = document.createElement("a");
          link.href = post.pdfData;
          link.download = post.pdfName;
          link.className = "button pdf-link";
          link.textContent = "\u{1F4CE} " + post.pdfName;
          article.appendChild(link);
        }

        const thread = document.createElement("div");
        thread.className = "reply-thread";

        const rh = document.createElement("h4");
        rh.className = "replies-heading";
        rh.textContent = "Replies";
        thread.appendChild(rh);

        const repliesList = document.createElement("div");
        repliesList.className = "replies-list";

        const replies = post.replies || [];
        if (!replies.length) {
          const emptyR = document.createElement("p");
          emptyR.className = "reply-empty";
          emptyR.textContent = "No replies yet.";
          repliesList.appendChild(emptyR);
        } else {
          replies.forEach((r) => {
            repliesList.appendChild(buildReplyItem(r));
          });
        }
        thread.appendChild(repliesList);
        thread.appendChild(buildReplyForm(post.id));
        article.appendChild(thread);

        list.appendChild(article);
      });
  }

  list.addEventListener("change", (e) => {
    if (!e.target.matches("select.reply-identity")) {
      return;
    }
    const f = e.target.closest("form.reply-form");
    if (!f) {
      return;
    }
    const nf = f.querySelector(".reply-name-field");
    if (nf) {
      nf.classList.toggle("hidden", e.target.value === "anonymous");
    }
  });

  list.addEventListener("submit", async (e) => {
    const formEl = e.target;
    if (!formEl.classList || !formEl.classList.contains("reply-form")) {
      return;
    }
    e.preventDefault();

    const parentId = formEl.dataset.parentId;
    if (!parentId) {
      return;
    }

    const fd = new FormData(formEl);
    const isAnonymous = fd.get("reply-identity") === "anonymous";
    const authorRaw = String(fd.get("reply-author") || "").trim();
    const author = isAnonymous ? "Anonymous" : authorRaw;
    if (!isAnonymous && !author) {
      return;
    }

    const content = String(fd.get("reply-content") || "").trim();
    if (!content) {
      return;
    }

    const reply = {
      author: author,
      content: content,
      pdfData: null,
      pdfName: null,
      createdAt: Date.now()
    };

    const fileInput = formEl.querySelector('input[type="file"]');
    const file = fileInput && fileInput.files[0];
    if (file && file.type === "application/pdf") {
      try {
        reply.pdfData = await fileToDataURL(file);
        reply.pdfName = file.name;
      } catch (_) {}
    }

    const posts = readPosts();
    const post = posts.find((p) => p.id === parentId);
    if (!post) {
      return;
    }
    if (!Array.isArray(post.replies)) {
      post.replies = [];
    }
    post.replies.push(reply);

    try {
      writePosts(posts);
    } catch (_) {
      alert("Storage full. Try clearing old posts or smaller PDFs.");
      post.replies.pop();
      return;
    }

    formEl.reset();
    const nf = formEl.querySelector(".reply-name-field");
    if (nf) {
      nf.classList.remove("hidden");
    }
    renderPosts();
  });

  if (identitySelect && nameField) {
    identitySelect.addEventListener("change", () => {
      nameField.classList.toggle("hidden", identitySelect.value === "anonymous");
    });
  }

  if (reasonSelect && reasonOtherField) {
    reasonSelect.addEventListener("change", () => {
      reasonOtherField.classList.toggle("hidden", reasonSelect.value !== "Other");
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const fileInput = document.getElementById("pdf-upload");
    const file = fileInput.files[0];

    const isAnonymous = formData.get("identity") === "anonymous";
    const authorRaw = String(formData.get("author") || "").trim();
    const author = isAnonymous ? "Anonymous" : authorRaw;

    if (!isAnonymous && !author) {
      return;
    }

    let reason = String(formData.get("reason") || "").trim();
    if (reason === "Other") {
      const other = String(formData.get("reason-other") || "").trim();
      reason = other ? other : "Other";
    }

    const post = {
      id: newPostId(),
      author: author,
      chapter: String(formData.get("chapter") || "").trim(),
      content: String(formData.get("content") || "").trim(),
      reason: reason,
      pdfData: null,
      pdfName: null,
      replies: [],
      createdAt: Date.now()
    };

    if (!post.chapter || !post.content || !post.reason) {
      return;
    }

    if (file && file.type === "application/pdf") {
      try {
        post.pdfData = await fileToDataURL(file);
        post.pdfName = file.name;
      } catch (_) {}
    }

    const posts = readPosts();
    posts.push(post);

    try {
      writePosts(posts);
    } catch (_) {
      alert("Storage full. Try clearing old posts or attaching a smaller PDF.");
      posts.pop();
      return;
    }

    form.reset();
    if (nameField) {
      nameField.classList.remove("hidden");
    }
    if (reasonOtherField) {
      reasonOtherField.classList.add("hidden");
    }
    renderPosts();
  });

  clearButton.addEventListener("click", () => {
    localStorage.removeItem(storageKey);
    renderPosts();
  });

  renderPosts();
})();
