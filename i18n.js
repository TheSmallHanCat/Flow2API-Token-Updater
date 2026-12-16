// i18n.js - Lightweight bilingual localization (zh-CN / en) for Flow2API Token Updater
(() => {
    'use strict';

    const STORAGE_KEY = 'uiLanguage';
    const MESSAGES = {
        'zh-CN': {
            'loadingSyncState': '正在读取同步状态...',
            'apiUrlLabel': '连接接口',
            'apiUrlHint': '从Flow2API管理后台的"插件连接配置"中复制',
            'connectionTokenLabel': '连接Token',
            'connectionTokenPlaceholder': '输入连接Token',
            'connectionTokenHint': '仅保存在当前浏览器，不会通过Chrome同步',
            'loginAccountLabel': 'Google账号',
            'loginAccountHint': '用于稳定更新同一账号，避免Cookie变化后被识别为新账号',
            'refreshIntervalLabel': '刷新间隔（分钟）',
            'refreshIntervalHint': '建议设置为60分钟（1小时）',
            'saveBtn': '保存配置',
            'testBtn': '立即测试',
            'logsBtn': '📋 查看日志',
            'usageTitle': '📌 使用说明：',
            'usageStep1': '1. 在Flow2API管理后台获取连接接口和Token',
            'usageStep2': '2. 填写配置并保存',
            'usageStep3': '3. 填写当前Flow账号邮箱，确保持续更新同一账号',
            'usageStep4': '4. 插件将定时同步新版Flow登录态到Flow2API系统',
            'errInvalidApiUrl': '连接接口格式无效',
            'errInvalidProtocol': '连接接口仅支持 HTTP 或 HTTPS',
            'errUrlCredentials': '连接接口中不能包含用户名或密码',
            'errEmptyToken': '请输入连接Token',
            'errInvalidEmail': '请输入有效的Google账号邮箱',
            'errInvalidInterval': '刷新间隔必须在1-1440分钟之间',
            'notSyncedYet': '尚未执行同步',
            'unknownTime': '时间未知',
            'lastSyncSucceeded': '最近同步成功',
            'lastSyncFailed': '最近同步失败',
            'errPermissionDenied': '需要授权访问Flow2API服务地址',
            'confirmInsecureHttp': '该地址使用非本机 HTTP 连接，Google 登录 Cookie 和连接 Token 将以明文传输。建议先为 Flow2API 配置 HTTPS。\n\n确定仍要使用该地址吗？',
            'errSaveCancelled': '已取消保存，请改用HTTPS地址',
            'errSaveFailed': '配置保存失败',
            'errLoadFailed': '配置读取失败',
            'statusLoadFailed': '配置读取失败：{error}',
            'statusSaving': '正在保存配置...',
            'statusSaveSuccess': '配置保存成功',
            'statusSyncing': '正在保存配置并同步登录态...',
            'errSyncFailed': '同步失败',
            'actionAdded': '已添加账号',
            'actionUpdated': '已更新账号',
            'statusSyncSuccess': '同步成功：{action}',
            'statusSyncFailed': '同步失败：{error}',
            'logsPageTitle': '日志查看 - Flow2API Token Updater',
            'logsHeading': '📋 日志查看',
            'refreshBtn': '🔄 刷新',
            'clearBtn': '🗑️ 清空',
            'backBtn': '← 返回',
            'loading': '加载中...',
            'yesterday': '昨天 {time}',
            'noLogs': '暂无日志记录',
            'errLoadLogs': '日志读取失败',
            'confirmClearLogs': '确定要清空所有日志吗？',
            'errClearLogs': '日志清空失败',
        },
        'en': {
            'loadingSyncState': 'Loading sync status...',
            'apiUrlLabel': 'API URL',
            'apiUrlHint': 'Copy from Flow2API Admin Panel → Plugin Connection Settings',
            'connectionTokenLabel': 'Connection Token',
            'connectionTokenPlaceholder': 'Enter Connection Token',
            'connectionTokenHint': 'Stored locally in this browser only (not synced via Chrome)',
            'loginAccountLabel': 'Google Account Email',
            'loginAccountHint': 'Keeps updates tied to the same account even when cookies rotate',
            'refreshIntervalLabel': 'Refresh Interval (minutes)',
            'refreshIntervalHint': 'Recommended: 60 minutes (1 hour)',
            'saveBtn': 'Save Settings',
            'testBtn': 'Sync Now',
            'logsBtn': '📋 View Logs',
            'usageTitle': '📌 How to Use:',
            'usageStep1': '1. Get the API URL and Connection Token from the Flow2API Admin Panel',
            'usageStep2': '2. Enter your settings and click Save',
            'usageStep3': '3. Enter your Google Flow account email to keep updates tied to the same account',
            'usageStep4': '4. The extension will automatically sync your Flow session cookies to Flow2API',
            'errInvalidApiUrl': 'Invalid API URL format',
            'errInvalidProtocol': 'API URL must use HTTP or HTTPS',
            'errUrlCredentials': 'API URL must not contain a username or password',
            'errEmptyToken': 'Please enter the Connection Token',
            'errInvalidEmail': 'Please enter a valid Google account email',
            'errInvalidInterval': 'Refresh interval must be between 1 and 1440 minutes',
            'notSyncedYet': 'Not synced yet',
            'unknownTime': 'Unknown time',
            'lastSyncSucceeded': 'Last sync succeeded',
            'lastSyncFailed': 'Last sync failed',
            'errPermissionDenied': 'Permission to access the Flow2API server URL is required',
            'confirmInsecureHttp': 'This URL uses non-local HTTP. Your Google login cookies and Connection Token will be sent in plaintext. HTTPS is recommended for remote servers.\n\nContinue anyway?',
            'errSaveCancelled': 'Save cancelled. Please use an HTTPS URL.',
            'errSaveFailed': 'Failed to save settings',
            'errLoadFailed': 'Failed to load settings',
            'statusLoadFailed': 'Failed to load settings: {error}',
            'statusSaving': 'Saving settings...',
            'statusSaveSuccess': 'Settings saved successfully',
            'statusSyncing': 'Saving settings and syncing session...',
            'errSyncFailed': 'Sync failed',
            'actionAdded': 'Account added',
            'actionUpdated': 'Account updated',
            'statusSyncSuccess': 'Sync succeeded: {action}',
            'statusSyncFailed': 'Sync failed: {error}',
            'logsPageTitle': 'Logs - Flow2API Token Updater',
            'logsHeading': '📋 Sync Logs',
            'refreshBtn': '🔄 Refresh',
            'clearBtn': '🗑️ Clear',
            'backBtn': '← Back',
            'loading': 'Loading...',
            'yesterday': 'Yesterday {time}',
            'noLogs': 'No logs yet',
            'errLoadLogs': 'Failed to load logs',
            'confirmClearLogs': 'Are you sure you want to clear all logs?',
            'errClearLogs': 'Failed to clear logs',
        }
    };

    let currentLocale = 'zh-CN';

    function normalizeLocale(value) {
        const text = String(value || '').toLowerCase();
        if (/^en(?:-|$)/.test(text)) return 'en';
        if (/^zh(?:-|$)/.test(text)) return 'zh-CN';
        return null;
    }

    function detectBrowserLocale() {
        const candidates = navigator.languages || [navigator.language];
        for (const lang of candidates) {
            const match = normalizeLocale(lang);
            if (match) return match;
        }
        return 'zh-CN';
    }

    function t(key, params = {}) {
        const table = MESSAGES[currentLocale] || MESSAGES['zh-CN'];
        const template = table[key] ?? MESSAGES['zh-CN'][key] ?? key;
        return String(template).replace(/\{(\w+)\}/g, (match, name) =>
            Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match
        );
    }

    function apply(root = document) {
        document.documentElement.lang = currentLocale;
        root.querySelectorAll('[data-i18n]').forEach((el) => {
            el.textContent = t(el.getAttribute('data-i18n'));
        });
        root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
        });
        const titleEl = document.querySelector('title[data-i18n]');
        if (titleEl) {
            document.title = t(titleEl.getAttribute('data-i18n'));
        }
        const toggleBtn = document.getElementById('langToggleBtn');
        if (toggleBtn) {
            toggleBtn.textContent = currentLocale === 'zh-CN' ? 'EN' : '中文';
            toggleBtn.title = currentLocale === 'zh-CN' ? 'Switch to English' : '切换为中文';
        }
    }

    function getDateLocale() {
        return currentLocale === 'en' ? 'en-US' : 'zh-CN';
    }

    async function init() {
        try {
            const stored = await chrome.storage.local.get(STORAGE_KEY);
            currentLocale = normalizeLocale(stored[STORAGE_KEY]) || detectBrowserLocale();
        } catch (_) {
            currentLocale = detectBrowserLocale();
        }
        apply();
        return currentLocale;
    }

    async function setLocale(locale) {
        currentLocale = normalizeLocale(locale) || 'zh-CN';
        try {
            await chrome.storage.local.set({ [STORAGE_KEY]: currentLocale });
        } catch (_) {
            // Ignore storage errors if unavailable
        }
        apply();
        return currentLocale;
    }

    window.FlowI18n = {
        init,
        setLocale,
        getLocale: () => currentLocale,
        getDateLocale,
        t,
        apply,
        MESSAGES,
    };
})();
