// ══════════════════════════════════════════════
// SES AYARLARI PANELİ — harita ekranında sağ altta
// Müzik: MUS / musToggle / musSetVolume (44-music.js)
// Efektler: _sfxOn / toggleSfx / setSfxVolume (02-audio.js)
// ══════════════════════════════════════════════
(function(){
  // CSS
  document.head.insertAdjacentHTML('beforeend', `<style>
    #soundBtn{position:absolute;bottom:80px;right:12px;z-index:40;
      width:38px;height:38px;border-radius:50%;border:1px solid rgba(245,200,66,.3);
      background:rgba(10,4,28,.75);backdrop-filter:blur(6px);
      display:flex;align-items:center;justify-content:center;
      cursor:pointer;font-size:17px;transition:border-color .2s;}
    #soundBtn:hover{border-color:rgba(245,200,66,.7);}
    #soundPanel{position:absolute;bottom:125px;right:12px;z-index:40;
      width:200px;background:rgba(14,6,32,.92);border:1px solid rgba(245,200,66,.25);
      border-radius:14px;padding:14px 16px;backdrop-filter:blur(10px);
      display:none;flex-direction:column;gap:12px;}
    #soundPanel.open{display:flex;}
    .sp-row{display:flex;flex-direction:column;gap:6px;}
    .sp-label{display:flex;align-items:center;justify-content:space-between;}
    .sp-label span{font-family:'Cinzel',serif;font-size:10px;color:#c8b880;letter-spacing:.08em;}
    .sp-toggle{width:32px;height:18px;border-radius:9px;border:none;cursor:pointer;
      position:relative;transition:background .2s;background:#2a1a40;}
    .sp-toggle.on{background:#6b3faa;}
    .sp-toggle::after{content:'';position:absolute;top:3px;left:3px;width:12px;height:12px;
      border-radius:50%;background:#fff;transition:transform .2s;}
    .sp-toggle.on::after{transform:translateX(14px);}
    .sp-slider{-webkit-appearance:none;appearance:none;width:100%;height:3px;
      border-radius:2px;background:rgba(255,255,255,.12);outline:none;cursor:pointer;}
    .sp-slider::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;
      border-radius:50%;background:#f5c842;box-shadow:0 0 6px rgba(245,200,66,.6);cursor:pointer;}
    .sp-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;border:none;
      background:#f5c842;cursor:pointer;}
    .sp-divider{height:1px;background:rgba(245,200,66,.1);}
  </style>`);

  const map = document.getElementById('mapScreen');
  if(!map) return;

  map.insertAdjacentHTML('beforeend', `
    <button id="soundBtn" onclick="soundPanelToggle()" title="Ses Ayarları">🔊</button>
    <div id="soundPanel">
      <div class="sp-row">
        <div class="sp-label">
          <span>🎵 MÜZİK</span>
          <button class="sp-toggle" id="musToggleBtn" onclick="soundMusToggle()"></button>
        </div>
        <input type="range" class="sp-slider" id="musVolSlider" min="0" max="100" value="35"
          oninput="musSetVolume(this.value/100)">
      </div>
      <div class="sp-divider"></div>
      <div class="sp-row">
        <div class="sp-label">
          <span>🔔 EFEKTLER</span>
          <button class="sp-toggle" id="sfxToggleBtn" onclick="soundSfxToggle()"></button>
        </div>
        <input type="range" class="sp-slider" id="sfxVolSlider" min="0" max="100" value="100"
          oninput="setSfxVolume(this.value/100)" onchange="SFX.select()">
      </div>
    </div>`);

  // Paneli dışarı tıklayınca kapat
  document.addEventListener('click', e=>{
    const btn=document.getElementById('soundBtn');
    const panel=document.getElementById('soundPanel');
    if(panel && btn && !panel.contains(e.target) && e.target!==btn) panel.classList.remove('open');
  });

  // Kayıtlı tercihler (loadSfxPref) yüklendikten sonra
  setTimeout(soundPanelInit, 600);
})();

function soundPanelInit(){
  const el = id=>document.getElementById(id);
  if(el('musToggleBtn')) el('musToggleBtn').classList.toggle('on', MUS.enabled);
  if(el('musVolSlider')) el('musVolSlider').value = Math.round(MUS.volume*100);
  if(el('sfxToggleBtn')) el('sfxToggleBtn').classList.toggle('on', _sfxOn);
  if(el('sfxVolSlider')) el('sfxVolSlider').value = Math.round(_sfxVolume*100);
  soundUpdateBtn();
}

function soundPanelToggle(){
  const p = document.getElementById('soundPanel');
  if(p){ p.classList.toggle('open'); soundPanelInit(); }
}

function soundMusToggle(){
  musToggle();
  soundPanelInit();
}

function soundSfxToggle(){
  toggleSfx();
  soundPanelInit();
}

function soundUpdateBtn(){
  const btn = document.getElementById('soundBtn');
  if(!btn) return;
  btn.textContent = MUS.enabled ? '🔊' : _sfxOn ? '🔔' : '🔇';
}
