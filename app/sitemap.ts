export default function sitemap() {
    const site = "https://threatxbd.vercel.app";

    return [
        { url: site },
        { url: `${site}/en/facebook-appeal-pending` },
        { url: `${site}/en/facebook-account-suspended` },
        { url: `${site}/en/facebook-account-disabled` },
        { url: `${site}/en/facebook-account-locked` },
    ];
}