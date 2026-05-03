chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type !== "CAPTURE_VISIBLE_TAB") {
        return;
    }

    chrome.tabs.captureVisibleTab(null, { format: "png" }, (dataUrl) => {
        if (chrome.runtime.lastError) {
            sendResponse({
                ok: false,
                error: chrome.runtime.lastError.message,
            });
            return;
        }

        const timestamp = new Date()
            .toISOString()
            .replace(/[:.]/g, "-");

        chrome.downloads.download(
            {
                url: dataUrl,
                filename: `screenshot-${timestamp}.png`,
                saveAs: false,
            },
            (downloadId) => {
                if (chrome.runtime.lastError) {
                    sendResponse({
                        ok: false,
                        error: chrome.runtime.lastError.message,
                    });
                    return;
                }

                sendResponse({
                    ok: true,
                    downloadId,
                });
            }
        );
    });

    return true;
});