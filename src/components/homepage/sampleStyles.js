// Styles for the small "SAMPLE VIEW" mock screens (see Samples.jsx). Shared by the home page and the Solutions page.
// They read the colour variables of the page they sit in (--orange, --line, --text ...).
export const SAMPLE_CSS = `
/* sample views */
.hp-sv{container-type:inline-size;position:relative;background:linear-gradient(180deg,#FEFEFE,#F5F5F5);height:226px;overflow:hidden;border-bottom:1px solid var(--line)}
.hp-sv-tag{position:absolute;top:13px;right:16px;font-family:var(--font-mono);font-size:12px;font-weight:500;letter-spacing:.1em;color:#5D5E60}
.hp-sv-f{display:flex;flex-direction:column;height:100%;padding:14px 16px 12px;font-size:12px;line-height:1.3;color:var(--text);overflow:hidden}
.hp-sv-h{display:flex;align-items:center;gap:6px;margin-bottom:9px;padding-right:100px;font-size:12px;font-weight:700;white-space:nowrap;min-width:0}
.hp-sv-h strong{min-width:0;overflow:hidden;text-overflow:ellipsis;font-weight:700}
.hp-sv-h i{flex:none;width:7px;height:7px;border-radius:2px;background:var(--orange)}
/* in a narrow card the tag shortens to SAMPLE so the title keeps its room */
@container (max-width: 340px){.hp-sv-more{display:none}.hp-sv-h{padding-right:68px}.hp-flow{gap:3px;flex-wrap:wrap}.hp-flow i{padding:6px 6px}}
.hp-r{flex:1;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:8px;padding:3px 0;border-top:1px solid #EEEEEE}
.hp-r:first-of-type{border-top:0}
.hp-r b{font-weight:600;white-space:nowrap}
.hp-r small{color:var(--text2);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hp-r2{grid-template-columns:minmax(0,1fr) auto}
.hp-r2 > div{min-width:0}
.hp-r2 b,.hp-r2 small{display:block}
.hp-p{display:inline-block;padding:2px 8px;border-radius:99px;background:#E7F5EC;color:#166534;font-style:normal;font-size:12px;font-weight:700;white-space:nowrap}
.hp-p.risk{background:#FDE9E7;color:#A32619}
.hp-p.warn{background:#FFF4DD;color:#8A5A00}
.hp-p.info{background:#DEE8F7;color:#1E4F9C}
.hp-stat{display:block;margin-bottom:6px}
.hp-stat small{display:block;color:var(--text2);font-size:12px}
.hp-stat strong{display:block;font-family:var(--font-display);font-size:19px;line-height:1.15;letter-spacing:-.02em}
.hp-stat span{display:block;font-size:12px;font-weight:600;color:#166534}
.hp-cap{display:block;color:var(--text2);font-size:12px;margin-bottom:8px}
.hp-bars{flex:1;display:flex;align-items:flex-end;gap:6px;margin:4px 0 6px}
.hp-bars i{flex:1;border-radius:2px 2px 0 0;background:#D2D2D2}
.hp-bars i.o{background:var(--orange)}
.hp-line{flex:1;display:block;width:100%;margin:2px 0 4px;color:var(--orange-ink)}
.hp-dwg{flex:none;display:block;width:100%;height:64px;margin:0 0 6px;color:var(--text2)}
.hp-end{display:flex;justify-content:flex-end;margin-top:4px}
.hp-hb{flex:1;display:grid;grid-template-columns:minmax(0,1fr) auto;align-content:center;align-items:baseline;gap:3px 8px}
.hp-hb span{grid-column:1;grid-row:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hp-hb u{grid-column:1/-1;grid-row:2;display:block;height:5px;border-radius:9px;background:#EEEEEE;overflow:hidden}
.hp-hb u i{display:block;height:100%;border-radius:9px;background:#9A9B9D}
.hp-hb u i.o{background:var(--orange)}
.hp-hb b{grid-column:2;grid-row:1;text-align:right;font-weight:600}
.hp-foot{margin-top:auto;padding-top:8px;border-top:1px solid #EEEEEE;color:var(--text2);font-size:12px}
.hp-foot strong{color:var(--text);font-size:12px}
.hp-q{padding:7px 11px;border:1px solid var(--line);border-radius:99px;background:#F5F5F5;font-size:12px;color:var(--text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hp-tiles{flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:4px 0 6px}
.hp-tiles i{min-height:26px;border-radius:6px;background:linear-gradient(135deg,#F5F5F5,#D2D2D2);border:1px solid #D2D2D2}
.hp-tiles i.on{border:1.5px solid var(--orange)}
.hp-chat{flex:1;display:grid;align-content:space-evenly;gap:6px}
.hp-chat p{margin:0;padding:6px 10px;border-radius:12px;max-width:88%;font-size:12px}
.hp-chat .me{justify-self:end;background:#EEEEEE}
.hp-chat .ai{background:var(--orange);color:var(--on-orange)}
.hp-steps{flex:1;margin:9px 0 8px;padding:8px 10px 8px 24px;border:1px solid var(--line);border-radius:8px;display:grid;align-content:space-evenly;gap:3px;font-size:12px}
.hp-src{font-size:12px;font-weight:600;color:var(--orange-ink)}
.hp-kb{flex:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:stretch;gap:7px}
.hp-kb > div{min-width:0;padding:7px 4px 2px;border-radius:7px;background:#F5F5F5}
.hp-kb small{display:block;margin-bottom:5px;font-size:12px;letter-spacing:.06em;color:var(--text2)}
.hp-kb i{display:block;margin-bottom:5px;padding:6px 5px;border:1px solid var(--line);border-radius:6px;background:#F5F5F5;font-style:normal;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hp-kb i.on{border-color:var(--orange);background:#FFE9DC}
.hp-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.hp-gantt{flex:1;display:grid;align-content:space-evenly;gap:7px}
.hp-gantt > div{display:grid;grid-template-columns:112px repeat(4,1fr);align-items:center;gap:0}
.hp-gantt span{font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hp-gantt b{font-size:12px;font-weight:600;color:var(--text2)}
.hp-flow{display:flex;align-items:center;gap:6px;margin:6px 0 4px}
.hp-flow i{font-style:normal;padding:7px 9px;border:1px solid var(--line);border-radius:7px;background:#fff;font-weight:600;font-size:12px}
.hp-flow i.on{border-color:var(--orange);background:#FFF0E6}
.hp-flow b{color:var(--text3);font-weight:400}
.hp-flow2{margin:2px 0 8px;padding-left:2px}
.hp-flow2 span{display:inline-block;padding:4px 9px;border-radius:99px;background:#DEE8F7;color:#1E4F9C;font-weight:700;font-size:12px}
.hp-sv-code{flex:1;margin:2px 0 4px;padding:9px 10px;border-radius:7px;background:#161616;color:#EEEEEE;font:12px/1.5 var(--font-mono);white-space:pre;overflow:hidden}
.hp-hb b.r{color:#A32619}
.hp-hb b.g{color:#166534}
.hp-hb u i.r{background:#DC2626}
.hp-hb u i.g{background:#166534}
.hp-pills{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.hp-mbs{display:flex;gap:8px;margin-top:auto}
.hp-mbs span{flex:1;text-align:center;padding:7px 6px;border:1px solid var(--line);border-radius:6px;background:#fff;font-weight:600;font-size:12px}
.hp-mbs span.o{background:var(--orange);border-color:var(--orange);color:var(--on-orange)}
.hp-jb{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:8px 10px;align-content:center}
.hp-jb div{padding:7px 9px;border:1px solid var(--line);border-radius:7px;background:#fff}
.hp-jb small{display:block;font-size:12px;color:var(--text2)}
.hp-jb b{font-weight:600;font-size:12px}
.hp-jb .a{border-color:var(--orange);background:#FFF0E6}
.hp-jb .c{border-color:#B9E0C7;background:#E7F5EC}
.hp-jb .b{background:#F5F5F5}
.hp-gantt6 > div{grid-template-columns:104px repeat(6,1fr)}
.hp-gantt i{display:block;height:9px;border-radius:5px;background:#9A9B9D}
.hp-gantt i.o{background:var(--orange)}
.hp-seg{flex:1;display:grid;grid-template-columns:58px 1fr;gap:12px;align-items:center}
.hp-seg .hp-r{padding:4px 0}
.hp-plot{position:relative;flex:1;margin:2px 0 14px 14px;border-left:1px solid #D2D2D2;border-bottom:1px solid #D2D2D2}
.hp-plot .zone{position:absolute;left:3%;top:4%;width:42%;height:46%;padding:4px 6px;border-radius:6px;background:#FFF0E6;color:var(--orange-ink);font-size:12px;font-weight:700;letter-spacing:.08em}
.hp-plot .d{position:absolute;width:9px;height:9px;margin:-4px 0 0 -4px;border-radius:50%;background:#9A9B9D}
.hp-plot .d.on{background:var(--orange)}
.hp-plot em{position:absolute;margin:5px 0 0 -2px;font-style:normal;font-size:12px;color:var(--text2);white-space:nowrap}
.hp-plot .ax{position:absolute;text-decoration:none;font-size:12px;color:var(--text3);white-space:nowrap}
.hp-plot .ax.y{left:6px;top:-2px}
.hp-plot .ax.x{right:2px;bottom:-14px}
.hp-donut{width:58px;height:58px;border-radius:50%;background:conic-gradient(var(--orange) 0 42%,#9A9B9D 0 72%,#D2D2D2 0 100%);-webkit-mask:radial-gradient(circle,transparent 46%,#000 47%);mask:radial-gradient(circle,transparent 46%,#000 47%)}
`
