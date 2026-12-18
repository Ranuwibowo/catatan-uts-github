(function () {

      const KEY_STATE = 'everdrive_uts_all7_v1';
      const KEY_THEME = 'everdrive_uts_theme_v2';

      const defaultFolders = window.UTS_FOLDERS || [];

      const fontTools = window.UTS_FONT_TOOLS || {};

      const defaultNotes = window.UTS_NOTES || [];

      function loadState() {
        try {
          const raw = window.localStorage.getItem(KEY_STATE);
          if (raw) {
            const parsed = JSON.parse(raw);
            const savedFolders = Array.isArray(parsed.folders) ? parsed.folders : [];
            const folders = defaultFolders.map(function (folder) {
              return savedFolders.find(function (saved) { return saved.id === folder.id; }) || folder;
            });
            savedFolders.forEach(function (folder) {
              if (!folders.some(function (item) { return item.id === folder.id; })) folders.push(folder);
            });
            return {
              folders: folders,
              customNotes: Array.isArray(parsed.customNotes) ? parsed.customNotes : [],
              starred: Array.isArray(parsed.starred) ? parsed.starred : ['kti-c-map', 'dc-kisi'],
              mastered: Array.isArray(parsed.mastered) ? parsed.mastered : [],
              scratchpads: parsed.scratchpads && typeof parsed.scratchpads === 'object' ? parsed.scratchpads : {}
            };
          }
        } catch (e) {}
        return {
          folders: defaultFolders.slice(),
          customNotes: [],
          starred: ['kti-c-map', 'dc-kisi'],
          mastered: [],
          scratchpads: {}
        };
      }

      function saveState() {
        try { window.localStorage.setItem(KEY_STATE, JSON.stringify(state)); } catch (e) {}
      }

      const state = loadState();
      let filterType = 'all';
      let filterVal = 'all';
      let activeNoteId = 'kti-c-map';

      const workspace = document.getElementById('workspace');
      const rail = document.getElementById('rail');
      const mobileBackdrop = document.getElementById('mobileBackdrop');
      const mobileFoldersBtn = document.getElementById('mobileFoldersBtn');
      const mobileBackListBtn = document.getElementById('mobileBackListBtn');
      const mobileNewBtn = document.getElementById('mobileNewBtn');

      const searchInput = document.getElementById('searchInput');
      const searchClear = document.getElementById('searchClear');
      const folderNav = document.getElementById('folderNav');
      const tagNav = document.getElementById('tagNav');
      const countAll = document.getElementById('countAll');
      const countStarred = document.getElementById('countStarred');
      const countUnmastered = document.getElementById('countUnmastered');
      const progressText = document.getElementById('progressText');
      const progressBar = document.getElementById('progressBar');
      const themeToggle = document.getElementById('themeToggle');
      const themeToggleLabel = document.getElementById('themeToggleLabel');

      const listHeaderTitle = document.getElementById('listHeaderTitle');
      const listCountLabel = document.getElementById('listCountLabel');
      const sortSelect = document.getElementById('sortSelect');
      const noteListContainer = document.getElementById('noteListContainer');

      const editorBreadcrumb = document.getElementById('editorBreadcrumb');
      const starNoteBtn = document.getElementById('starNoteBtn');
      const masterNoteBtn = document.getElementById('masterNoteBtn');
      const deleteNoteBtn = document.getElementById('deleteNoteBtn');
      const noteSheet = document.getElementById('noteSheet');

      const folderModal = document.getElementById('folderModal');
      const folderForm = document.getElementById('folderForm');
      const folderNameInput = document.getElementById('folderNameInput');
      const noteModal = document.getElementById('noteModal');
      const noteForm = document.getElementById('noteForm');
      const noteFolderSelect = document.getElementById('noteFolderSelect');
      const noteTitleInput = document.getElementById('noteTitleInput');
      const noteTagInput = document.getElementById('noteTagInput');
      const noteTldrInput = document.getElementById('noteTldrInput');
      const noteBodyInput = document.getElementById('noteBodyInput');

      function getAllNotes() { return defaultNotes.concat(state.customNotes); }

      function getFolderName(folderId) {
        const f = state.folders.find(function (x) { return x.id === folderId; });
        return f ? f.name : 'Umum';
      }

      function escapeHtml(str) {
        return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      }

      function applyTheme(t) {
        document.documentElement.setAttribute('data-theme', t);
        const isDark = t === 'dark';
        themeToggleLabel.textContent = isDark ? 'Mode Terang' : 'Mode Gelap';
        themeToggle.setAttribute('aria-pressed', String(isDark));
        themeToggle.setAttribute('aria-label', isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
        document.documentElement.style.colorScheme = t;
        try { window.localStorage.setItem(KEY_THEME, t); } catch (e) {}
      }

      try { applyTheme(window.localStorage.getItem(KEY_THEME) || 'light'); } catch (e) { applyTheme('light'); }

      themeToggle.addEventListener('click', function () {
        const cur = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });

      function closeRail() {
        rail.classList.remove('open');
        mobileBackdrop.classList.remove('open');
      }

      mobileFoldersBtn.addEventListener('click', function () {
        rail.classList.add('open');
        mobileBackdrop.classList.add('open');
      });

      mobileBackdrop.addEventListener('click', closeRail);

      mobileBackListBtn.addEventListener('click', function () {
        workspace.classList.remove('mobile-reading');
        mobileBackListBtn.style.display = 'none';
      });

      function openModal(id) {
        if (id === 'noteModal') {
          noteFolderSelect.innerHTML = '';
          state.folders.forEach(function (f) {
            const opt = document.createElement('option');
            opt.value = f.id;
            opt.textContent = f.name;
            if (filterType === 'folder' && filterVal === f.id) opt.selected = true;
            noteFolderSelect.appendChild(opt);
          });
        }
        document.getElementById(id).classList.add('open');
      }

      function closeModal(id) { document.getElementById(id).classList.remove('open'); }

      document.getElementById('newFolderBtn').addEventListener('click', function () { openModal('folderModal'); folderNameInput.focus(); });
      document.getElementById('newNoteBtn').addEventListener('click', function () { openModal('noteModal'); noteTitleInput.focus(); });
      mobileNewBtn.addEventListener('click', function () { openModal('noteModal'); noteTitleInput.focus(); });

      document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
        btn.addEventListener('click', function () { closeModal(btn.getAttribute('data-close-modal')); });
      });

      [folderModal, noteModal].forEach(function (m) {
        m.addEventListener('click', function (e) { if (e.target === m) m.classList.remove('open'); });
      });

      folderForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = folderNameInput.value.trim();
        if (!name) return;
        const id = 'f_' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '_' + Date.now().toString().slice(-3);
        state.folders.push({ id: id, name: name });
        saveState();
        folderForm.reset();
        closeModal('folderModal');
        filterType = 'folder';
        filterVal = id;
        renderAll();
      });

      noteForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const folderId = noteFolderSelect.value;
        const title = noteTitleInput.value.trim();
        const rawTags = noteTagInput.value.split(',').map(function (t) { return t.trim().toLowerCase().replace(/^#/, ''); }).filter(Boolean);
        const tldr = noteTldrInput.value.trim() || 'Ringkasan catatan pribadi.';
        const body = noteBodyInput.value.trim();
        if (!title || !body) return;

        const lines = body.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
        const bodyHtml = lines.length > 1
          ? '<ul>' + lines.map(function (l) { return '<li>' + escapeHtml(l) + '</li>'; }).join('') + '</ul>'
          : '<p>' + escapeHtml(body) + '</p>';

        const newNote = {
          id: 'custom_' + Date.now(),
          folderId: folderId,
          order: 99,
          custom: true,
          title: title,
          tags: rawTags.length ? rawTags : ['materi'],
          tldr: tldr,
          snippet: lines[0] || body.slice(0, 120),
          html: '<h3>Catatan Materi</h3>' + bodyHtml
        };

        state.customNotes.unshift(newNote);
        saveState();
        noteForm.reset();
        noteTagInput.value = 'materi';
        closeModal('noteModal');
        filterType = 'folder';
        filterVal = folderId;
        activeNoteId = newNote.id;
        renderAll();
      });

      document.querySelectorAll('#shortcutNav .rail-item').forEach(function (btn) {
        btn.addEventListener('click', function () {
          filterType = btn.getAttribute('data-filter-type');
          filterVal = btn.getAttribute('data-filter-val');
          renderAll();
          closeRail();
        });
      });

      searchInput.addEventListener('input', renderAll);
      searchClear.addEventListener('click', function () {
        searchInput.value = '';
        renderAll();
        searchInput.focus();
      });
      sortSelect.addEventListener('change', renderNoteList);

      starNoteBtn.addEventListener('click', function () {
        if (!activeNoteId) return;
        const idx = state.starred.indexOf(activeNoteId);
        if (idx >= 0) state.starred.splice(idx, 1);
        else state.starred.push(activeNoteId);
        saveState();
        renderAll();
      });

      masterNoteBtn.addEventListener('click', function () {
        if (!activeNoteId) return;
        const idx = state.mastered.indexOf(activeNoteId);
        if (idx >= 0) state.mastered.splice(idx, 1);
        else state.mastered.push(activeNoteId);
        saveState();
        renderAll();
      });

      deleteNoteBtn.addEventListener('click', function () {
        if (!activeNoteId) return;
        state.customNotes = state.customNotes.filter(function (n) { return n.id !== activeNoteId; });
        state.starred = state.starred.filter(function (id) { return id !== activeNoteId; });
        state.mastered = state.mastered.filter(function (id) { return id !== activeNoteId; });
        delete state.scratchpads[activeNoteId];
        saveState();
        const remaining = getFilteredNotes();
        activeNoteId = remaining.length ? remaining[0].id : null;
        renderAll();
      });

      function getFilteredNotes() {
        const all = getAllNotes();
        const q = searchInput.value.trim().toLowerCase();

        let list = all.filter(function (n) {
          if (filterType === 'starred' && state.starred.indexOf(n.id) === -1) return false;
          if (filterType === 'unmastered' && state.mastered.indexOf(n.id) !== -1) return false;
          if (filterType === 'folder' && n.folderId !== filterVal) return false;
          if (filterType === 'tag' && n.tags.indexOf(filterVal) === -1) return false;
          if (q) {
            const hay = (n.title + ' ' + n.tldr + ' ' + n.snippet + ' ' + n.html + ' ' + n.tags.join(' ') + ' ' + getFolderName(n.folderId) + ' ' + (state.scratchpads[n.id] || '')).toLowerCase();
            if (hay.indexOf(q) === -1) return false;
          }
          return true;
        });

        const sortBy = sortSelect.value;
        list = list.slice().sort(function (a, b) {
          if (sortBy === 'title') return a.title.localeCompare(b.title);
          if (sortBy === 'starred') {
            const sa = state.starred.indexOf(a.id) !== -1 ? 0 : 1;
            const sb = state.starred.indexOf(b.id) !== -1 ? 0 : 1;
            if (sa !== sb) return sa - sb;
          }
          return (a.order || 50) - (b.order || 50);
        });

        return list;
      }

      function renderSidebar() {
        const all = getAllNotes();
        const masteredCount = all.filter(function (n) { return state.mastered.indexOf(n.id) !== -1; }).length;
        const starredCount = all.filter(function (n) { return state.starred.indexOf(n.id) !== -1; }).length;

        countAll.textContent = all.length;
        countStarred.textContent = starredCount;
        countUnmastered.textContent = all.length - masteredCount;

        const pct = all.length ? Math.round((masteredCount / all.length) * 100) : 0;
        progressText.textContent = masteredCount + '/' + all.length;
        progressBar.style.width = pct + '%';

        document.querySelectorAll('#shortcutNav .rail-item').forEach(function (btn) {
          const isAct = btn.getAttribute('data-filter-type') === filterType && btn.getAttribute('data-filter-val') === filterVal;
          btn.classList.toggle('active', isAct);
        });

        folderNav.innerHTML = '';
        state.folders.forEach(function (f) {
          const cnt = all.filter(function (n) { return n.folderId === f.id; }).length;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'rail-item' + (filterType === 'folder' && filterVal === f.id ? ' active' : '');
          btn.innerHTML =
            '<span class="rail-item-left">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>' +
              '<span class="rail-item-name"></span>' +
            '</span>' +
            '<span class="rail-count">' + cnt + '</span>';
          btn.querySelector('.rail-item-name').textContent = f.name;
          btn.addEventListener('click', function () {
            filterType = 'folder';
            filterVal = f.id;
            renderAll();
            closeRail();
          });
          folderNav.appendChild(btn);
        });

        const tagSet = new Set();
        all.forEach(function (n) { n.tags.forEach(function (t) { tagSet.add(t); }); });
        tagNav.innerHTML = '';
        Array.from(tagSet).forEach(function (t) {
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'tag-chip' + (filterType === 'tag' && filterVal === t ? ' active' : '');
          chip.textContent = '#' + t;
          chip.addEventListener('click', function () {
            if (filterType === 'tag' && filterVal === t) { filterType = 'all'; filterVal = 'all'; }
            else { filterType = 'tag'; filterVal = t; }
            renderAll();
            closeRail();
          });
          tagNav.appendChild(chip);
        });
      }

      function renderNoteList() {
        const q = searchInput.value.trim();
        searchClear.classList.toggle('visible', q.length > 0);

        if (q) listHeaderTitle.textContent = 'Hasil: "' + q + '"';
        else if (filterType === 'all') listHeaderTitle.textContent = 'Semua Catatan';
        else if (filterType === 'starred') listHeaderTitle.textContent = 'Catatan Berbintang';
        else if (filterType === 'unmastered') listHeaderTitle.textContent = 'Perlu Diulang';
        else if (filterType === 'folder') listHeaderTitle.textContent = getFolderName(filterVal);
        else if (filterType === 'tag') listHeaderTitle.textContent = '#' + filterVal;

        const notes = getFilteredNotes();
        listCountLabel.textContent = notes.length + ' catatan';

        if (!notes.some(function (n) { return n.id === activeNoteId; })) {
          activeNoteId = notes.length ? notes[0].id : null;
        }

        noteListContainer.innerHTML = '';
        if (!notes.length) {
          noteListContainer.innerHTML = '<div class="list-empty">Belum ada catatan di sini. Klik <strong>+ Catatan Baru</strong> untuk mulai menulis.</div>';
          renderEditor();
          return;
        }

        notes.forEach(function (n) {
          const isStar = state.starred.indexOf(n.id) !== -1;
          const isDone = state.mastered.indexOf(n.id) !== -1;

          const item = document.createElement('button');
          item.type = 'button';
          item.className = 'note-card-item' + (n.id === activeNoteId ? ' active' : '');

          const top = document.createElement('div');
          top.className = 'note-card-top';
          const titleEl = document.createElement('div');
          titleEl.className = 'note-card-title';
          titleEl.textContent = n.title;
          top.appendChild(titleEl);
          if (isStar) {
            const st = document.createElement('span');
            st.style.color = 'var(--star)';
            st.style.fontSize = '13px';
            st.textContent = '★';
            top.appendChild(st);
          }

          const snip = document.createElement('div');
          snip.className = 'note-card-snippet';
          snip.textContent = n.snippet;

          const foot = document.createElement('div');
          foot.className = 'note-card-foot';
          const folderPill = document.createElement('span');
          folderPill.className = 'mini-folder-pill';
          folderPill.textContent = getFolderName(n.folderId);
          foot.appendChild(folderPill);

          if (isDone) {
            const doneEl = document.createElement('span');
            doneEl.className = 'status-dot';
            doneEl.textContent = '✓ Paham';
            foot.appendChild(doneEl);
          }

          item.appendChild(top);
          item.appendChild(snip);
          item.appendChild(foot);

          item.addEventListener('click', function () {
            activeNoteId = n.id;
            renderNoteList();
            renderEditor();
            if (window.innerWidth <= 720) {
              workspace.classList.add('mobile-reading');
              mobileBackListBtn.style.display = 'inline-block';
            }
          });

          noteListContainer.appendChild(item);
        });

        renderEditor();
      }

      function renderEditor() {
        const all = getAllNotes();
        const note = all.find(function (n) { return n.id === activeNoteId; });

        if (!note) {
          editorBreadcrumb.innerHTML = '<span>Drive UTS</span>';
          starNoteBtn.style.display = 'none';
          masterNoteBtn.style.display = 'none';
          deleteNoteBtn.style.display = 'none';
          noteSheet.innerHTML = '<div class="list-empty" style="padding-top:80px;">Pilih catatan di panel tengah atau buat catatan baru.</div>';
          return;
        }

        starNoteBtn.style.display = 'inline-flex';
        masterNoteBtn.style.display = 'inline-flex';
        deleteNoteBtn.style.display = note.custom ? 'inline-flex' : 'none';

        const isStar = state.starred.indexOf(note.id) !== -1;
        const isDone = state.mastered.indexOf(note.id) !== -1;
        starNoteBtn.classList.toggle('active-star', isStar);
        starNoteBtn.textContent = isStar ? '★ Berbintang' : '☆ Bintang';
        masterNoteBtn.classList.toggle('active-brand', isDone);
        masterNoteBtn.textContent = isDone ? '✓ Sudah Paham' : '✓ Tandai Paham';

        editorBreadcrumb.innerHTML = '<span>Drive UTS</span> / <strong>' + escapeHtml(getFolderName(note.folderId)) + '</strong>';

        const tagsHtml = note.tags.map(function (t) { return '<span class="note-tag-badge">#' + escapeHtml(t) + '</span>'; }).join('');
        const padVal = state.scratchpads[note.id] || '';

        noteSheet.innerHTML =
          '<div class="note-meta-bar">' + tagsHtml + '</div>' +
          '<h1 class="note-main-title">' + escapeHtml(note.title) + '</h1>' +
          '<div class="tldr-box"><div class="tldr-label">Inti Cepat</div><div>' + escapeHtml(note.tldr) + '</div></div>' +
          '<div class="note-content">' + note.html + '</div>' +
          '<div class="personal-pad">' +
            '<div class="personal-pad-head"><span>Catatan Tambahan Pribadi (otomatis tersimpan)</span><span class="save-status" id="padSaveStatus"></span></div>' +
            '<textarea class="personal-textarea" id="personalPadInput" placeholder="Tambahkan rangkuman versi sendiri, contoh soal dari dosen, atau pengingat singkat..."></textarea>' +
          '</div>';

        const padInput = document.getElementById('personalPadInput');
        const padStatus = document.getElementById('padSaveStatus');
        padInput.value = padVal;
        padInput.addEventListener('input', function () {
          state.scratchpads[note.id] = padInput.value;
          saveState();
          padStatus.textContent = 'Tersimpan';
          setTimeout(function () { if (padStatus) padStatus.textContent = ''; }, 1200);
        });

        const ribbonBtns = noteSheet.querySelectorAll('[data-font-idx]');
        if (ribbonBtns.length) {
          const rTitle = document.getElementById('ribbonTitle');
          const rDesc = document.getElementById('ribbonDesc');
          ribbonBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
              const idx = btn.getAttribute('data-font-idx');
              const info = fontTools[idx];
              if (!info) return;
              ribbonBtns.forEach(function (b) { b.classList.remove('active'); });
              btn.classList.add('active');
              rTitle.textContent = info.title;
              rDesc.textContent = info.desc;
            });
          });
        }
      }

      function renderAll() {
        renderSidebar();
        renderNoteList();
      }

      renderAll();
    
})();
