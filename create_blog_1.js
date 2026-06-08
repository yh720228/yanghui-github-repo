(async () => {
  const title = "The Future of Pet Parenting: Smart Tech for Your Furry Friends";
  const content = `<p>As we move further into the digital age, technology isn't just for humans anymore. From automated feeders to interactive toys, smart tech is revolutionizing how we care for our beloved companions. Welcome to the future of pet parenting.</p>
<h3>The Rise of the Connected Pet</h3>
<p>Modern pet owners are busier than ever, and smart technology provides the peace of mind needed to ensure pets are healthy and happy, even when we aren't home. Devices like the <strong>WiFi Smart Pet Feeder (HD)</strong> allow you to schedule precise meal times and monitor your pet via a high-definition camera, ensuring they never miss a meal and you never miss a moment.</p>
<h3>Playtime Reimagined</h3>
<p>Boredom is a common issue for indoor pets, leading to anxiety and destructive behavior. Interactive gadgets like the <strong>Interactive Flopping Fish</strong> provide hours of mental stimulation and physical exercise. These toys mimic natural prey movements, keeping your cat or dog engaged and active.</p>
<h3>Health and Wellness at Your Fingertips</h3>
<p>Smart tech also extends to grooming and health monitoring. Investing in the right tools, such as the <strong>Pro-Clean Grooming Vacuum</strong>, makes maintenance easy and keeps your home clean, while ensuring your pet's coat remains in top condition.</p>
<p>Embracing smart tech isn't about replacing the human-animal bond—it's about enhancing it. By automating the routine and providing better stimulation, we can focus more on the quality time that truly matters.</p>`;

  // Find title input
  const titleInput = document.querySelector('input[placeholder="例如：关于我们的新产品的说明"]'); // Common placeholder for Shopify title
  if (!titleInput) {
      // Try by name or ID if possible
      const allInputs = document.querySelectorAll('input');
      for (const input of allInputs) {
          if (input.name === 'article[title]' || input.id === 'article-title' || input.id.includes('title')) {
              input.value = title;
              input.dispatchEvent(new Event('input', { bubbles: true }));
              break;
          }
      }
  } else {
      titleInput.value = title;
      titleInput.dispatchEvent(new Event('input', { bubbles: true }));
  }

  // Find rich text editor (Shopify uses an iframe for the editor)
  const iframe = document.querySelector('iframe');
  if (iframe) {
      const doc = iframe.contentDocument || iframe.contentWindow.document;
      doc.body.innerHTML = content;
      doc.body.dispatchEvent(new Event('input', { bubbles: true }));
  }

  return { success: true };
})()