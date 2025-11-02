// Background service worker for GrowApply extension

chrome.runtime.onInstalled.addListener(() => {
  console.log('🌱 GrowApply extension installed');
});

// Listen for messages from content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'JOB_APPLICATION_DETECTED') {
    console.log('Job application detected:', request.data);
    // TODO: Send to API endpoint
    sendResponse({ success: true });
  }
  return true;
});
