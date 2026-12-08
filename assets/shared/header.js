/* Prompting Europe shared navigation v1. One canonical source for all sites. */
(()=>{
  const script=document.currentScript;
  const root=new URL("../../",script.src);
  const links=[["Objectives","objectives/"],["Ideas","#ideas"],["News","https://eurosunday.lovable.app/"],["Events","https://european-startup-events.sites.deploybase.eu/"],["Community","#community"],["Capital","#capital"]];
  const resolve=href=>new URL(href,root).href;
  const css=`
  :host{display:block;color:#191919;font:500 14px "Funnel Sans",Arial,sans-serif;--pe-line:#d6d6d6}
  *{box-sizing:border-box}a{color:inherit;text-decoration:none}a:focus-visible,button:focus-visible{outline:2px solid currentColor;outline-offset:4px}
  nav{height:64px;background:#fff;border-bottom:1px solid var(--pe-line);position:relative}
  .inner{max-width:1220px;margin:auto;height:100%;padding:0 32px;display:flex;align-items:center;gap:26px}
  .brand{font:800 17px "Mona Sans",Arial,sans-serif;letter-spacing:-.035em;white-space:nowrap;display:flex;align-items:center;gap:8px}.brand img{display:block;width:144px;height:auto;max-height:52px;object-fit:contain;mix-blend-mode:multiply}
  .links{display:flex;gap:24px;align-items:center;margin:auto}
  .links a,.work{font-size:14px;font-weight:600;white-space:nowrap}
  .links a{padding:21px 0 19px;border-bottom:2px solid transparent}
  .links a:hover,.links a[aria-current]{border-color:#191919}
  .work{border:1px solid #191919;border-radius:4px;padding:9px 14px}
  .work:hover{background:#191919;color:white}
  button{display:none;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;padding:9px}
  @media(max-width:850px){nav{height:58px}.inner{padding:0 22px;gap:12px}.brand{font-size:16px}.brand img{width:128px;max-height:46px}button{display:block;margin-left:auto}.work{font-size:12px;padding:7px 10px}.links{display:none;position:absolute;top:100%;left:0;right:0;background:#fff;box-shadow:0 10px 24px #0001;border-bottom:1px solid var(--pe-line);padding:10px 22px;flex-direction:column;align-items:stretch;gap:0}.links.open{display:flex}.links a{padding:12px 0;border-bottom:1px solid #eee}.links a[aria-current]{font-weight:800;border-color:#191919}}
  @media(max-width:360px){.inner{padding:0 12px;gap:5px}.brand{font-size:14px}.brand img{width:108px;max-height:39px}.work{padding:7px 8px}}
  `;
  class PEHeader extends HTMLElement{
    connectedCallback(){
      if(this.shadowRoot)return;
      const active=this.getAttribute("active")||"";
      const shadow=this.attachShadow({mode:"open"});
      const style=document.createElement("style");style.textContent=css;shadow.append(style);
      const nav=document.createElement("nav");nav.setAttribute("aria-label","Prompting Europe");
      const inner=document.createElement("div");inner.className="inner";
      const link=(label,href,cls)=>{const a=document.createElement("a");a.textContent=label;a.href=resolve(href);if(cls)a.className=cls;return a};
      const brand=link("Prompting Europe","","brand");brand.setAttribute("aria-label","Prompting Europe home");const img=document.createElement("img");img.src=resolve("assets/brand/prompting-europe-logo.png");img.alt="Prompting Europe";img.width=866;img.height=310;img.addEventListener("error",()=>{brand.textContent="Prompting Europe"},{once:true});brand.replaceChildren(img);inner.append(brand);
      const button=document.createElement("button");button.type="button";button.textContent="Menu";button.setAttribute("aria-expanded","false");button.setAttribute("aria-controls","pe-links");
      const group=document.createElement("div");group.id="pe-links";group.className="links";
      for(const [label,href] of links){const a=link(label,href);if(active===label.toLowerCase())a.setAttribute("aria-current","page");group.append(a)}
      const close=()=>{group.classList.remove("open");button.setAttribute("aria-expanded","false")};
      button.addEventListener("click",()=>button.setAttribute("aria-expanded",String(group.classList.toggle("open"))));
      group.addEventListener("click",close);shadow.addEventListener("keydown",e=>{if(e.key==="Escape"){close();button.focus()}});
      inner.append(button,group,link("Work with us","#work","work"));nav.append(inner);shadow.append(nav);
    }
  }
  if(!customElements.get("pe-header"))customElements.define("pe-header",PEHeader);
})();