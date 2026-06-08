(async () => {
  const products = [
    { title: "Hugo Essentials™ Women's Trendy Two Piece Set", price: "39.99", inventory: 100, image: "https://s.alicdn.com/@sc04/kf/H0033cb3b43064707acd92e18c44714a2y.jpg" },
    { title: "Hugo Essentials™ Unisex Heavyweight Hoodie", price: "44.99", inventory: 100, image: "https://s.alicdn.com/@sc04/kf/H3e04d0e6fcf14b70b4a00d21f7c75ee4w.jpg" },
    { title: "Hugo Essentials™ Women's Half Zip Hoodie Set", price: "49.99", inventory: 100, image: "https://s.alicdn.com/@sc04/kf/H1a15df39297a4bf29aeea1e2bdc70959L.jpg" },
    { title: "Hugo Essentials™ Custom Blank Tracksuit", price: "39.99", inventory: 100, image: "https://s.alicdn.com/@sc04/kf/Heab32e46fc894b16b4fbdd2712864fd56.jpg" },
    { title: "Hugo Essentials™ Office Lady Temperament Dress", price: "39.99", inventory: 100, image: "https://s.alicdn.com/@sc04/kf/Hca9b2c81888642e79522db63e3d8681bO.jpg" },
    { title: "Hugo Essentials™ Striped Knitted Two Piece Set", price: "34.99", inventory: 100, image: "https://s.alicdn.com/@sc04/kf/H87e052d665924e8792d41fd7efa512b42.jpg" }
  ];

  // We are already on the product list page.
  // Filling the form 6 times by navigating to /products/new is reliable.
  
  for (const product of products) {
    window.location.href = "https://admin.shopify.com/store/hugo-essentials/products/new";
    // This will cause a navigation and the script will stop.
    // I need to use the agent's sequential execution.
    return { next: product };
  }
})()
