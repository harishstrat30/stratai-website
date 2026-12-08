// Styles of BookAuditForm (the "Book your free AI audit" form). Added to the CSS of the pages that show it.
export const BOOK_AUDIT_CSS = `
.ba{position:relative;scroll-margin-top:90px;background:var(--cream);color:var(--text);border-radius:var(--r-card);padding:30px 30px 26px;text-align:left}
.ba h2,.ba h3{font-family:var(--font-display);font-size:var(--fs-h3);font-weight:600;line-height:1.2;letter-spacing:-.02em;margin:0 0 20px;color:var(--text)}
.ba label{display:block;margin:0 0 14px;font-size:13px;font-weight:600;color:var(--text)}
.ba input,.ba textarea{display:block;width:100%;margin-top:6px;padding:12px 14px;border:1px solid var(--border2);border-radius:var(--r-btn);background:#fff;color:var(--text);font:400 var(--fs-body)/1.4 var(--font-body)}
.ba textarea{resize:vertical;min-height:88px}
.ba input:focus-visible,.ba textarea:focus-visible{outline:2px solid var(--orange);outline-offset:1px}
.ba-row{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}
.ba .ba-hp{position:absolute;left:-9999px;width:1px;height:1px;margin:0;padding:0;opacity:0}
.ba-btn{display:flex;align-items:center;justify-content:center;width:100%;margin-top:6px;padding:14px 24px;border:1px solid var(--orange);border-radius:var(--r-btn);background:var(--orange);color:var(--on-orange);font:600 var(--fs-card)/1.2 var(--font-body);cursor:pointer;transition:background .15s,transform .15s}
.ba-btn:hover{background:var(--orange2);transform:translateY(-1px)}
.ba-btn:disabled{opacity:.65;cursor:not-allowed;transform:none}
.ba .ba-err{margin:12px 0 0;padding:10px 12px;border-radius:var(--r-btn);background:rgba(220,38,38,.07);border:1px solid rgba(220,38,38,.25);color:var(--danger);font-size:13px}
.ba .ba-note{margin:12px 0 0;font-size:13px;line-height:1.45;color:var(--text2)}
.ba-thanks{padding:34px 30px}
.ba-thanks h3{margin:0 0 12px}
.ba-thanks h3 span{color:var(--orange-ink)}
.ba-thanks p{margin:0 0 10px;font-size:var(--fs-body);line-height:1.6;color:var(--text)}
.ba-thanks a{color:var(--orange-ink);font-weight:600;text-decoration:underline;text-underline-offset:3px}
@media (max-width:560px){.ba{padding:24px 18px 22px}.ba-row{grid-template-columns:1fr}}
`
