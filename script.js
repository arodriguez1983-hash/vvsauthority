(function () {
  "use strict";

  var CART_KEY = "vvs-authority-cart";
  var WHATNOT_URL = "https://www.whatnot.com/user/vvs_authority";
  var TIKTOK_URL = "https://www.tiktok.com/@vvs_authority";
  var CONTACT_HREF = "contact.html";

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $all(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function getCart() {
    try {
      var raw = localStorage.getItem(CART_KEY);
      var items = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(items)) return [];
      return items.filter(function (item) {
        return item && item.id && Number(item.qty) > 0;
      });
    } catch (err) {
      return [];
    }
  }

  function setCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    updateCartCount();
  }

  function cartCount() {
    return getCart().reduce(function (sum, item) {
      return sum + Number(item.qty || 0);
    }, 0);
  }

  function updateCartCount() {
    var count = cartCount();
    $all("[data-cart-count]").forEach(function (el) {
      el.textContent = String(count);
    });
  }

  function findProduct(id) {
    if (typeof PRODUCTS === "undefined") return null;
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
  }

  function isBuyable(product) {
    return !!(
      product &&
      !product.placeholder &&
      product.paypalLink &&
      product.paypalLink !== "#"
    );
  }

  function isContactToBuy(product) {
    return !!(product && product.contactToBuy && !isBuyable(product));
  }

  function isWhatnotBuy(product) {
    return !!(product && product.whatnotTitle && !isBuyable(product));
  }

  function whatnotHref() {
    return WHATNOT_URL;
  }

  function isExamplePrice(product) {
    return !!(
      product &&
      product.placeholder &&
      !product.contactToBuy &&
      !product.messageForPrice &&
      typeof product.price === "number"
    );
  }

  function formatPrice(product) {
    if (!product || product.messageForPrice || product.price == null || product.price === "") {
      return "Message for price";
    }
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    }).format(product.price);
  }

  function formatMoney(amount) {
    if (amount == null || isNaN(amount)) return "—";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    }).format(amount);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function addToCart(id, qty) {
    qty = Number(qty || 1);
    if (qty < 1) return;
    var product = findProduct(id);
    if (!product) return;
    if (isWhatnotBuy(product)) {
      window.open(WHATNOT_URL, "_blank", "noopener,noreferrer");
      return;
    }
    // Live PayPal links on this site are fixed-price for a single piece.
    // Quantity is not sent to PayPal, so buyable items stay at qty 1.
    if (isBuyable(product)) qty = 1;
    var items = getCart();
    var found = false;
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id) {
        if (isBuyable(product)) {
          showToast(product.name + " is already in your cart (limited to 1)");
          return;
        }
        items[i].qty = Number(items[i].qty) + qty;
        found = true;
        break;
      }
    }
    if (!found) items.push({ id: id, qty: qty });
    setCart(items);
    showToast(product.name + " added to cart");
    if ($("[data-cart-page]")) renderCartPage();
  }

  function setQty(id, qty) {
    qty = Number(qty);
    var product = findProduct(id);
    // Fixed-price PayPal links charge one unit, so do not allow qty > 1
    // on items that actually check out.
    if (isBuyable(product) && qty >= 1) qty = 1;
    var items = getCart();
    if (qty < 1) {
      items = items.filter(function (item) { return item.id !== id; });
    } else {
      items.forEach(function (item) {
        if (item.id === id) item.qty = qty;
      });
    }
    setCart(items);
    if ($("[data-cart-page]")) renderCartPage();
  }

  function removeFromCart(id) {
    setCart(getCart().filter(function (item) { return item.id !== id; }));
    if ($("[data-cart-page]")) renderCartPage();
  }

  function clearCart() {
    setCart([]);
    if ($("[data-cart-page]")) renderCartPage();
  }

  function normalizeCart() {
    var items = getCart();
    var changed = false;
    var next = [];
    items.forEach(function (item) {
      var product = findProduct(item.id);
      if (!product) {
        changed = true;
        return;
      }
      if (isBuyable(product) && Number(item.qty) > 1) {
        item.qty = 1;
        changed = true;
      }
      next.push(item);
    });
    if (changed) setCart(next);
  }

  function buyNow(product) {
    if (isBuyable(product)) {
      window.open(product.paypalLink, "_blank", "noopener,noreferrer");
      return;
    }
    if (isWhatnotBuy(product)) {
      window.open(WHATNOT_URL, "_blank", "noopener,noreferrer");
      return;
    }
    window.location.href = CONTACT_HREF;
  }

  function buyNowButton(product) {
    if (isBuyable(product)) {
      return (
        '<a class="btn primary small" href="' +
        escapeHtml(product.paypalLink) +
        '" target="_blank" rel="noopener noreferrer" data-buy-now="' +
        escapeHtml(product.id) +
        '">Buy Now</a>'
      );
    }
    if (isWhatnotBuy(product)) {
      return (
        '<a class="btn primary small" href="' +
        escapeHtml(WHATNOT_URL) +
        '" target="_blank" rel="noopener noreferrer" data-buy-now="' +
        escapeHtml(product.id) +
        '">Buy on Whatnot</a>'
      );
    }
    var label = isContactToBuy(product) ? "Message us to buy" : "Coming soon / message us";
    return (
      '<a class="btn small" href="' +
      CONTACT_HREF +
      '" data-buy-now="' +
      escapeHtml(product.id) +
      '">' + label + "</a>"
    );
  }

  function productAlt(product, imageObj) {
    if (imageObj && imageObj.alt) return imageObj.alt;
    if (product && product.imageAlt) return product.imageAlt;
    return product && product.name ? product.name : "";
  }

  function webpSrc(src) {
    if (!src || src.indexOf("assets/images/") !== 0) return "";
    if (!/\.jpe?g$/i.test(src)) return "";
    return src.replace(/\.jpe?g$/i, ".webp");
  }

  function productPictureHTML(src, alt, imgAttrs) {
    var img = "<img src=\"" + escapeHtml(src) + "\" alt=\"" + escapeHtml(alt) + "\"" + (imgAttrs ? " " + imgAttrs : "") + ">";
    var webp = webpSrc(src);
    if (!webp) return img;
    return "<picture><source type=\"image/webp\" srcset=\"" + escapeHtml(webp) + "\">" + img + "</picture>";
  }

  function galleryImages(product) {
    if (product && Array.isArray(product.images) && product.images.length) {
      return product.images.filter(function (item) { return item && item.src; });
    }
    return product && product.image ? [{ src: product.image, alt: productAlt(product) }] : [];
  }

  function productCardHTML(product) {
    var priceNote = "";
    if (isContactToBuy(product)) {
      priceNote = '<span class="price-note">Message us to buy</span>';
    } else if (isExamplePrice(product)) {
      priceNote = '<span class="price-note">Example price</span>';
    }

    var views = galleryImages(product);
    var main = views[0] || { src: product.image, alt: productAlt(product) };
    var media =
      '<div class="product-media">' +
        productPictureHTML(main.src, productAlt(product, main), 'data-product-main-image') +
      "</div>";
    if (views.length > 1) {
      media =
        '<div class="product-media">' +
          productPictureHTML(main.src, productAlt(product, main), 'data-product-main-image') +
          '<div class="product-thumbs" role="group" aria-label="More photos">' +
          views.map(function (view, index) {
            return (
              '<button type="button" class="product-thumb' + (index === 0 ? " is-active" : "") + '" data-gallery-src="' +
              escapeHtml(view.src) +
              '" data-gallery-alt="' +
              escapeHtml(productAlt(product, view)) +
              '"' +
              (webpSrc(view.src) ? ' data-gallery-webp="' + escapeHtml(webpSrc(view.src)) + '"' : "") +
              ' aria-label="View photo ' + (index + 1) + '">' +
              '<img src="' + escapeHtml(view.src) + '" alt="">' +
              "</button>"
            );
          }).join("") +
          "</div>" +
        "</div>";
    }

    return (
      '<article class="product" data-product-id="' + escapeHtml(product.id) + '">' +
        media +
        "<div>" +
          '<div class="product-tags">' +
            '<span class="tag">' + escapeHtml(categoryLabel(product.category)) + "</span>" +
            (product.cert ? '<span class="tag cert">' + escapeHtml(product.cert) + " Certified</span>" : "") +
          "</div>" +
          "<h3>" + escapeHtml(product.name) + "</h3>" +
          "<p>" + escapeHtml(product.description) + "</p>" +
          (isWhatnotBuy(product) ? '<p class="one-of-a-kind">One of a kind — once it&#39;s sold, it&#39;s gone</p>' : "") +
          '<p class="price">' + formatPrice(product) + priceNote + "</p>" +
          '<div class="product-actions">' +
            (isWhatnotBuy(product) ? "" : '<button type="button" class="btn small" data-add-to-cart="' + escapeHtml(product.id) + '">Add to Cart</button>') +
            buyNowButton(product) +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function categoryLabel(cat) {
    var map = {
      diamonds: "Lab Diamond",
      moissanite: "Moissanite",
      gemstones: "Gemstone",
      jewelry: "Jewelry"
    };
    return map[cat] || cat || "Featured";
  }

  function renderProductContainers() {
    if (typeof PRODUCTS === "undefined") return;
    $all("[data-category]").forEach(function (container) {
      var cat = container.getAttribute("data-category");
      var list;
      if (cat === "featured") {
        list = PRODUCTS.filter(function (p) { return p.featured; });
        if (!list.length) {
          list = PRODUCTS.filter(function (p) { return p.category === "gemstones"; });
        }
      } else if (cat) {
        list = PRODUCTS.filter(function (p) { return p.category === cat; });
      } else {
        list = PRODUCTS.slice();
      }
      if (!list.length) {
        var filters = container.parentElement && container.parentElement.querySelector(".filters");
        if (filters) filters.setAttribute("hidden", "hidden");
        container.classList.add("is-empty");
        container.innerHTML =
          '<div class="notice center empty-collection">' +
            "<h2>New stones are added after each show</h2>" +
            "<p>Check back soon or watch us live on Whatnot. Until then, shop the certified lab-grown gemstones currently listed.</p>" +
            '<div class="cta-row">' +
              '<a class="btn primary" href="https://www.whatnot.com/user/vvs_authority" target="_blank" rel="noopener noreferrer">Watch us live on Whatnot</a>' +
              '<a class="btn" href="gemstones.html">Shop gemstones</a>' +
            "</div>" +
          "</div>";
        return;
      }
      container.classList.remove("is-empty");
      container.innerHTML = list.map(productCardHTML).join("");
    });
  }

  function renderCartPage() {
    var root = $("[data-cart-page]");
    if (!root) return;

    var listEl = $("[data-cart-list]", root);
    var summaryEl = $("[data-cart-summary]", root);
    var items = getCart();
    var lines = [];
    var payableSubtotal = 0;
    var exampleSubtotal = 0;
    var contactSubtotal = 0;
    var payableItems = [];
    var exampleCount = 0;
    var contactCount = 0;
    var unpricedCount = 0;

    items.forEach(function (item) {
      var product = findProduct(item.id);
      if (!product) return;
      var qty = Number(item.qty);
      if (isBuyable(product) && qty > 1) qty = 1;
      var buyable = isBuyable(product);
      var contactBuy = isContactToBuy(product);
      var isExample = isExamplePrice(product);
      var lineTotal = null;
      if (buyable) {
        lineTotal = product.price * qty;
        payableSubtotal += lineTotal;
        payableItems.push(product);
      } else if (contactBuy) {
        lineTotal = product.price * qty;
        contactSubtotal += lineTotal;
        contactCount += 1;
      } else if (isExample) {
        lineTotal = product.price * qty;
        exampleSubtotal += lineTotal;
        exampleCount += 1;
      } else {
        unpricedCount += 1;
      }

      var buyAction = buyable
        ? '<a class="btn primary small" href="' + escapeHtml(product.paypalLink) + '" target="_blank" rel="noopener noreferrer">Buy Now</a>'
        : isWhatnotBuy(product)
          ? '<a class="btn primary small" href="' + escapeHtml(WHATNOT_URL) + '" target="_blank" rel="noopener noreferrer">Buy on Whatnot</a>'
        : '<a class="btn small" href="' + CONTACT_HREF + '">' + (contactBuy ? "Message us to buy" : "Coming soon / message us") + "</a>";

      var qtyControls;
      if (buyable) {
        qtyControls =
          '<div class="qty">' +
            '<span>Qty: 1 <span class="price-note">Unique piece — PayPal charges one item</span></span>' +
          "</div>";
      } else {
        qtyControls =
          '<div class="qty">' +
            '<button type="button" data-qty-delta="-1" data-id="' + escapeHtml(product.id) + '" aria-label="Decrease quantity">−</button>' +
            '<input type="number" min="1" value="' + qty + '" data-qty-input="' + escapeHtml(product.id) + '" aria-label="Quantity">' +
            '<button type="button" data-qty-delta="1" data-id="' + escapeHtml(product.id) + '" aria-label="Increase quantity">+</button>' +
          "</div>";
      }

      lines.push(
        '<article class="cart-item" data-cart-item="' + escapeHtml(product.id) + '">' +
          productPictureHTML(product.image, productAlt(product)) +
          "<div>" +
            "<h3>" + escapeHtml(product.name) + "</h3>" +
            '<div class="meta">' + formatPrice(product) + (isExample ? " · Example price (not payable)" : "") + (contactBuy ? " · Message us to buy" : "") + (buyable ? " · Live PayPal checkout" : "") + "</div>" +
            qtyControls +
            '<div class="cart-item-actions">' +
              buyAction +
              '<button type="button" class="btn ghost small" data-remove="' + escapeHtml(product.id) + '">Remove</button>' +
            "</div>" +
          "</div>" +
          '<div class="line-total">' + (lineTotal == null ? "—" : formatMoney(lineTotal)) + (isExample ? '<span class="price-note">Example</span>' : "") + (contactBuy ? '<span class="price-note">Message us to buy</span>' : "") + "</div>" +
        "</article>"
      );
    });

    if (!lines.length) {
      listEl.innerHTML =
        '<div class="notice center empty-cart">' +
          "<h2>Your cart is empty</h2>" +
          "<p>Browse the certified lab-grown gemstones currently listed, or watch us live on Whatnot.</p>" +
          '<div class="cta-row" style="justify-content:center">' +
            '<a class="btn primary" href="gemstones.html">Shop gemstones</a>' +
            '<a class="btn" href="index.html">Back to home</a>' +
          "</div>" +
        "</div>";
      summaryEl.innerHTML = "";
      summaryEl.hidden = true;
      return;
    }

    listEl.innerHTML = lines.join("");
    summaryEl.hidden = false;

    var checkoutNote =
      "<p>There is no combined cart checkout. Each live PayPal button charges only that one item, at the official price. " +
      "Items with a listed price but no PayPal link yet cannot be paid here — message us on Whatnot or TikTok to purchase. " +
      "Example prices are display-only and cannot be paid on this site.</p>";

    if (contactCount) {
      checkoutNote +=
        "<p>" +
        contactCount +
        " item" + (contactCount === 1 ? " has" : "s have") +
        " a listed price and " + (contactCount === 1 ? "needs" : "need") +
        " you to message us to buy. " + (contactCount === 1 ? "It is" : "They are") +
        " not included in Payable now.</p>";
    }

    if (exampleCount) {
      checkoutNote +=
        "<p>" +
        exampleCount +
        " item" + (exampleCount === 1 ? " has" : "s have") +
        " an example price and " + (exampleCount === 1 ? "is" : "are") +
        " not included in Payable now.</p>";
    }

    if (unpricedCount) {
      checkoutNote +=
        "<p>" +
        unpricedCount +
        " item" + (unpricedCount === 1 ? " needs" : "s need") +
        " a quoted price before purchase.</p>";
    }

    if (!payableItems.length && items.length) {
      checkoutNote += "<p>None of the items in your cart have a live PayPal checkout link.</p>";
    }

    var payableButtons = payableItems.map(function (product) {
      return (
        '<a class="btn primary" href="' +
        escapeHtml(product.paypalLink) +
        '" target="_blank" rel="noopener noreferrer">Pay ' +
        formatMoney(product.price) +
        " for " +
        escapeHtml(product.name) +
        "</a>"
      );
    }).join("");

    summaryEl.innerHTML =
      "<h2>Order summary</h2>" +
      '<div class="summary-row"><span>Items</span><span>' + cartCount() + "</span></div>" +
      '<div class="summary-row total"><span>Payable now</span><span>' + (payableItems.length ? formatMoney(payableSubtotal) : "—") + "</span></div>" +
      (contactCount
        ? '<div class="summary-row"><span>Message us to buy</span><span>' + formatMoney(contactSubtotal) + "</span></div>"
        : "") +
      (exampleCount
        ? '<div class="summary-row"><span>Example prices (not charged)</span><span>' + formatMoney(exampleSubtotal) + "</span></div>"
        : "") +
      '<div class="notice" style="margin-top:18px">' + checkoutNote + "</div>" +
      '<div class="cta-row">' +
        payableButtons +
        '<a class="btn" href="' + WHATNOT_URL + '" target="_blank" rel="noopener noreferrer">Message on Whatnot</a>' +
        '<a class="btn" href="' + TIKTOK_URL + '" target="_blank" rel="noopener noreferrer">Message on TikTok</a>' +
      "</div>";
  }

  function showToast(message) {
    var el = $(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () {
      el.classList.remove("show");
    }, 2200);
  }

  function onClick(event) {
    var thumb = event.target.closest("[data-gallery-src]");
    if (thumb) {
      event.preventDefault();
      var media = thumb.closest(".product-media");
      if (media) {
        var img = media.querySelector("[data-product-main-image]");
        var source = media.querySelector("source[type='image/webp']");
        if (img) {
          img.src = thumb.getAttribute("data-gallery-src");
          img.alt = thumb.getAttribute("data-gallery-alt") || img.alt;
        }
        if (source) {
          source.srcset = thumb.getAttribute("data-gallery-webp") || webpSrc(thumb.getAttribute("data-gallery-src")) || source.srcset;
        }
        $all("[data-gallery-src]", media).forEach(function (btn) {
          btn.classList.toggle("is-active", btn === thumb);
        });
      }
      return;
    }

    var addBtn = event.target.closest("[data-add-to-cart]");
    if (addBtn) {
      event.preventDefault();
      addToCart(addBtn.getAttribute("data-add-to-cart"), 1);
      return;
    }

    var removeBtn = event.target.closest("[data-remove]");
    if (removeBtn) {
      event.preventDefault();
      removeFromCart(removeBtn.getAttribute("data-remove"));
      return;
    }

    var qtyBtn = event.target.closest("[data-qty-delta]");
    if (qtyBtn) {
      event.preventDefault();
      var id = qtyBtn.getAttribute("data-id");
      var delta = Number(qtyBtn.getAttribute("data-qty-delta"));
      var current = getCart().filter(function (item) { return item.id === id; })[0];
      var next = (current ? Number(current.qty) : 0) + delta;
      setQty(id, next);
      return;
    }

    var buyLink = event.target.closest("[data-buy-now]");
    if (buyLink) {
      var product = findProduct(buyLink.getAttribute("data-buy-now"));
      if (product && !isBuyable(product)) {
        // Let the contact.html href navigate normally.
        return;
      }
    }
  }

  function onChange(event) {
    var input = event.target.closest("[data-qty-input]");
    if (!input) return;
    var qty = Math.max(1, parseInt(input.value, 10) || 1);
    setQty(input.getAttribute("data-qty-input"), qty);
  }

  function initNav() {
    $all(".menu").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var links = $(".links");
        if (!links) return;
        var open = links.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
    $all("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }


  document.addEventListener("click", onClick);
  document.addEventListener("change", onChange);
  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    if ($("[data-clear-cart]")) {
      clearCart();
    }
    normalizeCart();
    updateCartCount();
    renderProductContainers();
    renderCartPage();
  });

  // Expose a small API for tests.
  window.VVS = {
    getCart: getCart,
    setCart: setCart,
    addToCart: addToCart,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    setQty: setQty,
    normalizeCart: normalizeCart,
    cartCount: cartCount,
    findProduct: findProduct,
    isBuyable: isBuyable,
    isContactToBuy: isContactToBuy,
    isWhatnotBuy: isWhatnotBuy,
    isExamplePrice: isExamplePrice,
    formatPrice: formatPrice,
    renderProductContainers: renderProductContainers,
    renderCartPage: renderCartPage
  };
})();
