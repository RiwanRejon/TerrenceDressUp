    // ─── Config ──────────────────────────────────────────────────────────────
    const BG_MUSIC = 'audio/music/lofiabba.mp3'
    
    const ADS = [
      { src: 'ads/felis_album.gif', duration: 4300},
      { src: 'ads/wanted_loop.gif', duration: 6500},
      { src: 'ads/gif bday.gif', duration: 4000},
      { src: 'ads/aquaman.gif', duration: 3470},
      { src: 'ads/Marmalade_Ad.gif', duration: 4000},
      { src: 'ads/Lestats_Concert.gif', duration: 4000},
      { src: 'ads/doink.gif', duration: 4500},
      { src: 'ads/felis_tour.gif', duration: 4500},
      { src: 'ads/france.gif', duration: 5700},
      { src: 'ads/hella_badid ad.gif', duration: 4500},
      { src: 'ads/maliboobs.gif', duration: 4500},
      { src: 'ads/peanut.gif', duration: 4500},
      { src: 'ads/xanax.gif', duration: 4500},

    ]
    
    const CLOTHES = [
      // ── Tops ──
      { src: 'clothes/shirt and vest.png', type: 'top', label: 'vest'},
      { src: 'clothes/shirt and vest 2.png', type: 'top', label: 'vest 2'},
      { src: 'clothes/tshirt 1.png', type: 'top', label: 'tshirt 1'},
      { src: 'clothes/tshirt 2.png', type: 'top', label: 'tshirt 2'},
      { src: 'clothes/sunset shirt.png', type: 'top', label: 'sunset'},
      { src: 'clothes/glass shirt.png', type: 'top', label: 'glass'},
      { src: 'clothes/simple tank top.png', type: 'top', label: 'simple tank'},
      { src: 'clothes/texnoupoli tshirt.png', type: 'top', label: 'texnoupoli'},
      { src: 'clothes/jacket shirt combo.png', type: 'top', label: 'jacket'},
      { src: 'clothes/miami bejeweled tshirt.png', type: 'top', label: 'miami'},
      { src: 'clothes/star shirt.png', type: 'top', label: 'star'},
      { src: 'clothes/wolf_tshirt.png', type: 'top', label: 'wolf'},
      { src: 'clothes/white_tshirt.png', type: 'top', label: 'wytshirt'},
      { src: 'clothes/ABBA1.png', type: 'top', label: 'abba'},
      { src: 'clothes/simple crop top.png', type: 'top', label: 'crop top'},
      { src: 'clothes/Maid top.PNG', type: 'top', label: 'maid'},
      { src: 'clothes/red bow shirt.png', type: 'top', label: 'red bow'},
      { src: 'clothes/shirt + corset.png', type: 'top', label: 'corset'},
      { src: 'clothes/sleeveless turtleneck black.png', type: 'top', label: 'ttneck'},
      { src: 'clothes/sleeveless turtleneck green.png', type: 'top', label: 'ttneck'},
      { src: 'clothes/sleeveless turtleneck white.png', type: 'top', label: 'ttneck'},

      // ── Bottoms ──
      { src: 'clothes/Blue trousers.png', type: 'bottom', label: 'blue'},
      { src: 'clothes/disco pants.png', type: 'bottom', label: 'disco'},
      { src: 'clothes/lesbian shorts.png', type: 'bottom', label: 'lesbian'},
      { src: 'clothes/jeans 1.png', type: 'bottom', label: 'jeans 1'},
      { src: 'clothes/jeans 2.png', type: 'bottom', label: 'jeans 2'},
      { src: 'clothes/little tights.png', type: 'bottom', label: 'little tights'},
      { src: 'clothes/mini babybell underwear.png', type: 'bottom', label: 'babybell'},
      { src: 'clothes/short shorts 1.png', type: 'bottom', label: 'shorts'},
      { src: 'clothes/tights long.png', type: 'bottom', label: 'tights long'},
      { src: 'clothes/wolf_pants.png', type: 'bottom', label: 'wolf pants'},
      { src: 'clothes/wolf_underwear.png', type: 'bottom', label: 'wolf underw'},
      { src: 'clothes/Maid skirt.PNG', type: 'bottom', label: 'maid'},
      { src: 'clothes/floral pareo.png', type: 'bottom', label: 'floral pareo'},
      { src: 'clothes/Widow pants.png', type: 'bottom', label: 'wm pants'},

      // ── Shoes ──
      { src: 'clothes/pointed boots.png', type: 'shoes', label: 'pointed'},
      { src: 'clothes/chunky boots.png', type: 'shoes', label: 'chunky'},
      { src: 'clothes/sandals.png', type: 'shoes', label: 'sandals'},
      { src: 'clothes/sneakers 1.png', type: 'shoes', label: 'sneakers'},
      { src: 'clothes/sneakers 2.png', type: 'shoes', label: 'sneakers'},
      { src: 'clothes/boots with golden accents.png', type: 'shoes', label: 'golden'},
      { src: 'clothes/pink slippers.png', type: 'shoes', label: 'pink '},
      { src: 'clothes/wolf_shoes.png', type: 'shoes', label: 'wolf'},
      { src: 'clothes/glitter sandals.png', type: 'shoes', label: 'glitter'},
      { src: 'clothes/thigh-high boots.png', type: 'shoes', label: 'thigh high'},
      { src: 'clothes/Maid stockings.PNG', type: 'shoes', label: 'stockings'},

      // ── Face ──
      { src: 'clothes/wig fix.png', type: 'face', label: ''},
      { src: 'clothes/Hair black.PNG', type: 'face', label: ''},
      { src: 'clothes/Hair blue.PNG', type: 'face', label: ''},
      { src: 'clothes/Hair green.PNG', type: 'face', label: ''},
      { src: 'clothes/Hair pink.PNG', type: 'face', label: ''},
      { src: 'clothes/Hair purple.PNG', type: 'face', label: ''},
      { src: 'clothes/Hair red.PNG', type: 'face', label: ''},
      { src: 'clothes/heart sunglasses.png', type: 'face', label: 'sunglasses'},
      { src: 'clothes/Eyes reptilian.PNG', type: 'face', label: 'reptile eyes'},
      { src: 'clothes/Eyes meth.PNG', type: 'face', label: 'meth eyes'},
      { src: 'clothes/Crying mascara.PNG', type: 'face', label: 'mascara'},
      { src: 'clothes/Glam makeup.PNG', type: 'face', label: 'glam m.u'},
      { src: 'clothes/blood.PNG', type: 'face', label: 'wtf?! m.u'},
      { src: 'clothes/Fangs.PNG', type: 'face', label: 'fangs'},
      

      // ── Misc ──
      { src: 'clothes/hotdog costume.png', type: 'misc', label: ''},
      { src: 'clothes/clown costume.png', type: 'misc', label: ''},
      { src: 'clothes/long coat.png', type: 'misc', label: ''},
      { src: 'clothes/jumpsuit & fishnets.png', type: 'misc', label: ''},
      { src: 'clothes/Widow skin.png', type: 'misc', label: ''},
      { src: 'clothes/Widow bodysuit.png', type: 'misc', label: 'wm body'},
      { src: 'clothes/Widow armor.png', type: 'misc', label: 'wm armor'},
      { src: 'clothes/tassel bag.png', type: 'misc', label: 'tassel bag'},
      { src: 'clothes/bag with dog.png', type: 'misc', label: 'doggy bag'},
      { src: 'clothes/gun.png', type: 'misc', label: 'gun'},
      { src: 'clothes/wolf_chest.png', type: 'misc', label: 'wolf chest'},
      { src: 'clothes/wolf_hands.png', type: 'misc', label: 'wolf hands'},
      { src: 'clothes/wolf_mask.png', type: 'misc', label: 'wolf mask'},
      { src: 'clothes/wolf_tail.png', type: 'misc', label: 'wolf tail'},
      { src: 'clothes/Metal_armband_R.png', type: 'misc', label: 'armband r'},
      { src: 'clothes/Metal_armband_L.png', type: 'misc', label: 'armband l'},
      { src: 'clothes/boa.png', type: 'misc', label: 'boa'},
      { src: 'clothes/necklaces.png', type: 'misc', label: 'necklaces'},
      { src: 'clothes/sequin necklace.png', type: 'misc', label: 'sequin neckl'},
      { src: 'clothes/gold chain.png', type: 'misc', label: 'gold chain'},
      { src: 'clothes/crystal charm.png', type: 'misc', label: 'crytal neckl'},
      { src: 'clothes/Blackmatte_nails.png', type: 'misc', label: 'black nails'},
      { src: 'clothes/Green_nails.png', type: 'misc', label: 'green nails'},
      { src: 'clothes/Purplish_nails.png', type: 'misc', label: 'prpl nails'},
      { src: 'clothes/Red_puta.png', type: 'misc', label: 'red nails'},
      { src: 'clothes/fire.png', type: 'misc', label: 'fotiaaaa'},
    ];

       const VOICELINES = [
      'audio/voicelines/yass1.mp3',
      'audio/voicelines/socool.mp3',
      'audio/voicelines/slay.mp3',
      'audio/voicelines/preyin.mp3',
      'audio/voicelines/khoukhyeating.mp3',
      'audio/voicelines/glothnothing.mp3',
      'audio/voicelines/ghamazing.mp3',
      'audio/voicelines/ghamao.mp3',
      'audio/voicelines/flat.mp3',
      'audio/voicelines/fidia.mp3',
      'audio/voicelines/erseljealous.mp3',
      'audio/voicelines/dayslay.mp3',
      'audio/voicelines/casslook.mp3',
      'audio/voicelines/awesome.mp3',
      'audio/voicelines/anthonylove.mp3',
      'audio/voicelines/dingdongdarling.mp3',
    ];
    
    var voiceIsOn = true;
    var musicIsOn = true;

    const CHARACTER_WIDTH  = 398; // px – stage width  (image is scaled to this)
    const CHARACTER_HEIGHT = 804; // px – stage height

    // ─── Elements ────────────────────────────────────────────────────────────
    const stage       = document.getElementById('stage');
    const terrence    = document.getElementById('terrence');
    const panel       = document.getElementById('wardrobe-grid');
    const ghost       = document.getElementById('drag-ghost');
    const resetBtn    = document.getElementById('resetBtn');

    // ─── Size the stage ──────────────────────────────────────────────────────
    // terrence.style.width  = CHARACTER_WIDTH  + 'px';
    // terrence.style.height = CHARACTER_HEIGHT + 'px';
    stage.style.width     = CHARACTER_WIDTH  + 'px';
    stage.style.height    = CHARACTER_HEIGHT + 'px';

    // ─── Build wardrobe ──────────────────────────────────────────────────────
    CLOTHES.forEach(cloth => {
      const item = document.createElement('div');
      item.className = 'clothes-item';
      item.dataset.src  = cloth.src;
      item.dataset.type = cloth.type;

      const img = document.createElement('img');
      img.src = cloth.src;
      img.alt = cloth.src;

      const label = document.createElement('span');
      label.className = 'label';
      label.textContent = cloth.label;


      item.appendChild(img);
      item.appendChild(label);
      panel.appendChild(item);

      // ── Mouse drag (desktop) ──────────────────────────────────────────────
      item.addEventListener('mousedown', onMouseDown);

      // ── Touch drag (mobile) ───────────────────────────────────────────────
      item.addEventListener('touchstart', onTouchStart, { passive: false });
    });

    // ─── Set Default tab ─────────────────────────────────────────────
    filterByType("top");

    // ─── Set Tab filtering ───────────────────────────────────────────────────────
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const tab = btn.dataset.tab;
        filterByType(tab);
        // document.querySelectorAll('.clothes-item').forEach(item => {
        //   const visible = tab === 'all' || item.dataset.type === tab;
        //   item.style.display = visible ? 'flex' : 'none';
        // });
      });
    });


    // ────── Filter by type function ────────────────────────────────────────────────

    function filterByType(type) {
      document.querySelectorAll('.clothes-item').forEach(item => {
          const visible = item.dataset.type === type;
          item.style.display = visible ? 'flex' : 'none';
      });
    }

    // ─── Drag state ──────────────────────────────────────────────────────────
    let dragSrc    = null;   // src of the item being dragged
    let dragging   = false;

    // ── Mouse events ─────────────────────────────────────────────────────────
    function onMouseDown(e) {
      e.preventDefault();
      startDrag(e.currentTarget.dataset.src, e.clientX, e.clientY);

      function onMove(e) { moveDrag(e.clientX, e.clientY); }
      function onUp(e)   { endDrag(e.clientX, e.clientY); cleanup(); }
      function cleanup() {
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup',   onUp);
      }
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup',   onUp);
    }

    // ── Touch events ─────────────────────────────────────────────────────────
    function onTouchStart(e) {
      e.preventDefault();
      const t = e.touches[0];
      startDrag(e.currentTarget.dataset.src, t.clientX, t.clientY);

      function onMove(e) { const t = e.touches[0]; moveDrag(t.clientX, t.clientY); }
      function onEnd(e)  {
        const t = e.changedTouches[0];
        endDrag(t.clientX, t.clientY);
        cleanup();
      }
      function cleanup() {
        document.removeEventListener('touchmove', onMove);
        document.removeEventListener('touchend',  onEnd);
      }
      document.addEventListener('touchmove', onMove, { passive: false });
      document.addEventListener('touchend',  onEnd);
    }

    // ── Core drag helpers ─────────────────────────────────────────────────────
    function startDrag(src, cx, cy) {
      dragSrc  = src;
      dragging = true;
      ghost.src = src;
      ghost.style.width  = '100px';
      ghost.style.height = '100px';
      ghost.style.display = 'block';
      moveDrag(cx, cy);

      // dim the source tile
      document.querySelectorAll('.clothes-item').forEach(el => {
        if (el.dataset.src === src) el.classList.add('dragging');
      });
    }

    function moveDrag(cx, cy) {
      ghost.style.left = cx + 'px';
      ghost.style.top  = cy + 'px';

      // highlight stage when hovering over it
      const stageRect = stage.getBoundingClientRect();
      const over = cx >= stageRect.left && cx <= stageRect.right &&
                   cy >= stageRect.top  && cy <= stageRect.bottom;
      stage.classList.toggle('drag-over', over);
    }

    function endDrag(cx, cy) {
      if (!dragging) return;
      dragging = false;

      ghost.style.display = 'none';
      stage.classList.remove('drag-over');
      document.querySelectorAll('.clothes-item.dragging')
              .forEach(el => el.classList.remove('dragging'));

      // check if dropped on the stage
      const stageRect = stage.getBoundingClientRect();
      const hit = cx >= stageRect.left && cx <= stageRect.right &&
                  cy >= stageRect.top  && cy <= stageRect.bottom;

      if (hit && dragSrc) {
        wearCloth(dragSrc, true);
      }
      dragSrc = null;
    }

    // ── Put cloth on character ────────────────────────────────────────────────
    function wearCloth(src, soundBool) {
      // only one of each clothing type at a time
      const existing = stage.querySelector(`img.worn-item[data-src="${src}"]`);
      if (existing) return; // already wearing it

      let awoo = new Audio('audio/sounds/awoo.mp3');
      awoo.volume = 0.45;

      const img = document.createElement('img');
      img.className   = 'worn-item';
      img.src         = src;
      img.dataset.src = src;
      img.alt         = '';
      stage.appendChild(img);

      //play the awoo sound when the wolf mask is equipped
      if(soundBool && src == 'clothes/wolf_mask.png') {
        awoo.play();
      } else if (soundBool) {
        playRandomSound();
      }
    }

    // ── Wear a random outfit (YOLO SWAG button) ───────────────────────────────────────────────────
    function randomOutfit() {
      resetDress(false);

      let topPool = CLOTHES.filter(c => c.type === 'top');
      let bottomPool = CLOTHES.filter(c => c.type === 'bottom');
      let shoesPool = CLOTHES.filter(c => c.type === 'shoes');
      let facePool = CLOTHES.filter(c => c.type === 'face');

      //wear random shoes
      const shoesIndex = Math.floor(Math.random() * shoesPool.length);
      wearCloth(shoesPool[shoesIndex].src, false);

      //wear a random bottom
      const bottomIndex = Math.floor(Math.random() * bottomPool.length);
      wearCloth(bottomPool[bottomIndex].src, false);

      //wear a random top
      const topIndex = Math.floor(Math.random() * topPool.length);
      wearCloth(topPool[topIndex].src, false);

      //wear a random "face"
      const faceIndex = Math.floor(Math.random() * facePool.length);
      wearCloth(facePool[faceIndex].src, false);

      playRandomSound();

    }

    // ── Play a random sound ───────────────────────────────────────────────────
    let voiceSound = null;
    let soundPool = [];
    function playRandomSound() {
      if (soundPool.length === 0) soundPool = [...VOICELINES];
      const index = Math.floor(Math.random() * soundPool.length);
      const src = soundPool.splice(index, 1)[0];
      if (voiceSound) {
        voiceSound.pause();
        voiceSound.currentTime = 0;
      }
      voiceSound = new Audio(src);
      voiceSound.volume = 0.45;
      if(voiceIsOn) {
        voiceSound.play();
      }
      
    }

    // ── Background music ──────────────────────────────────────────────────────
    const bgMusic = new Audio(BG_MUSIC);
    bgMusic.loop   = true;
    bgMusic.volume = 0.05;
    document.addEventListener('click', () => {bgMusic.play();}, { once: true });

    // BGM STOP
    function bgmToggle() {
      if (bgMusic.paused) {
        musicIsOn = true;
        bgMusic.play();
        bgmBtn.textContent = 'Mute Music';
        // bgmBtn.textContent = '\uD83D\uDD0A';
        
      } else {
        musicIsOn = false;
        bgMusic.pause();
        bgmBtn.textContent = 'Play Music';
        // bgmBtn.textContent = '\uD83D\uDD07';
      }
    }

    let meowSound = new Audio('audio/sounds/sad-meow.mp3');
    let yahooSound = new Audio('audio/sounds/yahoo1.mp3');
    // Toggle voice lines
    function voiceToggle(){
      if(voiceIsOn){
        if(voiceSound) {
          voiceSound.pause();
        }
        document.getElementById('terry-gag').src = "./sources/skase.png";
        document.getElementById('SkaseBtn').textContent = 'Mila Bottom';
        voiceIsOn = false;

        //Sad meow meow
        meowSound.volume = 0.45;
        if(musicIsOn){bgMusic.pause();}
        if (meowSound) {
          meowSound.pause();
          meowSound.currentTime = 0;
        }
        meowSound.play();
        document.body.classList.add('grayed');
        waitMeow = setTimeout(() => {
          if(musicIsOn){bgMusic.play();}
          document.body.classList.remove('grayed');
        }, 5500);
        
      } else {
        if (yahooSound) {
          yahooSound.pause();
          yahooSound.currentTime = 0;
        }
        yahooSound.volume = 1;
        yahooSound.play();
        document.getElementById('terry-gag').src = "./sources/empty.png";
        document.getElementById('SkaseBtn').textContent = 'Skase Bottom';
        voiceIsOn = true;
      }
    }



    // ── Ad GIF rotator ──────────────────────────────────────────────────────────
    (function rotateAds() {
      const adEl = document.getElementById('ad_gif');
      if (!adEl || ADS.length === 0) return;

      let index = 0;
      let timerId = null;

      function showNextAd() {
        const currentAd = ADS[index];

        // Setting src restarts the GIF animation from frame 1
        adEl.src = '';
        adEl.src = currentAd.src;

        timerId = setTimeout(() => {
          index = (index + 1) % ADS.length;
          showNextAd();
        }, currentAd.duration);
      }

      showNextAd();
    })();

    // ── Disappear Splash screen ──────────────────────────────────────────────────────────
    function hideSplash() {
      document.getElementById('splash-screen').style.display = "none";
      document.body.style.overflowY = "auto";
    }

    // ── Reset ─────────────────────────────────────────────────────────────────
    function resetDress(eekBool) {
      stage.querySelectorAll('.worn-item').forEach(el => el.remove());
      let eek = new Audio('audio/sounds/eek_2.mp3');
      if(eekBool){
        voiceSound.pause();
        eek.volume = 0.45;
        eek.play();
      }
    }

    // ── Remove the last worn item ─────────────────────────────────────────────────────────────────
    function undoLast() {
      const wornItems = document.querySelectorAll('.worn-item');
      if (wornItems.length > 0) {
        wornItems[wornItems.length - 1].remove();
      }
    }

    document.addEventListener('keydown', (event) => {
    // Ignore if Shift or Alt is also held (e.g., Ctrl+Shift+Z for redo)
    if (event.ctrlKey && !event.shiftKey && !event.altKey && event.key.toLowerCase() === 'z') {
      event.preventDefault(); // Prevents default browser/input undo behavior
      undoLast();
      }
    });
    
    // Change Backgroun

    function changeBG(bgsrc) {
      //change bg
      document.getElementById('terry-bg').src = "./backgrounds/" + bgsrc;
    }

          //change active btn
      document.querySelectorAll('.bg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.bg-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

//========================= Export Image Script ======================

  document.getElementById('exportBtn').addEventListener('click', () => {
    exportStackedPngs('#stage', 'Terrence_swag.png');
  });

async function exportStackedPngs(containerSelector, filename = 'merged-image.png') {
  const container = document.querySelector(containerSelector);
  if (!container) {
    throw new Error(`Container not found: ${containerSelector}`);
  }

  const images = Array.from(container.querySelectorAll('img'));
  if (images.length === 0) {
    throw new Error('No <img> elements found inside container.');
  }

  // Wait for every PNG layer to load and decode
  await Promise.all(
    images.map(async (img) => {
      if (!img.complete) {
        await new Promise((resolve, reject) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', () => reject(new Error(`Failed to load: ${img.src}`)), { once: true });
        });
      }
      if (img.decode) {
        await img.decode().catch(() => {});
      }
    })
  );

  // Use natural pixel dimensions so the exported PNG isn't scaled by CSS
  const width = images[0].naturalWidth;
  const height = images[0].naturalHeight;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  // Canvas starts transparent; do not call fillRect()

  for (const img of images) {
    const opacity = parseFloat(window.getComputedStyle(img).opacity);
    const prevAlpha = ctx.globalAlpha;

    ctx.globalAlpha = Number.isNaN(opacity) ? 1 : opacity;
    ctx.drawImage(img, 0, 0, width, height);
    ctx.globalAlpha = prevAlpha;
  }

  canvas.toBlob((blob) => {
    if (!blob) return;

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, 'image/png');
}