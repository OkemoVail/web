// ─── Profile & Onboarding ──────────────────────────────────────

window.handleProfilePicUpload = (e) => window.PhotoEditor.chooseFile(e);

window.handleOnboardingPfp = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        window.settings.userPic = ev.target.result;
        document.getElementById('onboarding-pfp-preview').innerHTML = `<img src="${window.settings.userPic}" class="w-full h-full object-cover">`;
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
        if (window.settings.userPic) {
            // The crop mask is responsive, while its source image is 280px
            // high. Scale the whole preview coordinate system into the avatar.
            const previewSize = window.settings.pfpPreviewSize || 280;
            const ratio = size / previewSize, scale = window.settings.pfpScale || 1.0;
            const tx = (window.settings.pfpX || 0) * ratio, ty = (window.settings.pfpY || 0) * ratio;
            targetEl.className = 'rounded-full relative overflow-hidden';
            targetEl.style.width = size + 'px';
            targetEl.style.height = size + 'px';
            targetEl.style.padding = '0';
            targetEl.innerHTML = `<div class="relative overflow-hidden rounded-full bg-black" style="width:100%;height:100%;"><img src="${window.settings.userPic}" class="absolute left-1/2 top-1/2" style="max-width:none; height:${280 * ratio}px; transform: translate(-50%, -50%) translate(${tx}px, ${ty}px) scale(${scale});"></div>`;
        } else {
            targetEl.className = `w-full h-full rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 flex items-center justify-center relative overflow-hidden`;
            if (!isHighRes) {
                targetEl.style.width = size + 'px';
                targetEl.style.height = size + 'px';
            }
            targetEl.style.padding = '5px';
            targetEl.innerHTML = typeof UNIQUE_SVG_SAGA !== 'undefined'
                ? UNIQUE_SVG_SAGA
                : currentName[0].toUpperCase();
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
