/* HOTANI — Asma Ul Husna product customizer.
   Layout is deliberately self-contained so its arrangement can be refined
   against the customer's reference screenshot without changing shared pages. */
(function () {
    "use strict";
    const params = new URLSearchParams(window.location.search);
    if (params.get("id") !== "asma-ul-husna-99-names") return;

    const product = window.HOTANI_GET_PRODUCT("asma-ul-husna-99-names");
    const config = window.HOTANI_ASMA_UL_HUSNA_CONFIG;
    const names = window.HOTANI_ASMA_UL_HUSNA_NAMES || [];
    const root = document.getElementById("product-details");
    if (!product || !config || !root || names.length !== 99) return;

    const style = document.createElement("style");
    style.textContent = [
        ".asma-customizer{margin-top:18px;color:#292929}",
        ".asma-field{margin:17px 0}.asma-field-title{display:block;font-size:13px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:#70757a;margin:0 0 10px}",
        ".asma-options{display:flex;flex-wrap:wrap;gap:9px}",
        ".asma-choice{border:1px solid #cfae70;background:#fffdf7;color:#463318;border-radius:4px;padding:11px 16px;cursor:pointer;font:inherit;font-size:13px;min-width:86px}",
        ".asma-choice.is-active{border:2px solid #8b5b13;background:#ffedc0;color:#35230e;font-weight:700;padding:10px 15px}",
        ".asma-colour-dot{display:block;width:30px;height:30px;border-radius:50%;border:1px solid #aaa;box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)}",
        ".asma-colour-options{gap:12px;align-items:center}.asma-colour-choice{width:38px;height:38px;min-width:38px;padding:3px;border:1px solid transparent;border-radius:50%;background:#fff;display:inline-flex;align-items:center;justify-content:center}.asma-colour-choice.is-active{border:2px solid #292929;background:#fff;padding:2px}.asma-colour-choice .asma-colour-dot{margin:0}",
        ".asma-piece-select{display:none}.asma-search{width:calc(100% - 92px);padding:10px;border:1px solid #e1dfda;border-radius:0;background:#fff;font:inherit;min-width:0}",
        ".asma-name-panel{border:0;padding:0;background:#fff}",
        ".asma-name-search-row{display:flex;gap:7px;align-items:center}.asma-piece-buttons{display:flex;gap:6px;overflow-x:auto;padding:2px 1px 8px}.asma-piece-button{flex:0 0 auto;border:1px solid #e1ddd6;background:#fff;padding:10px 13px;cursor:pointer;font:inherit;font-size:12px}.asma-piece-button.is-active{border:2px solid #252525;font-weight:600;padding:9px 12px}.asma-clear{white-space:nowrap}",
        ".asma-name-summary{font-size:12px;color:#666;margin:0 0 10px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}",
        ".asma-name-list{max-height:330px;overflow:auto;margin-top:8px;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:3px;padding:2px}",
        ".asma-name-tile{position:relative;min-height:76px;border:1px solid #e8e6e2;background:#fafafa;color:#555;padding:7px 3px 6px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;text-align:center;font:inherit;overflow:hidden}",
        ".asma-name-tile.is-selected{border:2px solid #252b30;background:#fff;color:#171717;padding:6px 2px 5px}",
        ".asma-name-number{position:absolute;top:2px;left:4px;font-size:9px;color:#b8b8b8}",
        ".asma-name-ar{font-size:18px;direction:rtl;line-height:1.55;color:#9b8b78;white-space:nowrap}.asma-name-tile.is-selected .asma-name-ar{color:#222}",
        ".asma-name-en{font-size:9px;line-height:1.25;text-transform:uppercase;color:#929292;letter-spacing:.02em}.asma-name-tile.is-selected .asma-name-en{color:#333}.asma-price-box{border:1px solid #e8e1d7;background:#fbf9f6;padding:14px;border-radius:6px;margin:18px 0}",
        ".asma-price-value{font-size:23px;font-weight:700;color:#b38b59}.asma-price-note{font-size:12px;color:#777;margin-top:5px}",
        ".asma-custom-size{display:none;grid-template-columns:1fr 1fr;gap:9px;margin-top:10px}.asma-custom-size.is-visible{display:grid}.asma-custom-size label{font-size:12px;color:#666}.asma-custom-size input{display:block;width:100%;box-sizing:border-box;padding:10px;border:1px solid #ddd;margin-top:5px;font:inherit}",
        ".asma-match{font-size:12px;margin-top:8px;color:#8a5b22}.asma-match.is-valid{color:#277447}",
        ".asma-quantity-control{display:flex;align-items:center}.asma-quantity-control button{width:42px;height:42px;border:1px solid #c9aa70;background:#fffdf7;color:#513716;font-size:20px;cursor:pointer}.asma-quantity-control input{width:64px;height:42px;border:1px solid #c9aa70;border-left:0;border-right:0;text-align:center;font:inherit;background:#fff}.asma-unit-select{display:block;width:100%;margin-top:6px;padding:10px;border:1px solid #c9aa70;background:#fff;font:inherit}",
        ".asma-art-preview{margin:16px 0 18px;padding:14px;border:1px solid #e8e1d7;background:#fbf9f6;border-radius:6px}.asma-art-preview-title{display:block;font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#6f665a;margin-bottom:10px}.asma-art-stage{position:relative;width:100%;aspect-ratio:1920/1261;overflow:hidden;background:#fff;border:1px solid #eee7dc}.asma-room-background{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.asma-art-overlay-wrap{position:absolute;left:50%;top:18%;height:var(--asma-art-height,9.36%);transform:translateX(-50%);display:flex;align-items:center;justify-content:center;transition:height .35s ease;filter:drop-shadow(0 5px 7px rgba(0,0,0,.22))}.asma-art-overlay-wrap img{display:block;height:100%;width:auto;max-width:38vw;object-fit:contain}.asma-art-measure{position:absolute;left:calc(50% + 7%);top:18%;height:var(--asma-art-height,9.36%);border-left:1px solid rgba(45,39,31,.8);transition:height .35s ease;pointer-events:none}.asma-art-measure:before,.asma-art-measure:after{content:\"\";position:absolute;left:-4px;width:7px;border-top:1px solid rgba(45,39,31,.8)}.asma-art-measure:before{top:0}.asma-art-measure:after{bottom:0}.asma-art-measure-label{position:absolute;left:calc(50% + 8%);top:18%;transform:translateY(-50%);padding:3px 6px;background:rgba(255,255,255,.9);color:#40382e;font-size:11px;font-weight:600;white-space:nowrap}.asma-art-dimensions{display:flex;justify-content:space-between;gap:10px;align-items:center;margin-top:10px;font-size:13px;color:#655b50}.asma-art-dimensions strong{font-size:15px;color:#a17a48}.asma-art-note{font-size:11px;color:#8b8378;margin-top:5px}",
        ".asma-selected-preview{font-size:12px;line-height:1.7;color:#5f513f;margin-top:8px;padding:8px;background:#fbf8f3;border-radius:4px;white-space:pre-line}",
        ".asma-clear{border:0;background:none;color:#8b673b;text-decoration:underline;cursor:pointer;padding:0;font:inherit;font-size:12px}",
        ".asma-order-disabled{opacity:.5;cursor:not-allowed!important}",
        ".asma-gallery-main{cursor:zoom-in}.asma-lightbox{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.92);display:none;align-items:center;justify-content:center;padding:20px}",
        ".asma-lightbox.is-open{display:flex}.asma-lightbox img{max-width:95vw;max-height:90vh;object-fit:contain}.asma-lightbox button{position:absolute;top:16px;right:20px;background:#fff;border:0;border-radius:50%;width:42px;height:42px;font-size:25px;cursor:pointer}",
        "@media(max-width:700px){.asma-name-list{grid-template-columns:repeat(4,minmax(0,1fr));max-height:310px}.asma-name-tile{min-height:72px}.asma-name-ar{font-size:17px}.asma-name-en{font-size:9px}.asma-field{margin:15px 0}}"
    ].join("");

    // Keep the live dimension stage measurable and visible inside the product gallery.
    style.textContent += ".asma-gallery-dimension-preview{width:100%;max-width:100%;min-height:0;overflow:visible;box-sizing:border-box}.asma-gallery-dimension-preview[hidden]{display:none!important}.asma-gallery-dimension-preview:not([hidden]){display:block}.asma-gallery-dimension-preview .asma-art-stage{display:block!important;width:100%!important;height:auto!important;min-height:300px!important;aspect-ratio:1920/1261!important;position:relative!important;overflow:hidden!important}.asma-gallery-dimension-preview .asma-room-background{display:block!important;position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important}.asma-gallery-dimension-preview .asma-art-overlay-wrap{display:flex!important;position:absolute!important;left:50%!important;top:18%!important;transform:translateX(-50%)!important}";
    // Keep the artwork measurement line outside the artwork at every size.
    style.textContent += `
      #product-details .asma-art-measure {
        left: 70% !important;
        z-index: 7 !important;
      }
      #product-details .asma-art-measure-label {
        left: calc(70% + 10px) !important;
        z-index: 8 !important;
      }
      @media (max-width: 700px) {
        #product-details .asma-art-measure {
          left: 73% !important;
        }
        #product-details .asma-art-measure-label {
          left: calc(73% + 8px) !important;
        }
      }
    `;
    style.textContent += "#product-details .asma-art-stage .asma-art-overlay-wrap{height:var(--asma-art-height,9%)!important;width:auto!important;max-height:none!important;min-height:0!important}#product-details .asma-art-stage .asma-art-overlay-wrap img{display:block!important;height:100%!important;width:auto!important;max-width:none!important;max-height:100%!important;object-fit:contain!important}#product-details .asma-art-stage .asma-art-measure{height:var(--asma-art-height,9%)!important;min-height:0!important}@media(max-width:700px){#product-details .asma-art-stage .asma-art-overlay-wrap img{max-width:none!important}}";
    style.textContent += ".asma-gallery-control-bar{display:none;grid-template-columns:auto auto minmax(260px,1fr);gap:16px;align-items:start;padding:12px 10px;background:#f5f3ef;box-sizing:border-box;width:100%;overflow-x:auto}.asma-gallery-control-bar .asma-field{margin:0;min-width:0}.asma-gallery-control-bar .asma-field-title{font-size:9px;letter-spacing:.08em;white-space:nowrap;margin:0 0 7px}.asma-gallery-control-bar .asma-options{gap:5px;flex-wrap:nowrap}.asma-gallery-control-bar .asma-choice{min-width:42px;padding:7px 9px;font-size:10px}.asma-gallery-control-bar .asma-colour-choice{width:30px;height:30px;min-width:30px;padding:2px}.asma-gallery-control-bar .asma-colour-dot{width:24px;height:24px}.asma-gallery-control-bar .asma-piece-buttons{gap:4px;padding:0;max-width:260px}.asma-gallery-control-bar .asma-piece-button{padding:7px 9px;font-size:10px}.asma-gallery-control-bar .asma-custom-size{min-width:210px}.asma-gallery-dimension-preview{width:100%;box-sizing:border-box}.asma-gallery-dimension-preview .asma-art-stage{width:100%;min-height:300px;aspect-ratio:1920/1261;position:relative;overflow:hidden}.asma-gallery-dimension-preview .asma-room-background{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.asma-gallery-dimension-preview .asma-art-overlay-wrap{position:absolute;left:50%;top:18%;transform:translateX(-50%);display:flex;align-items:center;justify-content:center}";
    style.textContent += ".asma-options-panel{border:1px solid #e6d6b8;background:#fffdf8;padding:14px 16px;margin:18px 0;border-radius:6px;display:flex;flex-direction:column;gap:14px;align-items:stretch;box-sizing:border-box;width:100%;max-width:100%;min-width:0;overflow:hidden}.asma-options-panel-heading{grid-column:auto;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#67491f;padding-bottom:9px;border-bottom:1px solid #eee2cf}.asma-options-panel .asma-field{margin:0;min-width:0}.asma-options-panel .asma-field-title{font-size:10px;letter-spacing:.08em;white-space:normal;margin-bottom:8px}.asma-options-panel .asma-options{gap:6px;flex-wrap:wrap}.asma-options-panel #asma-sizes{display:flex;gap:8px;flex-wrap:wrap;width:100%;min-width:0}.asma-options-panel #asma-sizes .asma-choice{flex:0 1 auto;min-width:92px;max-width:100%;padding:9px 11px;font-size:11px;box-sizing:border-box}.asma-options-panel .asma-piece-buttons{display:flex;gap:5px;flex-wrap:wrap;overflow:visible;padding:0;max-width:100%;min-width:0}.asma-options-panel .asma-piece-button{padding:8px 9px;font-size:10px}.asma-options-panel .asma-colour-options{gap:7px}.asma-options-panel .asma-colour-choice{width:34px;height:34px;min-width:34px}.asma-options-panel .asma-colour-dot{width:27px;height:27px}.asma-options-panel .asma-custom-size{grid-template-columns:repeat(2,minmax(0,1fr));width:100%;min-width:0}.asma-options-panel .asma-custom-size label{min-width:0}.asma-options-panel .asma-custom-size input{max-width:100%;min-width:0}.asma-gallery-control-bar{display:none!important}@media(max-width:600px){.asma-options-panel{padding:12px}.asma-options-panel .asma-custom-size{grid-template-columns:minmax(0,1fr)}}";
    style.textContent += ".asma-dimension-options{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;padding:16px;margin:14px 0 0;border:1px solid #e6d6b8;border-radius:7px;background:#fffdf8;box-sizing:border-box;width:100%;min-width:0}.asma-dimension-options-heading{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#67491f;padding-bottom:9px;border-bottom:1px solid #eee2cf}.asma-dimension-options .asma-field{margin:0;min-width:0}.asma-dimension-options .asma-field-title{font-size:10px;letter-spacing:.08em;margin:0 0 8px}.asma-dimension-options .asma-options{display:flex;flex-wrap:wrap;gap:8px}.asma-dimension-options .asma-choice{min-width:84px;padding:9px 11px;box-sizing:border-box}.asma-dimension-options .asma-colour-choice{min-width:36px;width:36px;height:36px;padding:3px}.asma-dimension-options .asma-colour-dot{width:28px;height:28px}.asma-dimension-options .asma-custom-size{display:none;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;width:100%;margin-top:10px}.asma-dimension-options .asma-custom-size.is-visible{display:grid}.asma-dimension-options .asma-custom-size label{min-width:0}.asma-dimension-options .asma-custom-size input,.asma-dimension-options .asma-custom-size select{width:100%;max-width:100%;box-sizing:border-box}@media(max-width:600px){.asma-dimension-options{padding:12px}.asma-dimension-options .asma-custom-size{grid-template-columns:minmax(0,1fr)}}";

    style.textContent += `
      /* Compact, single-row piece selector with horizontal scrolling. */
      #product-details .asma-options-panel .asma-piece-buttons {
        display:flex !important; flex-wrap:nowrap !important; overflow-x:auto !important;
        overflow-y:hidden !important; width:100% !important; max-width:100% !important;
        min-width:0 !important; gap:7px !important; padding:3px 2px 11px !important;
        scrollbar-width:thin; -webkit-overflow-scrolling:touch;
      }
      #product-details .asma-options-panel .asma-piece-button {
        flex:0 0 auto !important; white-space:nowrap !important; min-width:max-content !important;
      }
      #product-details .asma-price-box { display:block !important; width:100% !important; box-sizing:border-box !important; margin:12px 0 16px !important; }
      #product-details .asma-price-heading { font-size:11px; font-weight:800; letter-spacing:.1em; text-transform:uppercase; color:#6f542d; margin-bottom:5px; }
      #product-details .asma-price-value { min-height:30px; }
      #product-details .asma-price-note { line-height:1.5; }
    `;
    /* Keep mobile dimension preview geometrically identical to desktop. */
    style.textContent += `
      @media (max-width: 700px) {
        #product-details .asma-gallery-dimension-preview .asma-art-stage,
        #product-details .asma-art-stage {
          aspect-ratio: 1920 / 1261 !important;
          height: auto !important;
          min-height: 0 !important;
          overflow: hidden !important;
        }
        #product-details .asma-art-stage .asma-room-background {
          object-fit: cover !important;
        }
        #product-details .asma-art-stage .asma-art-overlay-wrap {
          left: 50% !important;
          top: 18% !important;
          transform: translateX(-50%) !important;
        }
        #product-details .asma-art-stage .asma-art-overlay-wrap img {
          max-width: none !important;
          max-height: 100% !important;
          width: auto !important;
          height: 100% !important;
          object-fit: contain !important;
        }
      }
    `;
    document.head.appendChild(style);
    // Mobile-only gallery and dimension preview layout fixes.
    style.textContent += `
      @media (max-width: 700px) {
        #product-details .product-layout {
          display: grid !important;
          grid-template-columns: minmax(0, 1fr) !important;
          gap: 18px !important;
          width: 100% !important;
          min-width: 0 !important;
        }
        #product-details .gallery-main,
        #product-details .asma-gallery-dimension-preview {
          width: 100% !important;
          max-width: 100% !important;
          min-width: 0 !important;
          box-sizing: border-box !important;
          overflow: hidden !important;
        }
        #product-details .asma-gallery-dimension-preview {
          padding: 0 !important;
          margin: 0 !important;
        }
        #product-details .asma-art-stage {
          width: 100% !important;
          max-width: 100% !important;
          height: auto !important;
          aspect-ratio: 1920 / 1261 !important;
          overflow: hidden !important;
          box-sizing: border-box !important;
        }
        #product-details .asma-art-stage .asma-room-background {
          position: absolute !important;
          inset: 0 !important;
          display: block !important;
          width: 100% !important;
          height: 100% !important;
          max-height: none !important;
          object-fit: cover !important;
        }
        #product-details .asma-art-overlay-wrap img {
          width: auto !important;
          max-width: none !important;
          height: 100% !important;
          max-height: 100% !important;
          object-fit: contain !important;
        }
        #product-details .asma-art-measure-label,
        #product-details .asma-person-measure-label,
        #product-details .asma-sofa-measure-label {
          font-size: 10px !important;
          padding: 3px 5px !important;
        }
        #product-details .thumbnails {
          display: flex !important;
          flex-wrap: nowrap !important;
          width: 100% !important;
          max-width: 100% !important;
          overflow-x: auto !important;
          overflow-y: hidden !important;
          gap: 8px !important;
          padding: 4px 2px 10px !important;
          box-sizing: border-box !important;
          -webkit-overflow-scrolling: touch;
        }
        #product-details .thumbnails .thumb {
          flex: 0 0 76px !important;
          width: 76px !important;
          height: 76px !important;
        }
        #product-details .product-info {
          width: 100% !important;
          min-width: 0 !important;
          box-sizing: border-box !important;
        }
        #product-details .asma-options,
        #product-details .asma-piece-buttons {
          max-width: 100% !important;
        }
        #product-details {
          max-width: 100% !important;
          overflow-x: clip !important;
        }
      }
    `;

    style.textContent += ".asma-art-overlay-wrap{top:var(--asma-art-top,18%);z-index:4;max-height:72%}.asma-art-measure{top:var(--asma-art-top,18%);z-index:5;min-height:10%;border-left:2px solid #49351c}.asma-art-measure-label{top:var(--asma-art-top,18%);z-index:6;border:1px solid #d7c6a5}.asma-person-measure{position:absolute;left:7.5%;top:25%;height:55%;border-left:2px solid #49351c;z-index:3}.asma-person-measure-label{position:absolute;left:4%;top:23%;z-index:6;padding:3px 6px;background:#fff;border:1px solid #d7c6a5;font-size:11px;font-weight:700}.asma-sofa-measure{position:absolute;left:30%;width:43%;bottom:13%;border-top:2px solid #49351c;z-index:3}.asma-sofa-measure-label{position:absolute;left:48%;bottom:8%;z-index:6;transform:translateX(-50%);padding:3px 7px;background:#fff;border:1px solid #d7c6a5;font-size:11px;font-weight:700}.asma-price-old{color:#8c8173;text-decoration:line-through;font-size:15px;margin-right:10px}.asma-price-sale{color:#30200f;font-size:24px}.asma-price-off{margin-left:9px;padding:4px 7px;background:#d9f0d5;color:#236331;border-radius:4px;font-size:11px;font-weight:800}.asma-choice{min-width:100px;min-height:44px;border:1px solid #c9b184;border-radius:5px;font-weight:600}.asma-choice.is-active{border:2px solid #3b2a16;background:#fff0c8}.asma-field-title{font-weight:700;color:#4e3a20}";

    style.textContent += ".asma-dimension-controls{display:none;margin:12px 0 0;padding:12px 14px;background:#fffdf8;border:1px solid #e4d8c2;border-radius:6px}.asma-dimension-controls .asma-field{margin:8px 0 14px}.asma-dimension-controls .asma-field:last-child{margin-bottom:4px}.asma-dimension-controls .asma-field-title{display:block;margin-bottom:9px}.asma-dimension-controls .asma-options{display:flex;flex-wrap:wrap;gap:8px}.asma-dimension-controls .asma-choice{min-width:72px;padding:9px 12px}.asma-dimension-controls .asma-colour-choice{min-width:38px;padding:3px}.asma-dimension-controls .asma-custom-size{max-width:100%}@media(max-width:700px){.asma-dimension-controls{padding:10px}.asma-dimension-controls .asma-choice{min-width:64px;padding:8px 10px}.asma-dimension-controls .asma-field{margin:8px 0 12px}}";
    style.textContent += ".asma-size-price-choice{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:116px;padding:8px 10px}.asma-size-choice-title{font-size:13px;font-weight:700;white-space:nowrap}.asma-size-choice-price{font-size:12px;font-weight:700;color:#a33b16;white-space:nowrap}.asma-size-price-choice.is-active{background:#fff0c8;border:2px solid #3b2a16}@media(max-width:700px){.asma-size-price-choice{min-width:94px;padding:7px 8px}.asma-size-choice-title{font-size:12px}.asma-size-choice-price{font-size:11px}}";
    style.textContent += ".asma-top-price{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:12px 0 14px}.asma-top-sale{font-size:26px;font-weight:800;color:#d00000}.asma-top-old{font-size:17px;color:#999}.asma-top-badge{display:inline-block;background:#222;color:#fff;font-size:11px;font-weight:700;padding:7px 10px;border-radius:3px;letter-spacing:.3px}.asma-grand-opening-offer{margin:14px 0 18px;padding:15px;background:#171717;color:#fff;border-radius:6px}.asma-grand-opening-offer .grand-opening-title{font-size:14px;font-weight:bold;letter-spacing:1px;margin-bottom:7px}.asma-grand-opening-offer .grand-opening-message{color:#ddd;font-size:12px;margin-bottom:12px}.asma-grand-opening-offer .grand-opening-timer{display:flex;gap:8px;flex-wrap:wrap}.asma-grand-opening-offer .grand-opening-time{min-width:54px;padding:8px 6px;text-align:center;background:#292929;border-radius:4px}.asma-grand-opening-offer .grand-opening-time strong{display:block;color:#f5c75e;font-size:19px}.asma-grand-opening-offer .grand-opening-time small{display:block;color:#ddd;font-size:9px;margin-top:3px}";
    const gallery = root.querySelector(".gallery-main");
    const info = root.querySelector(".product-info");
    if (!gallery || !info) return;

    const assetBase = "products/islamic-calligraphy/99 Names of Allah – Asma Ul Husna Gold Acrylic Islamic Wall Art/images/";
    const dimensionImagePath = assetBase + "golden name of Allah.png";
    const imagePaths = Array.from(new Set([product.image].concat(product.images || [], [dimensionImagePath])));
    const mainImage = gallery.querySelector("#main-product-image");
    if (mainImage) {
        mainImage.src = "../" + imagePaths[0];
        mainImage.alt = product.name;
        mainImage.classList.add("asma-gallery-main");
    }
    const thumbBox = root.querySelector("#thumbnails");
    if (thumbBox) {
        thumbBox.innerHTML = "";
        imagePaths.forEach(function (path, index) {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "thumb" + (index === 0 ? " active" : "");
            button.setAttribute("aria-label", "Show product image " + (index + 1));
            const image = document.createElement("img");
            image.src = "../" + path;
            image.alt = product.name + " — image " + (index + 1);
            button.appendChild(image);
            button.addEventListener("click", function () {
                if (mainImage) mainImage.src = image.src;
                thumbBox.querySelectorAll(".thumb").forEach(function (item) {
                    item.classList.toggle("active", item === button);
                });
            });
            thumbBox.appendChild(button);
        });
    }

    if (gallery && thumbBox && imagePaths.length > 1) { gallery.style.position = "relative"; const nav = document.createElement("div"); nav.className = "asma-gallery-nav"; nav.innerHTML = '<button type="button" data-step="-1" aria-label="Previous image">‹</button><button type="button" data-step="1" aria-label="Next image">›</button>'; gallery.appendChild(nav); nav.querySelectorAll("button").forEach(function(btn){ btn.style.cssText="pointer-events:auto;width:36px;height:36px;border-radius:50%;border:1px solid #ddd;background:#fff;color:#49351c;font-size:25px;cursor:pointer"; btn.addEventListener("click",function(){ const items=Array.from(thumbBox.querySelectorAll(".thumb")); const active=items.findIndex(function(x){return x.classList.contains("active")}); const step=Number(btn.dataset.step); items[(active+step+items.length)%items.length].click(); }); }); nav.style.cssText="position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 10px;pointer-events:none;z-index:8"; nav.querySelectorAll("button").forEach(function(btn){btn.style.pointerEvents="auto"}); }
    const lightbox = document.createElement("div");
    lightbox.className = "asma-lightbox";
    lightbox.innerHTML = '<button type="button" aria-label="Close image">×</button><img alt="Product image enlarged">';
    document.body.appendChild(lightbox);
    const lightboxImage = lightbox.querySelector("img");
    function closeLightbox() { lightbox.classList.remove("is-open"); }
    lightbox.querySelector("button").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
    });
    if (mainImage) {
        mainImage.addEventListener("click", function () {
            lightboxImage.src = mainImage.src;
            lightbox.classList.add("is-open");
        });
        let touchStartX = 0;
        mainImage.addEventListener("touchstart", function (event) {
            touchStartX = event.changedTouches[0].clientX;
        }, { passive: true });
        mainImage.addEventListener("touchend", function (event) {
            const delta = event.changedTouches[0].clientX - touchStartX;
            if (Math.abs(delta) < 45) return;
            const active = Array.from(thumbBox.children).findIndex(function (button) {
                return button.classList.contains("active");
            });
            const next = (active + (delta < 0 ? 1 : -1) + imagePaths.length) % imagePaths.length;
            thumbBox.children[next].click();
        }, { passive: true });
    }

    info.innerHTML = [
        '<div class="rating"><span class="stars">★★★★★</span>&nbsp; HOTANI ACRYLIC STORE</div>',
        '<h1>' + product.name + '</h1>',
        '<div class="asma-top-price" id="asma-top-price"><span class="asma-top-sale">Rs. 3,000</span><del class="asma-top-old">Rs. 4,000</del><span class="asma-top-badge">GRAND OPENING OFFER</span></div>',
        '<div class="grand-opening-offer asma-grand-opening-offer" id="asma-grand-opening-offer"><div class="grand-opening-title">🎉 GRAND OPENING OFFER</div><div class="grand-opening-message">Special launch prices — offer ends soon!</div><div class="grand-opening-timer"><div class="grand-opening-time"><strong id="asma-offer-days">00</strong><small>DAYS</small></div><div class="grand-opening-time"><strong id="asma-offer-hours">00</strong><small>HOURS</small></div><div class="grand-opening-time"><strong id="asma-offer-minutes">00</strong><small>MINUTES</small></div><div class="grand-opening-time"><strong id="asma-offer-seconds">00</strong><small>SECONDS</small></div></div></div>',
        '<p class="description">' + product.description + '</p>',
        '<div class="stock"><span class="stock-dot"></span><strong>Made to order</strong></div>',
        '<div class="asma-customizer">',
        '<section class="asma-art-preview" aria-live="polite"><span class="asma-art-preview-title">See It On Your Wall — Live Size Preview</span><div class="asma-art-stage"><img class="asma-room-background" src="" alt=""><div class="asma-art-overlay-wrap"><img id="asma-art-preview-image" alt="Selected acrylic Allah artwork preview"></div><span class="asma-art-measure"></span><span class="asma-art-measure-label" id="asma-art-measure-label">12 inches</span><span class="asma-person-measure" aria-hidden="true"></span><span class="asma-person-measure-label" aria-hidden="true">5\u20323\u2033</span><span class="asma-sofa-measure" aria-hidden="true"></span><span class="asma-sofa-measure-label" aria-hidden="true">13.1 ft</span></div><div class="asma-art-dimensions"><span>Artwork height</span><strong id="asma-art-dimensions">12 inches</strong></div><div class="asma-art-note">Select a size below to see the artwork scale change against the person and sofa.</div></section>',
        '<div class="asma-field"><span class="asma-field-title">Acrylic Colour</span><div class="asma-options asma-colour-options" id="asma-colours"></div></div>',
        '<div class="asma-field"><span class="asma-field-title">Number of Names</span><div class="asma-piece-buttons" id="asma-piece-buttons"></div><select id="asma-pieces" class="asma-piece-select" aria-hidden="true" tabindex="-1"></select></div>',
        '<div class="asma-field"><span class="asma-field-title">Size (Height of Each Decor)</span><div class="asma-options" id="asma-sizes"></div><div class="asma-custom-size" id="asma-custom-size"><label>Custom width<input id="asma-custom-width" type="number" min="12" max="152.4" step="0.5" placeholder="Minimum 12 inches"></label><label>Custom height<input id="asma-custom-height" type="number" min="12" max="152.4" step="0.5" placeholder="Minimum 12 inches"></label><div class="asma-price-note" style="grid-column:1/-1">Minimum custom dimension: 12 × 12 inches.</div><label style="grid-column:1/-1">Measurement unit<select class="asma-unit-select" id="asma-custom-unit"><option value="inches">Inches</option><option value="cm">Centimetres (cm)</option></select></label></div></div>',
        '<div class="asma-field"><div class="asma-name-summary"><span>Choose your names</span><strong id="asma-selected-count">0 / 1 selected</strong></div>',



        '<div class="asma-name-panel"><div class="asma-name-search-row"><input class="asma-search" id="asma-search" type="search" placeholder="Search names" aria-label="Search the 99 Names of Allah"><button class="asma-clear" id="asma-clear" type="button">Clear all</button></div>',
        '<div class="asma-match" id="asma-match" aria-live="polite">Select the names you want on your product.</div>',
        '<div class="asma-name-list" id="asma-name-list"></div><div class="asma-selected-preview" id="asma-selected-preview">Your selected names will appear here.</div></div></div>',


        '<div class="asma-field"><label class="asma-field-title" for="asma-order-quantity">Order Quantity</label><div class="asma-quantity-control"><button type="button" id="asma-quantity-minus" aria-label="Decrease quantity">−</button><input id="asma-order-quantity" type="number" min="1" max="10" value="1"><button type="button" id="asma-quantity-plus" aria-label="Increase quantity">+</button></div></div>',
        '<div class="asma-price-box"><div class="asma-price-heading">Price</div><div class="asma-price-value" id="asma-price">Price to be confirmed</div><div class="asma-price-note" id="asma-price-note">Select a size and dimensions to see the live price.</div></div>',
        '<button class="action-button add-button asma-order-disabled" id="asma-add-cart" type="button" disabled>ADD TO CART</button>',
        '<button class="action-button buy-button asma-order-disabled" id="asma-buy-now" type="button" disabled>BUY IT NOW — ORDER ON WHATSAPP</button>',
        '</div>'
    ].join("");

    // Enforce a single canonical location for the option fields in the product-info column.
    // This prevents old gallery customizer layouts from leaving controls beside the artwork.
    const previousPanels = info.querySelectorAll(".asma-options-panel");
    previousPanels.forEach(function(panel){ panel.remove(); });
    const previousControlBars = info.querySelectorAll(".asma-gallery-control-bar");
    previousControlBars.forEach(function(bar){ bar.remove(); });
    // Keep all product choices in one separate options box above the name selector.
    // The Dimensions thumbnail shows only the room-scale artwork preview.
    const livePreview = info.querySelector(".asma-art-preview");
    const colourControl = document.getElementById("asma-colours");
    const pieceControl = document.getElementById("asma-piece-buttons");
    const sizeControl = document.getElementById("asma-sizes");
    const namesSummary = info.querySelector(".asma-name-summary");
    if (colourControl && pieceControl && sizeControl && namesSummary) {
        const optionsPanel = document.createElement("section");
        optionsPanel.className = "asma-options-panel";
        optionsPanel.setAttribute("aria-label", "Product options");
        optionsPanel.innerHTML = '<div class="asma-options-panel-heading">Choose Your Options</div>';
        [colourControl, pieceControl, sizeControl].forEach(function(control) {
            const field = control.closest(".asma-field");
            if (field) optionsPanel.appendChild(field);
        });
        const namesField = namesSummary.closest(".asma-field");
        if (namesField && namesField.parentNode) {
            namesField.parentNode.insertBefore(optionsPanel, namesField);
            const priceBox = info.querySelector(".asma-price-box");
            if (priceBox) namesField.parentNode.insertBefore(priceBox, namesField);
            if (priceBox && !info.querySelector(".asma-price-box-bottom")) {
                const bottomPriceBox = priceBox.cloneNode(true);
                bottomPriceBox.classList.add("asma-price-box-bottom");
                bottomPriceBox.querySelector(".asma-price-heading").textContent = "Your Selected Price";
                bottomPriceBox.querySelector(".asma-price-value").id = "asma-price-bottom";
                bottomPriceBox.querySelector(".asma-price-note").id = "asma-price-note-bottom";
                namesField.insertAdjacentElement("afterend", bottomPriceBox);
            }
        }
    }

    if (livePreview && gallery && mainImage) {
        livePreview.classList.add("asma-gallery-dimension-preview");
        livePreview.hidden = true;
        livePreview.style.display = "none";
        livePreview.style.margin = "0";
        livePreview.style.padding = "0";
        livePreview.style.border = "0";
        livePreview.style.background = "transparent";
        livePreview.style.borderRadius = "0";
        livePreview.querySelector(".asma-art-preview-title").style.display = "none";
        livePreview.querySelector(".asma-art-dimensions").style.display = "none";
        livePreview.querySelector(".asma-art-note").style.display = "none";
        gallery.insertBefore(livePreview, mainImage);
        mainImage.style.display = "block";
        const dimensionThumb = document.createElement("button");
        dimensionThumb.type = "button";
        dimensionThumb.className = "thumb asma-dimension-thumb";
        dimensionThumb.setAttribute("aria-label", "Show live dimensions preview");
        dimensionThumb.innerHTML = '<span style="display:flex;width:100%;height:100%;align-items:center;justify-content:center;font-size:10px;color:#4a3215;background:#fff8e8">Dimensions</span>';
        if (thumbBox) {
            thumbBox.appendChild(dimensionThumb);
            dimensionThumb.addEventListener("click", function () {
                livePreview.hidden = false;
                livePreview.style.display = "block";
                livePreview.style.width = "100%";
                livePreview.style.minHeight = "0";
                mainImage.style.display = "none";
                const stage = livePreview.querySelector(".asma-art-stage");
                if (stage) {
                    stage.style.display = "block";
                    stage.style.width = "100%";
                    stage.style.height = "auto";
                    stage.style.minHeight = "300px";
                    stage.style.aspectRatio = "1920 / 1261";
                    const room = stage.querySelector(".asma-room-background");
                    if (room) { room.style.display = "block"; room.style.position = "absolute"; room.style.inset = "0"; room.style.width = "100%"; room.style.height = "100%"; room.style.objectFit = "cover"; }
                    const overlay = stage.querySelector(".asma-art-overlay-wrap");
                    if (overlay) { overlay.style.display = "flex"; overlay.style.position = "absolute"; overlay.style.left = "50%"; overlay.style.top = "18%"; overlay.style.transform = "translateX(-50%)"; }
                }
                updateArtworkPreview();
                thumbBox.querySelectorAll(".thumb").forEach(function(item){ item.classList.toggle("active", item === dimensionThumb); });
            });
            thumbBox.querySelectorAll(".thumb:not(.asma-dimension-thumb)").forEach(function(item) {
                item.addEventListener("click", function () {
                    livePreview.hidden = true;
                    livePreview.style.display = "none";
                    mainImage.style.display = "block";
                });
            });
            livePreview.hidden = true;
            livePreview.style.display = "none";
            mainImage.style.display = "block";
            thumbBox.querySelectorAll(".thumb").forEach(function(item) { item.classList.toggle("active", false); });
        }
    }

    let selectedSize = config.sizes[0];
    let customSizeActive = false;
    let selectedColour = config.colors[0];
    let selectedNames = new Set();
    let currentPrice = null;
    const sizeBox = document.getElementById("asma-sizes");
    const customSizeBox = document.getElementById("asma-custom-size");
    const customWidthInput = document.getElementById("asma-custom-width");
    const customHeightInput = document.getElementById("asma-custom-height");
    const customUnitSelect = document.getElementById("asma-custom-unit");
    const orderQuantityInput = document.getElementById("asma-order-quantity");
    const colourBox = document.getElementById("asma-colours");
    const pieceSelect = document.getElementById("asma-pieces");
    const pieceButtons = document.getElementById("asma-piece-buttons");
    const nameList = document.getElementById("asma-name-list");
    const searchInput = document.getElementById("asma-search");
    const countText = document.getElementById("asma-selected-count");
    const matchText = document.getElementById("asma-match");
    const selectedPreview = document.getElementById("asma-selected-preview");
    const priceText = document.getElementById("asma-price");
    const priceNote = document.getElementById("asma-price-note");
    const addButton = document.getElementById("asma-add-cart");
    const buyButton = document.getElementById("asma-buy-now");
    const artworkPreviewImage = document.getElementById("asma-art-preview-image");
    const artworkDimensions = document.getElementById("asma-art-dimensions");
    const artworkStage = root.querySelector(".asma-art-stage");
    config.sizes.forEach(function (size) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "asma-choice asma-size-price-choice";
        const sizePrice = config.pricing[size] && config.pricing[size]["1"];
        button.innerHTML = '<span class="asma-size-choice-title">' + size.replace("x", " × ") + ' INCH</span>' +
            (sizePrice ? '<span class="asma-size-choice-price">Rs. ' + Number(sizePrice.salePrice).toLocaleString("en-PK") + '</span>' : '');
        button.addEventListener("click", function () {
            selectedSize = size;
            customSizeActive = false;
            customSizeBox.classList.remove("is-visible");
            sizeBox.querySelectorAll("button").forEach(function (item) {
                item.classList.toggle("is-active", item === button);
            });
            updateArtworkPreview();
            updatePriceAndValidity();
        });
        sizeBox.appendChild(button);
    });
    const customSizeButton = document.createElement("button");
    customSizeButton.type = "button";
    customSizeButton.className = "asma-choice";
    customSizeButton.textContent = "Custom Size";
    customSizeButton.addEventListener("click", function () {
        customSizeActive = true;
        selectedSize = "custom";
        sizeBox.querySelectorAll("button").forEach(function (item) { item.classList.toggle("is-active", item === customSizeButton); });
        customSizeBox.classList.add("is-visible");
        updateArtworkPreview();
        updatePriceAndValidity();
    });
    sizeBox.appendChild(customSizeButton);
    config.colors.forEach(function (colour) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "asma-choice asma-colour-choice";
        button.title = colour.label;
        button.setAttribute("aria-label", colour.label);
        button.innerHTML = '<span class="asma-colour-dot" style="background:' + colour.hex + '"></span>';
        button.addEventListener("click", function () {
            selectedColour = colour;
            updateArtworkPreview();
            colourBox.querySelectorAll("button").forEach(function (item) {
                item.classList.toggle("is-active", item === button);
            });

        });
        colourBox.appendChild(button);
    });
    sizeBox.children[0].classList.add("is-active");
    colourBox.children[0].classList.add("is-active");
    // Add a second, synchronized colour + size selector inside the Dimensions view.
    // Both locations operate the same underlying product selections and pricing state.
    if (livePreview && livePreview.querySelector(".asma-art-stage")) {
        const dimensionOptions = document.createElement("div");
        dimensionOptions.className = "asma-dimension-options";
        dimensionOptions.innerHTML = '<div class="asma-dimension-options-heading">Adjust Colour & Size</div>';
        const originalColourField = colourBox.closest(".asma-field");
        const originalSizeField = sizeBox.closest(".asma-field");
        const dimensionColourField = originalColourField.cloneNode(true);
        const dimensionSizeField = originalSizeField.cloneNode(true);
        dimensionColourField.classList.add("asma-dimension-colour-field");
        dimensionSizeField.classList.add("asma-dimension-size-field");
        dimensionColourField.querySelectorAll("[id]").forEach(function(el){ el.removeAttribute("id"); });
        dimensionSizeField.querySelectorAll("[id]").forEach(function(el){ el.removeAttribute("id"); });
        const dimensionColours = dimensionColourField.querySelector(".asma-colour-options");
        const dimensionSizes = dimensionSizeField.querySelector(".asma-options");
        const dimensionCustom = dimensionSizeField.querySelector(".asma-custom-size");
        const dimensionColourTitle = dimensionColourField.querySelector(".asma-field-title");
        const dimensionPrice = document.createElement("span");
        dimensionPrice.className = "asma-dimension-price";
        dimensionPrice.style.cssText = "display:inline-block;margin-left:auto;padding:7px 11px;border:1px solid #e6d6b8;border-radius:5px;background:#fbf5e9;font-size:17px;font-weight:800;letter-spacing:.01em;color:#67491f;text-transform:none;white-space:nowrap;line-height:1.2";
        dimensionPrice.textContent = "RS —";
        if (dimensionColours) {
            dimensionColours.style.width = "100%";
            dimensionColours.style.display = "flex";
            dimensionColours.style.alignItems = "center";
            dimensionColours.appendChild(dimensionPrice);
        }
        dimensionOptions.append(dimensionColourField, dimensionSizeField);
        livePreview.querySelector(".asma-art-stage").insertAdjacentElement("afterend", dimensionOptions);

        function syncDimensionOptions() {
            const liveDimensionPrice = getPrice();
            dimensionPrice.textContent = liveDimensionPrice ? "RS " + Number(liveDimensionPrice.current).toLocaleString("en-PK") : "RS —";
            const sourceColourButtons = Array.from(colourBox.querySelectorAll("button"));
            const copyColourButtons = Array.from(dimensionColours.querySelectorAll("button"));
            sourceColourButtons.forEach(function(button,index){
                if(copyColourButtons[index]) copyColourButtons[index].classList.toggle("is-active",button.classList.contains("is-active"));
            });
            const sourceSizeButtons = Array.from(sizeBox.querySelectorAll("button"));
            const copySizeButtons = Array.from(dimensionSizes.querySelectorAll("button"));
            sourceSizeButtons.forEach(function(button,index){
                if(copySizeButtons[index]) copySizeButtons[index].classList.toggle("is-active",button.classList.contains("is-active"));
            });
            dimensionCustom.classList.toggle("is-visible",customSizeBox.classList.contains("is-visible"));
            const sourceInputs = customSizeBox.querySelectorAll("input,select");
            const copyInputs = dimensionCustom.querySelectorAll("input,select");
            sourceInputs.forEach(function(input,index){ if(copyInputs[index]) copyInputs[index].value=input.value; });
        }
        Array.from(dimensionColours.querySelectorAll("button")).forEach(function(button,index){
            button.addEventListener("click",function(){
                const source=colourBox.querySelectorAll("button")[index];
                if(source) source.click();
                syncDimensionOptions();
            });
        });
        Array.from(dimensionSizes.querySelectorAll("button")).forEach(function(button,index){
            button.addEventListener("click",function(){
                const source=sizeBox.querySelectorAll("button")[index];
                if(source) source.click();
                syncDimensionOptions();
            });
        });
        dimensionCustom.querySelectorAll("input,select").forEach(function(input,index){
            input.addEventListener("input",function(){
                const source=customSizeBox.querySelectorAll("input,select")[index];
                if(source){source.value=input.value;source.dispatchEvent(new Event("input",{bubbles:true}));}
                syncDimensionOptions();
            });
            input.addEventListener("change",function(){
                const source=customSizeBox.querySelectorAll("input,select")[index];
                if(source){source.value=input.value;source.dispatchEvent(new Event("change",{bubbles:true}));}
                syncDimensionOptions();
            });
        });
        colourBox.querySelectorAll("button").forEach(function(button){button.addEventListener("click",syncDimensionOptions);});
        sizeBox.querySelectorAll("button").forEach(function(button){button.addEventListener("click",syncDimensionOptions);});
        customWidthInput.addEventListener("input",syncDimensionOptions);
        customHeightInput.addEventListener("input",syncDimensionOptions);
        customUnitSelect.addEventListener("change",syncDimensionOptions);
        syncDimensionOptions();
    }


    for (let count = config.minimumPieces; count <= config.maximumPieces; count += 1) {
        const option = document.createElement("option");
        option.value = String(count);
        option.textContent = count + (count === 1 ? " Piece" : " Pieces");
        pieceSelect.appendChild(option);
        const pieceButton = document.createElement("button");
        pieceButton.type = "button";
        pieceButton.className = "asma-piece-button" + (count === 1 ? " is-active" : "");
        pieceButton.textContent = option.textContent;
        pieceButton.dataset.count = String(count);
        pieceButton.addEventListener("click", function () {
            const nextCount = Number(pieceButton.dataset.count);
            if (selectedNames.size > nextCount) selectedNames = new Set(Array.from(selectedNames).slice(0, nextCount));
            pieceSelect.value = String(nextCount);
            pieceButtons.querySelectorAll("button").forEach(function (item) {
                item.classList.toggle("is-active", item === pieceButton);
            });
            updateSelection();
            renderNames();
        });
        pieceButtons.appendChild(pieceButton);
    }

    function renderNames() {
        const query = searchInput.value.trim().toLocaleLowerCase();
        nameList.innerHTML = "";
        names.forEach(function (item) {
            const searchable = (item.number + " " + item.arabic + " " + item.transliteration).toLocaleLowerCase();
            if (query && !searchable.includes(query)) return;
            const tile = document.createElement("button");
            tile.type = "button";
            tile.className = "asma-name-tile" + (selectedNames.has(item.number) ? " is-selected" : "");
            tile.setAttribute("aria-pressed", selectedNames.has(item.number) ? "true" : "false");
            tile.setAttribute("aria-label", item.number + ". " + item.arabic + ", " + item.transliteration);
            const number = document.createElement("span");
            number.className = "asma-name-number";
            number.textContent = String(item.number);
            const arabic = document.createElement("span");
            arabic.className = "asma-name-ar";
            arabic.lang = "ar";
            arabic.textContent = item.arabic;
            const english = document.createElement("span");
            english.className = "asma-name-en";
            english.textContent = item.transliteration;
            tile.append(number, arabic, english);
            tile.addEventListener("click", function () {
                if (selectedNames.has(item.number)) selectedNames.delete(item.number);
                else if (selectedNames.size < Number(pieceSelect.value)) selectedNames.add(item.number);
                else {
                    matchText.textContent = "You can select only " + pieceSelect.value + " name(s). Increase Number of Names to select more.";
                    return;
                }
                updateSelection();
                renderNames();
            });
            nameList.appendChild(tile);
        });
        if (!nameList.children.length) {
            const empty = document.createElement("p");
            empty.textContent = "No matching name found.";
            empty.className = "asma-price-note";
            nameList.appendChild(empty);
        }
    }

    function dimensionInches(value) {
        return customUnitSelect && customUnitSelect.value === "cm" ? Number(value) / 2.54 : Number(value);
    }

    function getOrderQuantity() {
        const value = Math.round(Number(orderQuantityInput && orderQuantityInput.value) || 1);
        const safe = Math.min(10, Math.max(1, value));
        if (orderQuantityInput) orderQuantityInput.value = String(safe);
        return safe;
    }

    function updateArtworkPreview() {
        if (!artworkPreviewImage || !artworkDimensions || !artworkStage) return;
        const colourAssets = {
            gold: "golden name of Allah.png",
            black: "Black Wood name of  Allah .png"
        };
        const asset = colourAssets[selectedColour.id] || colourAssets.gold;
        const nextArtworkSrc = "../" + assetBase + asset;
        if (artworkPreviewImage.getAttribute("src") !== nextArtworkSrc) {
            artworkPreviewImage.onload = function () { updateArtworkPreview(); };
            artworkPreviewImage.src = nextArtworkSrc;
        }
        let heightInches;
        let widthInches;
        if (customSizeActive) {
            const width = Number(customWidthInput.value);
            const height = Number(customHeightInput.value);
            widthInches = dimensionInches(width);
            heightInches = dimensionInches(height);
            const unit = customUnitSelect.value === "cm" ? "cm" : "inches";
            artworkDimensions.textContent = (width > 0 ? width : "—") + " × " + (height > 0 ? height : "—") + " " + unit;
        } else {
            const dimensions = String(selectedSize).split("x");
            widthInches = Number(dimensions[0] || selectedSize);
            heightInches = Number(dimensions[1] || selectedSize);
            artworkDimensions.textContent = selectedSize.indexOf("x") >= 0 ? selectedSize.replace("x", " × ") + '" overall size' : selectedSize + '" height';
        }
        const safeHeight = Number.isFinite(heightInches) && heightInches > 0 ? heightInches : 24;
        const safeWidth = Number.isFinite(widthInches) && widthInches > 0 ? widthInches : safeHeight;
        // Scale against both entered dimensions while preserving the artwork's own proportions.
        // This makes the artwork visibly respond when either custom width or height changes.
        const artworkRatio = artworkPreviewImage.naturalWidth > 0 && artworkPreviewImage.naturalHeight > 0
            ? artworkPreviewImage.naturalWidth / artworkPreviewImage.naturalHeight
            : 1;
        const widthLimitedHeight = safeWidth / artworkRatio;
        const effectiveHeight = Math.min(safeHeight, widthLimitedHeight);
        const visualHeight = Math.max(9, Math.min(60, effectiveHeight * 1.8));
        artworkStage.style.setProperty("--asma-art-height", visualHeight + "%");
        artworkStage.style.setProperty("--asma-art-top", "18%");
        const liveWrap = artworkStage.querySelector(".asma-art-overlay-wrap");
        const liveArtwork = artworkStage.querySelector(".asma-art-overlay-wrap img");
        if (liveWrap) liveWrap.style.setProperty("height", visualHeight + "%", "important");
        if (liveArtwork) { liveArtwork.style.setProperty("height", "100%", "important"); liveArtwork.style.setProperty("width", "auto", "important"); }
        const artworkWrap = artworkStage.querySelector(".asma-art-overlay-wrap");
        if (artworkWrap) {
            artworkWrap.style.height = visualHeight + "%";
            artworkWrap.style.maxHeight = "none";
            const overlay = artworkWrap.querySelector("img");
            if (overlay) {
                overlay.style.height = "100%";
                overlay.style.width = "auto";
                overlay.style.maxWidth = "none";
                overlay.style.maxHeight = "100%";
                overlay.style.objectFit = "contain";
            }
        }
        const measureLabel = document.getElementById("asma-art-measure-label");
        if (measureLabel) measureLabel.textContent = customSizeActive ? (customHeightInput.value || "Enter height") + " " + (customUnitSelect.value === "cm" ? "cm" : "inches") : heightInches + '"';
    }

    function getPrice() {
        if (customSizeActive) {
            const width = dimensionInches(customWidthInput.value);
            const height = dimensionInches(customHeightInput.value);
            const customPricing = config.customSize || {};
            const min = Number(customPricing.minimumInches || 12);
            const max = Number(customPricing.maximumInches || 60);
            if (!(width >= min && width <= max && height >= min && height <= max)) return null;
            const area = width * height;
            const pieces = Number(pieceSelect.value) || 1;
            const saleRate = Number(customPricing.saleRatePerSquareInch || (125 / 12));
            const originalRate = Number(customPricing.originalRatePerSquareInch || (125 / 9));
            return {
                current: Math.round(area * saleRate * pieces),
                original: Math.round(area * originalRate * pieces)
            };
        }
        const row = config.pricing[selectedSize] && config.pricing[selectedSize][pieceSelect.value];
        if (!row) return null;
        const original = Number(row.originalPrice);
        const sale = Number(row.salePrice);
        if (Number.isFinite(sale) && sale > 0) {
            return { current: sale, original: Number.isFinite(original) && original > 0 ? original : null };
        }
        if (Number.isFinite(original) && original > 0) return { current: original, original: null };
        return null;
    }
    function formatMoney(value) {
        return "Rs. " + Number(value).toLocaleString("en-PK");
    }
    function selectedNameLines() {
        return names.filter(function (item) { return selectedNames.has(item.number); })
            .map(function (item) { return item.number + ". " + item.arabic + " (" + item.transliteration + ")"; });
    }
    function updateSelection() {
        const count = selectedNames.size;
        const required = Number(pieceSelect.value);
        countText.textContent = count + " / " + required + " selected";
        const matches = count === required;
        matchText.textContent = matches
            ? "Selection complete — " + count + " names for " + required + " pieces."
            : "Select exactly " + required + " names. " + Math.max(0, required - count) + " more needed.";
        matchText.classList.toggle("is-valid", matches);
        if (selectedPreview) {
            const selected = names.filter(function (item) { return selectedNames.has(item.number); });
            selectedPreview.textContent = selected.length
                ? selected.map(function (item) { return item.number + ". " + item.arabic + " — " + item.transliteration; }).join("\n")
                : "Your selected names will appear here.";
        }
        updatePriceAndValidity();
    }
    function updateAsmaTopPrice() {
        const topPrice = document.getElementById("asma-top-price");
        if (!topPrice) return;
        const price = getPrice();
        if (!price) { topPrice.innerHTML = '<span class="asma-top-sale">Custom size — price on request</span>'; return; }
        topPrice.innerHTML = '<span class="asma-top-sale">' + formatMoney(price.current) + '</span>' +
            (price.original ? '<del class="asma-top-old">' + formatMoney(price.original) + '</del>' : '') +
            '<span class="asma-top-badge">GRAND OPENING OFFER</span>';
    }
    function updateAsmaOfferCountdown() {
        const box = document.getElementById("asma-grand-opening-offer");
        const offer = window.HOTANI_PRODUCTS_DATA && window.HOTANI_PRODUCTS_DATA.offer;
        if (!box || !offer) return;
        const now = Date.now();
        const start = new Date(offer.startDate).getTime();
        const end = new Date(offer.endDate).getTime();
        if (!(now >= start && now <= end)) { box.style.display = "none"; return; }
        box.style.display = "block";
        const remaining = Math.max(0, end - now);
        const values = {"asma-offer-days":Math.floor(remaining/86400000),"asma-offer-hours":Math.floor((remaining%86400000)/3600000),"asma-offer-minutes":Math.floor((remaining%3600000)/60000),"asma-offer-seconds":Math.floor((remaining%60000)/1000)};
        Object.keys(values).forEach(function(id){const el=document.getElementById(id);if(el)el.textContent=String(values[id]).padStart(2,"0");});
    }
    function updatePriceAndValidity() {
        const match = selectedNames.size === Number(pieceSelect.value);
        const price = getPrice();
        updateAsmaTopPrice();
        const customMin = config.customSize ? config.customSize.minimumInches : 12;
        const customMax = config.customSize ? config.customSize.maximumInches : 60;
        const width = dimensionInches(customWidthInput.value);
        const height = dimensionInches(customHeightInput.value);
        const customDimensionsValid = !customSizeActive || (width >= customMin && width <= customMax && height >= customMin && height <= customMax);
        currentPrice = price ? price.current : null;
        if (price) {
            priceText.innerHTML = price.original
                ? '<div class="asma-price-line"><span class="asma-price-label">Original Price</span><del class="asma-price-old">' + formatMoney(price.original) + '</del></div><div class="asma-price-line asma-sale-line"><span class="asma-price-label">Sale Price</span><strong class="asma-price-sale">' + formatMoney(price.current) + '</strong><span class="asma-price-off">25% OFF</span></div>'
                : '<div class="asma-price-line asma-sale-line"><span class="asma-price-label">Price</span><strong class="asma-price-sale">' + formatMoney(price.current) + '</strong></div>';
            priceNote.textContent = (customSizeActive
                ? customWidthInput.value + " × " + customHeightInput.value + " " + (customUnitSelect.value === "cm" ? "cm" : "inches")
                : selectedSize.replace("x", " × ") + " inches") +
                " • " + pieceSelect.value + (Number(pieceSelect.value) === 1 ? " piece" : " pieces") +
                (price.original ? " • You save " + formatMoney(price.original - price.current) : "");
        } else if (customSizeActive) {
            priceText.textContent = "Enter valid custom dimensions";
            priceNote.textContent = "Enter width and height between " + customMin + " and " + customMax + " inches to calculate the price automatically.";
        } else {
            priceText.textContent = "Price to be confirmed";
            priceNote.textContent = "No price is configured for this size and quantity yet. Set it in the product.js pricing table before accepting orders.";
        }
        const bottomPrice = document.getElementById("asma-price-bottom");
        const bottomPriceNote = document.getElementById("asma-price-note-bottom");
        if (bottomPrice) bottomPrice.innerHTML = priceText.innerHTML;
        if (bottomPriceNote) bottomPriceNote.textContent = priceNote.textContent;
        const canOrder = match && customDimensionsValid && !!price;
        addButton.textContent = !match ? "SELECT " + Math.max(0, Number(pieceSelect.value) - selectedNames.size) + " NAME(S) TO ADD TO CART" : (price ? "ADD TO CART" : (customSizeActive ? "ENTER VALID CUSTOM SIZE" : "REQUEST PRICE ON WHATSAPP"));
        addButton.disabled = !match || !customDimensionsValid;
        addButton.classList.toggle("asma-order-disabled", addButton.disabled);
        buyButton.disabled = !canOrder;
        buyButton.classList.toggle("asma-order-disabled", !canOrder);
    }

    searchInput.addEventListener("input", renderNames);
    [customWidthInput, customHeightInput, customUnitSelect].forEach(function (input) {
        input.addEventListener("input", function () { updateArtworkPreview(); updatePriceAndValidity(); });
    });
    orderQuantityInput.addEventListener("change", function () { getOrderQuantity(); updatePriceAndValidity(); });
    orderQuantityInput.addEventListener("input", updatePriceAndValidity);
    document.getElementById("asma-quantity-minus").addEventListener("click", function () { orderQuantityInput.value = String(Math.max(1, getOrderQuantity() - 1)); updatePriceAndValidity(); });
    document.getElementById("asma-quantity-plus").addEventListener("click", function () { orderQuantityInput.value = String(Math.min(10, getOrderQuantity() + 1)); updatePriceAndValidity(); });

    pieceSelect.addEventListener("change", function () {
        updateSelection();
    });
    document.getElementById("asma-clear").addEventListener("click", function () {
        selectedNames.clear();
        updateSelection();
        renderNames();
    });
    renderNames();
    updateArtworkPreview();
    updateAsmaTopPrice();
    updateAsmaOfferCountdown();
    window.setInterval(updateAsmaOfferCountdown, 1000);
    updateSelection();

    function orderDetails() {
        return {
            productId: product.id,
            productName: product.name,
            sku: product.sku,
            size: customSizeActive
                ? "Custom size: " + customWidthInput.value + " x " + customHeightInput.value + " " + (customUnitSelect.value === "cm" ? "cm" : "inches")
                : selectedSize + " x " + selectedSize + " inches",
            customSize: customSizeActive,
            orderQuantity: getOrderQuantity(),
            colour: selectedColour.label,
            pieces: Number(pieceSelect.value),
            selectedNames: selectedNameLines(),
            originalPrice: getPrice() ? getPrice().original : null,
            salePrice: currentPrice,
            totalPrice: currentPrice
        };
    }
    function addToCart() {
        const details = orderDetails();
        if (details.selectedNames.length !== details.pieces) {
            matchText.textContent = 'Please select exactly ' + details.pieces + ' name(s) before adding to cart.';
            matchText.classList.remove('is-valid');
            return;
        }
        if (!details.salePrice) {
            if (customSizeActive) { buyOnWhatsApp(); return; }
            alert('Price is not configured for this selected size. Please contact HOTANI.');
            return;
        }
        if (typeof window.HOTANI_ADD_TO_CART !== 'function') {
            alert('Cart system did not load. Please refresh the page and try again.');
            return;
        }
        try {
            window.HOTANI_ADD_TO_CART({
                id: product.id + '-' + Date.now(),
                productId: product.id,
                name: product.name,
                price: currentPrice,
                image: product.image,
                quantity: details.orderQuantity,
                customSize: details.size + ' • ' + details.pieces + ' pieces • ' + details.colour,
                productUrl: window.location.origin + '/pages/product-details.html?id=' + encodeURIComponent(product.id),
                customDetails: null,
                customOptions: details
            });
        } catch (error) {
            console.error('HOTANI cart add failed:', error);
            alert('Product could not be added to cart. Please refresh and try again, or order on WhatsApp.');
        }
    }
    function buyOnWhatsApp() {
        const details = orderDetails();
        const orderQuantity = details.orderQuantity;
        let message = "Assalam-o-Alaikum HOTANI ACRYLIC STORE!\n\nI would like to order:\n";
        message += "Product: " + product.name + "\nSKU: " + product.sku + "\n";
        message += "Size: " + details.size + "\nColour: " + details.colour + "\nPieces: " + details.pieces + "\nOrder quantity: " + orderQuantity + "\n";
        message += "Selected Names of Allah (" + details.selectedNames.length + "):\n" + details.selectedNames.join("\n") + "\n";
        message += "Unit price: " + formatMoney(currentPrice) + "\nTotal: " + formatMoney(currentPrice * orderQuantity) + "\n";
        message += "Product Link: " + window.location.href + "\n\nPlease confirm my order. JazakAllah.";
        window.open("https://wa.me/923336461771?text=" + encodeURIComponent(message), "_blank");
    }
    addButton.addEventListener("click", addToCart);
    buyButton.addEventListener("click", buyOnWhatsApp);
})();