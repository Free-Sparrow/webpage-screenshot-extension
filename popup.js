const captureBtn = document.getElementById("captureBtn");
const statusEl = document.getElementById("status");

captureBtn.addEventListener("click", async () => {
    captureBtn.disabled = true;
    statusEl.textContent = "正在截图...";

    chrome.runtime.sendMessage({ type: "CAPTURE_VISIBLE_TAB" }, (response) => {
        captureBtn.disabled = false;

        if (chrome.runtime.lastError) {
            statusEl.textContent = `截图失败：${chrome.runtime.lastError.message}`;
            return;
        }

        if (!response || !response.ok) {
            statusEl.textContent = `截图失败：${response?.error || "未知错误"}`;
            return;
        }

        statusEl.textContent = "截图已保存到下载目录。";
    });
});
