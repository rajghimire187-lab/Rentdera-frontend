*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --ink:#0f0e0c;--ink-light:#3d3a35;--ink-muted:#7a7570;
  --parchment:#faf8f4;--cream:#f2ede4;
  --gold:#c9a84c;--gold-dark:#9e7a2a;--gold-light:#e8d5a3;
  --rust:#c5501e;--sage:#5a7a5c;--sky:#2d6b9e;
  --surface:#fff;--border:#e8e2d9;--border-dark:#ccc5b8;
  --shadow-sm:0 1px 3px rgba(15,14,12,.08);
  --shadow-md:0 4px 16px rgba(15,14,12,.12);
  --shadow-lg:0 12px 40px rgba(15,14,12,.18);
  --radius:10px;--radius-lg:16px;
  --sidebar-w:240px;--header-h:64px;
  --t:0.18s ease;
}
html{font-size:16px}
body{font-family:'DM Sans',sans-serif;background:var(--parchment);color:var(--ink);line-height:1.6;-webkit-font-smoothing:antialiased}
h1,h2,h3,h4,h5{font-family:'Playfair Display',Georgia,serif;line-height:1.25}
a{color:inherit;text-decoration:none}
button{font-family:'DM Sans',sans-serif}
input,select,textarea{font-family:'DM Sans',sans-serif}
img{display:block;max-width:100%}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideUp{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
.spinning{animation:spin 0.9s linear infinite;display:inline-flex}
.fade-in{animation:fadeIn .2s ease}
.slide-up{animation:slideUp .22s ease}
