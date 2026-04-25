const styles = `
  body { margin:0; background:#f5f1ea; color:#1c1b17; font-family: ui-sans-serif, system-ui, -apple-system, sans-serif; }
  .wrap { max-width: 36rem; margin: 0 auto; padding: 40px 28px; }
  h1 { font-family: ui-serif, Georgia, serif; font-size: 22px; font-weight: 400; margin: 0 0 16px; }
  p { font-size: 15px; line-height: 1.6; color: #4a4640; margin: 0 0 14px; }
  .rule { height:1px; background: rgba(28,27,23,0.12); margin: 28px 0; }
  small { font-size: 12px; color: #6b665c; }
`;

export function viewingRequestHtml(body: {
  name: string;
  role: string;
  operator: string;
  interest: string;
}): string {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${styles}</style></head><body>
  <div class="wrap">
    <h1>Viewing request</h1>
    <p><strong>Name</strong><br>${escapeHtml(body.name)}</p>
    <p><strong>Role</strong><br>${escapeHtml(body.role)}</p>
    <p><strong>Operator</strong><br>${escapeHtml(body.operator)}</p>
    <p><strong>Interest</strong><br>${escapeHtml(body.interest)}</p>
    <div class="rule"></div>
    <small>Curina. We aim to reply within five working days.</small>
  </div></body></html>`;
}

export function viewingAcceptedHtml(link: string): string {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${styles}</style></head><body>
  <div class="wrap">
    <h1>Your viewing is ready</h1>
    <p>Use the link below to open the private materials. It expires on the date given in our message to you.</p>
    <p><a href="${escapeHtml(link)}" style="color:#1c1b17;">Open private viewing</a></p>
    <div class="rule"></div>
    <small>Curina</small>
  </div></body></html>`;
}

export function viewingDeclinedHtml(): string {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${styles}</style></head><body>
  <div class="wrap">
    <h1>Thank you for your interest</h1>
    <p>We are not able to extend a private viewing at this time. If circumstances change, you are welcome to write again.</p>
    <div class="rule"></div>
    <small>Curina</small>
  </div></body></html>`;
}

function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
