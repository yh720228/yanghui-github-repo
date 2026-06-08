(async () => {
  const inputs = document.querySelectorAll('input[type="text"]');
  for (const input of inputs) {
      if (input.placeholder?.includes('例如') || input.id.includes('title')) {
          input.focus();
          input.value = "The Future of Pet Parenting: Smart Tech for Your Furry Friends";
          input.dispatchEvent(new Event('input', { bubbles: true }));
          input.dispatchEvent(new Event('change', { bubbles: true }));
          return { success: true, id: input.id };
      }
  }
  return { error: 'Not found' };
})()