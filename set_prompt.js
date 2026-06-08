(async () => {
  const promptText = "Extreme close-up, hand touching ancient jade artifact, golden energy flowing through carvings, museum exhibition, slow motion, hyper-detailed, 4K.";
  const textarea = document.querySelector('textarea.el-textarea__inner');
  if (textarea) {
    textarea.value = '';
    textarea.value = promptText;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    textarea.dispatchEvent(new Event('change', { bubbles: true }));
    return { success: true };
  }
  return { success: false, message: "Textarea not found" };
})()