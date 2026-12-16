// popup.js - Chrome扩展配置界面脚本

let statusTimer = null;
let approvedInsecureOrigin = '';
let lastSyncSnapshot = null;

function t(key, params) {
    return window.FlowI18n ? window.FlowI18n.t(key, params) : key;
}

function sendMessage(request) {
    return new Promise((resolve, reject) => {
        chrome.runtime.sendMessage(request, (response) => {
            if (chrome.runtime.lastError) {
                reject(new Error(chrome.runtime.lastError.message));
                return;
            }
            resolve(response);
        });
    });
}

function normalizeApiUrl(value) {
    let url;
    try {
        url = new URL(String(value || '').trim());
    } catch (error) {
        throw new Error(t('errInvalidApiUrl'));
    }
    if (!['http:', 'https:'].includes(url.protocol)) {
        throw new Error(t('errInvalidProtocol'));
    }
    if (url.username || url.password) {
        throw new Error(t('errUrlCredentials'));
    }
    url.hash = '';
    url.search = '';
    if (!url.pathname || url.pathname === '/') {
        url.pathname = '/api/plugin/update-token';
    }
    return url.toString();
}

function insecureRemoteOrigin(value) {
    const url = new URL(value);
    const hostname = url.hostname.toLowerCase();
    const loopback = hostname === 'localhost'
        || hostname === '127.0.0.1'
        || hostname === '[::1]';
    return url.protocol === 'http:' && !loopback ? url.origin : '';
}

function getFormConfig() {
    const apiUrl = normalizeApiUrl(document.getElementById('apiUrl').value);
    const connectionToken = document.getElementById('connectionToken').value.trim();
    const loginAccount = document.getElementById('loginAccount').value.trim().toLowerCase();
    const refreshInterval = Number.parseInt(
        document.getElementById('refreshInterval').value,
        10
    );

    if (!connectionToken) {
        throw new Error(t('errEmptyToken'));
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginAccount)) {
        throw new Error(t('errInvalidEmail'));
    }
    if (!Number.isInteger(refreshInterval) || refreshInterval < 1 || refreshInterval > 1440) {
        throw new Error(t('errInvalidInterval'));
    }

    return { apiUrl, connectionToken, loginAccount, refreshInterval };
}

function setBusy(busy) {
    document.getElementById('saveBtn').disabled = busy;
    document.getElementById('testBtn').disabled = busy;
}

function renderLastSync(lastSync) {
    lastSyncSnapshot = lastSync;
    const state = document.getElementById('lastSync');
    if (!lastSync || !lastSync.timestamp) {
        state.textContent = t('notSyncedYet');
        state.className = 'sync-state';
        return;
    }
    const date = new Date(lastSync.timestamp);
    const dateLocale = window.FlowI18n ? window.FlowI18n.getDateLocale() : 'zh-CN';
    const time = Number.isNaN(date.getTime()) ? t('unknownTime') : date.toLocaleString(dateLocale);
    state.textContent = `${lastSync.success ? t('lastSyncSucceeded') : t('lastSyncFailed')} · ${time}\n${lastSync.message || ''}`.trim();
    state.className = `sync-state ${lastSync.success ? 'success' : 'error'}`;
}

async function requestApiPermission(apiUrl) {
    const url = new URL(apiUrl);
    const originPattern = `${url.protocol}//${url.hostname}/*`;
    const granted = await chrome.permissions.request({ origins: [originPattern] });
    if (!granted) {
        throw new Error(t('errPermissionDenied'));
    }
}

async function saveCurrentConfig() {
    const config = getFormConfig();
    const insecureOrigin = insecureRemoteOrigin(config.apiUrl);
    if (insecureOrigin && approvedInsecureOrigin !== insecureOrigin) {
        const approved = confirm(t('confirmInsecureHttp'));
        if (!approved) {
            throw new Error(t('errSaveCancelled'));
        }
    }
    approvedInsecureOrigin = insecureOrigin;
    config.insecureHttpOrigin = insecureOrigin;
    await requestApiPermission(config.apiUrl);
    const response = await sendMessage({ action: 'saveConfig', config });
    if (!response || !response.success) {
        throw new Error(response && response.error || t('errSaveFailed'));
    }
    document.getElementById('apiUrl').value = response.config.apiUrl;
    document.getElementById('loginAccount').value = response.config.loginAccount;
    return response.config;
}

async function loadConfig() {
    const response = await sendMessage({ action: 'getConfig' });
    if (!response || !response.success) {
        throw new Error(response && response.error || t('errLoadFailed'));
    }
    const config = response.config || {};
    document.getElementById('apiUrl').value = config.apiUrl || '';
    document.getElementById('connectionToken').value = config.connectionToken || '';
    document.getElementById('loginAccount').value = config.loginAccount || '';
    document.getElementById('refreshInterval').value = config.refreshInterval || 60;
    approvedInsecureOrigin = response.config.insecureHttpOrigin || '';
    renderLastSync(response.lastSync);
}

document.addEventListener('DOMContentLoaded', async () => {
    if (window.FlowI18n) {
        await window.FlowI18n.init();
    }

    const langToggleBtn = document.getElementById('langToggleBtn');
    if (langToggleBtn && window.FlowI18n) {
        langToggleBtn.addEventListener('click', async () => {
            const next = window.FlowI18n.getLocale() === 'zh-CN' ? 'en' : 'zh-CN';
            await window.FlowI18n.setLocale(next);
            renderLastSync(lastSyncSnapshot);
        });
    }

    try {
        await loadConfig();
    } catch (error) {
        showStatus(t('statusLoadFailed', { error: error.message }), 'error', false);
    }

    document.getElementById('saveBtn').addEventListener('click', async () => {
        setBusy(true);
        showStatus(t('statusSaving'), 'info', false);
        try {
            await saveCurrentConfig();
            showStatus(t('statusSaveSuccess'), 'success');
        } catch (error) {
            showStatus(error.message, 'error', false);
        } finally {
            setBusy(false);
        }
    });

    document.getElementById('testBtn').addEventListener('click', async () => {
        setBusy(true);
        showStatus(t('statusSyncing'), 'info', false);
        try {
            await saveCurrentConfig();
            const response = await sendMessage({ action: 'testNow' });
            if (!response || !response.success) {
                throw new Error(response && response.error || t('errSyncFailed'));
            }
            const actionText = response.action === 'added' ? t('actionAdded') : t('actionUpdated');
            showStatus(`${t('statusSyncSuccess', { action: actionText })}\n${response.message || ''}`.trim(), 'success', false);
            renderLastSync({
                timestamp: new Date().toISOString(),
                success: true,
                message: response.message || actionText
            });
        } catch (error) {
            showStatus(t('statusSyncFailed', { error: error.message }), 'error', false);
            renderLastSync({
                timestamp: new Date().toISOString(),
                success: false,
                message: error.message
            });
        } finally {
            setBusy(false);
        }
    });

    document.getElementById('logsBtn').addEventListener('click', () => {
        window.location.href = 'logs.html';
    });
});

function showStatus(message, type, autoHide = true) {
    const statusEl = document.getElementById('status');
    if (statusTimer) {
        clearTimeout(statusTimer);
        statusTimer = null;
    }
    statusEl.textContent = message;
    statusEl.className = `status ${type}`;
    statusEl.style.display = 'block';

    if (autoHide) {
        statusTimer = setTimeout(() => {
            statusEl.style.display = 'none';
            statusTimer = null;
        }, 5000);
    }
}
