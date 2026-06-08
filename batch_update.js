
(async () => {
    const urls = [
        "https://admin.shopify.com/store/u8knnu-z0/products/10197861957928",
        "https://admin.shopify.com/store/u8knnu-z0/products/10197861892392",
        "https://admin.shopify.com/store/u8knnu-z0/products/10197861826856",
        "https://admin.shopify.com/store/u8knnu-z0/products/10197861794088",
        "https://admin.shopify.com/store/u8knnu-z0/products/10197861400872",
        "https://admin.shopify.com/store/u8knnu-z0/products/10197861335336"
    ];
    
    for (const url of urls) {
        console.log(`Processing ${url}`);
        // This script will be run on EACH page manually because I can't await navigate in browser.console
    }
})();
