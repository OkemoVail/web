// ─── Profile & Onboarding ──────────────────────────────────────

// Assign image URLs as DOM properties, never interpolate saved profile data as HTML.
window.profileImageUrl = (value) => {
    if (typeof value !== 'string') return '';
    try {
        const url = new URL(value);
        if ((url.protocol === 'https:' || url.protocol === 'http:') && !url.username && !url.password) return url.href;
        if (url.protocol === 'data:' && /^data:image\/(?:png|jpeg|gif|webp|avif);base64,/i.test(value)) return value;
    } catch (_) {}
    return '';
};

window.handleProfilePicUpload = (e) => window.PhotoEditor.chooseFile(e);

window.handleOnboardingPfp = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        window.settings.userPic = ev.target.result;
        const image = document.createElement('img');
        image.className = 'w-full h-full object-cover';
        image.alt = '';
        image.referrerPolicy = 'no-referrer';
        image.src = window.profileImageUrl(window.settings.userPic);
        document.getElementById('onboarding-pfp-preview').replaceChildren(image);
        window.updateProfileUI();
    };
    reader.readAsDataURL(file);
};

window.continueAsGuest = () => {
    window.settings.userName = "Guest";
    window.settings.userPic = "";
    window.updateProfileUI();
    window.finalizeOnboarding();
};

window.completeOnboarding = () => {
    const nameInput = document.getElementById('onboarding-name');
    const name = nameInput.value.trim();
    if (!name) {
        nameInput.classList.add('border-red-500');
        return;
    }
    window.settings.userName = name;
    window.updateProfileUI();
    if (typeof window.syncProfileToCloud === 'function') window.syncProfileToCloud();
    window.finalizeOnboarding();
};

window.goToSettingsLogin = () => {
    if (window.els.onboarding) {
        window.els.onboarding.classList.add('hidden');
        document.body.classList.remove('onboarding-active');
    }
    window.toggleSettingsPanel();
    window.openSettingsTab('profile');
};

window.finalizeOnboarding = () => {
    window.settings.hasCompletedTutorial = true;
    window.saveSettings();
    window.els.onboarding.style.opacity = '0';
    setTimeout(() => {
        window.els.onboarding.classList.add('hidden');
        document.body.classList.remove('onboarding-active');
        window.updateProfileUI();
        window.render();
    }, 400);
};

window.updateProfileUI = () => {
    const currentName = window.settings.userName || "Guest";
    const dict = window.translations[window.settings.lang || 'en'];
    if (window.els.sidebarName) window.els.sidebarName.innerText = currentName === "Guest" ? (dict.onboarding_guest) : currentName;

    const renderAvatar = (targetEl, size, isHighRes) => {
        if (!targetEl) return;
        const photo = window.profileImageUrl(window.settings.userPic);
        if (photo) {
            // The crop mask is responsive, while its source image is 280px
            // high. Scale the whole preview coordinate system into the avatar.
            const previewSize = window.settings.pfpPreviewSize || 280;
            const ratio = size / previewSize, scale = window.settings.pfpScale || 1.0;
            const tx = (window.settings.pfpX || 0) * ratio, ty = (window.settings.pfpY || 0) * ratio;
            targetEl.className = 'rounded-full relative overflow-hidden';
            targetEl.style.width = size + 'px';
            targetEl.style.height = size + 'px';
            targetEl.style.padding = '0';
            const mask = document.createElement('div');
            mask.className = 'relative overflow-hidden rounded-full bg-black';
            mask.style.width = mask.style.height = '100%';
            const image = document.createElement('img');
            image.className = 'absolute left-1/2 top-1/2';
            image.alt = '';
            image.referrerPolicy = 'no-referrer';
            image.src = photo;
            image.style.maxWidth = 'none';
            image.style.height = 280 * ratio + 'px';
            image.style.transform = `translate(-50%, -50%) translate(${tx}px, ${ty}px) scale(${scale})`;
            mask.appendChild(image);
            targetEl.replaceChildren(mask);
        } else {
            targetEl.className = `w-full h-full rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 flex items-center justify-center relative overflow-hidden`;
            if (!isHighRes) {
                targetEl.style.width = size + 'px';
                targetEl.style.height = size + 'px';
            }
            targetEl.style.padding = '5px';
            if (typeof UNIQUE_SVG_SAGA !== 'undefined') targetEl.innerHTML = UNIQUE_SVG_SAGA;
            else targetEl.textContent = currentName[0].toUpperCase();
        }
    };

    renderAvatar(window.els.avatarDisplay, 32);
    renderAvatar(window.els.miniAvatarDisplay, 32);
    renderAvatar(document.getElementById('pfp-settings-preview'), 80);

    const settingsNameInput = document.getElementById('settings-name-input-new');
    if (settingsNameInput) {
        settingsNameInput.value = window.settings.userName || '';
    }

    const sidebarCardName = document.getElementById('settings-sidebar-name-card');
    if (sidebarCardName) sidebarCardName.innerText = currentName;

    const sidebarCardPfp = document.getElementById('settings-sidebar-pfp-card');
    if (sidebarCardPfp) renderAvatar(sidebarCardPfp, 48, true);



    if (window.renderThemes) window.renderThemes();
};
