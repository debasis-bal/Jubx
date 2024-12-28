const { SitemapStream, streamToPromise } = require("sitemap");
const { createWriteStream } = require("fs");

// List of static URLs
const staticUrls = [
  { url: "/", changefreq: "daily", priority: 1.0 },
  { url: "/indetails", changefreq: "weekly", priority: 0.8 },
  { url: "/about-us", changefreq: "monthly", priority: 0.7 },
  { url: "/service", changefreq: "monthly", priority: 0.7 },
  { url: "/contact", changefreq: "monthly", priority: 0.7 },
  { url: "/privacy-policy", changefreq: "monthly", priority: 0.7 },
  { url: "/terms-and-conditions", changefreq: "monthly", priority: 0.7 },
  { url: "/careers", changefreq: "monthly", priority: 0.7 },
  { url: "/properties", changefreq: "monthly", priority: 0.7 },
  { url: "/featured", changefreq: "monthly", priority: 0.7 },

  { url: "/property/:slug", changefreq: "monthly", priority: 0.7 },
  { url: "/gallery", changefreq: "monthly", priority: 0.7 },
  { url: "/login", changefreq: "monthly", priority: 0.7 },
  { url: "/signup", changefreq: "monthly", priority: 0.7 },
  { url: "/logout", changefreq: "monthly", priority: 0.7 },
  // Add more static URLs as needed
];

// Function to fetch dynamic URLs (if any)
// Example: Fetch URLs from an API or database
async function fetchDynamicUrls() {
  try {
    const response = await fetch(
      `https://agentnetwork.co.in/api/asset/resell/dynamic-urls`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );

    if (response.status === 200) {
      const json = await response.json();

      if (json.data.length > 0) {
        return json.data;
        // console.log(parsedData);
      } else {
        return [];
      }
    } else {
      return [];
    }
  } catch (e) {
    return [];
  }
}

(async () => {
  try {
    const sitemapStream = new SitemapStream({
      hostname: "https://resell.properties",
    });
    const writeStream = createWriteStream("./public/sitemap.xml");

    sitemapStream.pipe(writeStream);

    // Add static URLs to the sitemap
    staticUrls.forEach((url) => sitemapStream.write(url));

    // Fetch and add dynamic URLs to the sitemap
    const dynamicUrls = await fetchDynamicUrls();
    dynamicUrls.forEach((url) => sitemapStream.write(url));

    sitemapStream.end();

    await streamToPromise(sitemapStream);

    console.log("Sitemap generated successfully");
  } catch (error) {
    console.error("Error generating sitemap:", error);
  }
})();
