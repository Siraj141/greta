import fetch from "node-fetch";

export default async function handler(req, res) {
  const userAgent = req.headers["user-agent"] || "";

  if (/facebookexternalhit/i.test(userAgent)) {
    // Serve HTML to Facebook bot
    const response = await fetch("https://ag.cmslo.org/top-5-hospitals-in-chennai-cmslo/");
    const html = await response.text();
    
    res.setHeader("Content-Type", "text/html");
    return res.status(200).send(html);
  } else {
    // Redirect normal users to Firebase
    return res.redirect(302, "https://instagramreels-e0ec3.web.app");
  }
}