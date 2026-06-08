(async () => {
  const blogs = [
    {
      id: "614003507496",
      title: "The Future of Pet Parenting: Smart Tech for Your Furry Friends",
      content: `<p>As we move further into the digital age, technology isn't just for humans anymore. From automated feeders to interactive toys, smart tech is revolutionizing how we care for our beloved companions. Welcome to the future of pet parenting.</p><h3>The Rise of the Connected Pet</h3><p>Modern pet owners are busier than ever, and smart technology provides the peace of mind needed to ensure pets are healthy and happy, even when we aren't home. Devices like the <strong>WiFi Smart Pet Feeder (HD)</strong> allow you to schedule precise meal times and monitor your pet via a high-definition camera, ensuring they never miss a meal and you never miss a moment.</p><h3>Playtime Reimagined</h3><p>Boredom is a common issue for indoor pets, leading to anxiety and destructive behavior. Interactive gadgets like the <strong>Interactive Flopping Fish</strong> provide hours of mental stimulation and physical exercise. These toys mimic natural prey movements, keeping your cat or dog engaged and active.</p><h3>Health and Wellness at Your Fingertips</h3><p>Smart tech also extends to grooming and health monitoring. Investing in the right tools, such as the <strong>Pro-Clean Grooming Vacuum</strong>, makes maintenance easy and keeps your home clean, while ensuring your pet's coat remains in top condition.</p><p>Embracing smart tech isn't about replacing the human-animal bond—it's about enhancing it. By automating the routine and providing better stimulation, we can focus more on the quality time that truly matters.</p>`
    },
    {
      id: "614003573032",
      title: "Anxiety in Pets: Why a Calming Environment Matters",
      content: `<p>Pet anxiety is a real concern for many owners. Whether it's separation anxiety, noise phobias, or just the stress of a changing environment, how we design our pets' living spaces can make a world of difference.</p><h3>Creating a Sanctuary</h3><p>Every pet needs a safe space they can retreat to when they feel overwhelmed. A calming environment starts with the right furniture. Our <strong>Calming Donut Pet Bed</strong> is specifically designed to provide a sense of security, with its raised rim creating a cozy environment that allows pets to burrow and relax.</p><h3>Supportive Comfort</h3><p>For older pets or those with chronic stress, physical comfort is key to emotional well-being. The <strong>Memory Foam Orthopedic Bed</strong> provides superior joint support, reducing physical pain that can often exacerbate anxious behaviors. A well-rested pet is a calmer pet.</p><h3>Mindful Routine</h3><p>Beyond physical products, maintaining a consistent routine and a quiet atmosphere can help lower cortisol levels. By combining a supportive environment with positive reinforcement, we can help our furry friends lead a more peaceful, stress-free life.</p>`
    },
    {
      id: "614003540264",
      title: "Essential Safety Tips for Summer Pet Outings",
      content: `<p>Summer is a fantastic time for outdoor adventures with your pets, but it also brings unique challenges. From high temperatures to longer days, keeping your furry friends safe and comfortable requires a bit of extra planning.</p><h3>Hydration is #1</h3><p>Heatstroke can happen quickly, even on relatively mild summer days. Always carry a reliable source of fresh water. Our <strong>4-in-1 Portable Water Bottle</strong> is the ultimate travel companion, featuring a built-in bowl, food storage, and even a poop bag dispenser for ultimate convenience during long walks or hikes.</p><h3>High Visibility for Late Evening Walks</h3><p>Summer means longer days and often, later evening walks to avoid the peak heat. Ensure your pet is always visible to traffic and other walkers with the <strong>Waterproof LED Safety Collar</strong>. Its bright glow ensures you never lose sight of your companion, whether you're at the beach or a campsite.</p><h3>Keep That Coat Cool</h3><p>A well-groomed coat is a cooler coat. Regularly removing loose fur and mats allows for better airflow and helps your pet regulate their body temperature. The <strong>Self-Cleaning Slicker Brush</strong> makes daily grooming a breeze, keeping your pet's coat smooth and healthy throughout the season.</p><p>By following these simple safety steps, you and your pets can make the most of the summer sunshine together safely.</p>`
    }
  ];

  for (const blog of blogs) {
      // Navigate to edit page
      window.location.href = `https://admin.shopify.com/store/u8knnu-z0/content/articles/${blog.id}`;
      // Wait for load
      await new Promise(r => {
          const check = () => {
              if (document.querySelector('input[id^="PolarisTextField"]')) r();
              else setTimeout(check, 500);
          };
          check();
      });
      
      // Update Title
      const titleInput = document.querySelector('input[id^="PolarisTextField"]');
      titleInput.value = blog.title;
      titleInput.dispatchEvent(new Event('input', { bubbles: true }));
      titleInput.dispatchEvent(new Event('change', { bubbles: true }));
      
      // Update Content
      const iframe = document.querySelector('iframe');
      if (iframe) {
        const doc = iframe.contentDocument || iframe.contentWindow.document;
        doc.body.innerHTML = blog.content;
        doc.body.dispatchEvent(new Event('input', { bubbles: true }));
      }
      
      // Set Visible
      const radios = Array.from(document.querySelectorAll('input[type="radio"]'));
      const visibleRadio = radios.find(r => r.value === 'VISIBLE' || r.nextSibling?.textContent?.includes('可见'));
      if (visibleRadio) visibleRadio.click();
      
      // Save
      await new Promise(r => setTimeout(r, 1000));
      const saveBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('节省') || b.textContent.includes('Save'));
      if (saveBtn) saveBtn.click();
      
      // Wait for save and navigate back (or next)
      await new Promise(r => setTimeout(r, 3000));
  }
  
  return { success: true };
})()