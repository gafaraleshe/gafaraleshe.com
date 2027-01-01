/*
 * The look of the shop's emails: the GA logo on the seven shades of
 * Deepglass, fading into a black page. Mail apps ignore stylesheets and modern layout, hence the
 * tables and inline styles.
 */

const SITE = "https://www.gafaraleshe.com";
const FONT =
  "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;";

/** Values go in as HTML, so never pass anything a visitor typed. */
export function emailHtml({
  preview,
  title,
  intro,
  code,
  button,
  sections = [],
  footer,
}: {
  /** The line inboxes show after the subject. */
  preview: string;
  title: string;
  intro: string;
  /** A discount code, set large. */
  code?: string;
  button: { label: string; href: string };
  sections?: { heading: string; text: string }[];
  footer: string;
}) {
  const row = (html: string, style: string) =>
    `<tr><td style="${FONT}padding:0 32px;${style}">${html}</td></tr>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>${title}</title>
</head>
<body style="margin:0;padding:0;background:#000000;">
<div style="display:none;max-height:0;overflow:hidden;">${preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#000000" style="background:#000000;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">
<tr><td><img src="${SITE}/brand/email-header.jpg" width="600" alt="Gafar Aleshe" style="display:block;width:100%;height:auto;border:0;"></td></tr>
${row(title, "color:#ffffff;font-size:36px;line-height:42px;font-weight:500;letter-spacing:-1.5px;")}
${row(intro, "padding-top:16px;color:#c9c9c9;font-size:17px;line-height:27px;")}
${code ? row(code, "padding-top:26px;color:#ffffff;font-size:27px;line-height:34px;font-weight:600;letter-spacing:1px;") : ""}
<tr><td style="padding:28px 32px 0;"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="#ffffff" style="background:#ffffff;border-radius:999px;"><a href="${button.href}" style="${FONT}display:inline-block;padding:16px 30px;color:#000000;font-size:17px;line-height:20px;font-weight:600;text-decoration:none;">${button.label}</a></td></tr></table></td></tr>
${sections
  .map(
    ({ heading, text }, i) =>
      row(
        heading,
        `padding-top:${i ? 22 : 44}px;color:#ffffff;font-size:17px;line-height:24px;font-weight:600;`
      ) +
      row(
        text,
        "padding-top:4px;color:#b4b4b4;font-size:16px;line-height:25px;"
      )
  )
  .join("\n")}
${row(footer, "padding-top:44px;padding-bottom:48px;color:#9a9a9a;font-size:14px;line-height:22px;")}
</table>
</td></tr>
</table>
</body>
</html>`;
}
