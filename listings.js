/* ==================================================================
   AGS NEW ARRIVALS & GALLERY  ·  edit this file to add new cars, vehicles and property
   ------------------------------------------------------------------
   This file feeds:
     - the "New arrivals" preview on the home page: the FIRST 3 items below
     - the gallery page (gallery.html): every item below
   So always put the newest item at the TOP of the list.
   (The main cards on the home page are written inside index.html, so the
    home page never looks empty, even if this file is missing.)

   EACH ITEM LOOKS LIKE THIS:
     { type:"car", title:"Toyota Camry 2018", price:"₦12,500,000",
       details:"Foreign used, automatic, 45,000 km", photo:"images/camry.jpg",
       status:"available" },

   type:    car       = car for sale
            ride      = vehicle for pick-up and drop-off
            property  = property for sale or rent
   status:  available      green label
            not available  grey label (booked or on a trip)
            sold           red label
            hidden         removed from the website, but kept here for later
   photo:   upload the photo into the images folder, then write
            images/the-file-name.jpg  (small letters, no spaces)
   price:   write the price, or "Ask for price"

   TO CHANGE A STATUS: change only the word between the quotes after status:
   TO ADD AN ITEM:     copy one whole line from { to }, including the comma
                       at the end, paste it at the TOP of the list, and edit it.
   TO REMOVE AN ITEM:  set its status to "hidden", or delete the whole line.
   Keep every quote mark " and every comma , in place.
   ================================================================== */

var AGS_LISTINGS = [

  /* ---------- NEWEST FIRST: the first 3 show on the home page ---------- */
  { type:"car", title:"Convertible", price:"Ask for price", details:"Soft-top convertible with leather seats. Ask for the year and condition.", photo:"images/new-1.jpg", status:"available" },
  { type:"car", title:"Black luxury saloon", price:"Ask for price", details:"Executive saloon in black. Ask for the model, year and price.", photo:"images/new-2.jpg", status:"available" },
  { type:"property", title:"Apartment block", price:"Ask for price", details:"Flats in a multi-storey residential building. Ask for the area and units.", photo:"images/new-3.jpg", status:"available" },

  /* ---------- CARS FOR SALE ---------- */
  { type:"car", title:"SUV / 4x4", price:"Ask for price", details:"Strong, roomy and ready for Lagos roads. Ask for the models we have now.", photo:"images/car-1.jpg", status:"available" },
  { type:"car", title:"Crossover", price:"Ask for price", details:"Comfortable everyday cars for families. Ask for year and condition.", photo:"images/car-2.jpg", status:"available" },
  { type:"car", title:"Executive saloon", price:"Ask for price", details:"Clean, well-kept saloon cars for business and personal use.", photo:"images/car-3.jpg", status:"available" },

  /* ---------- PICK-UP & DROP-OFF VEHICLES ---------- */
  { type:"ride", title:"Executive saloon with driver", price:"Ask for price", details:"For airport runs, meetings and city trips. Up to 4 passengers.", photo:"images/ride-1.jpg", status:"available" },
  { type:"ride", title:"7-seater for families and groups", price:"Ask for price", details:"Room for the family and the luggage, within Lagos or between states.", photo:"images/ride-2.jpg", status:"available" },
  { type:"ride", title:"Delivery van", price:"Ask for price", details:"For goods, relocation and declutter jobs across Lagos and beyond.", photo:"images/ride-3.jpg", status:"available" },

  /* ---------- PROPERTY ---------- */
  { type:"property", title:"Residential apartments", price:"Ask for price", details:"Flats for rent and sale in Lagos. Tell us the area and your budget.", photo:"images/property-1.jpg", status:"available" },
  { type:"property", title:"Flats and family homes", price:"Ask for price", details:"From one-bedroom flats to family homes. We help you find the right one.", photo:"images/property-2.jpg", status:"available" },
  { type:"property", title:"Commercial and office space", price:"Ask for price", details:"Offices and business space to buy or rent.", photo:"images/property-3.jpg", status:"available" }

];

/* WhatsApp number that every "Ask on WhatsApp" button sends to (country code, no + and no spaces) */
var AGS_WHATSAPP = "2348068028179";


/* ==================================================================
   NOTHING TO EDIT BELOW THIS LINE
   ================================================================== */
var AGS = (function(){
  var LABEL = { car:"Car for sale", ride:"Pick-up & drop-off", property:"Property" };
  var ICON  = { car:"i-car", ride:"i-car", property:"i-home" };

  function status(s){
    s = (s||"available").toString().trim().toLowerCase();
    if (s === "sold") return { text:"Sold", cls:"sold", off:true };
    if (["not available","unavailable","booked","busy","reserved"].indexOf(s) > -1) return { text:"Not available", cls:"na", off:true };
    if (s === "hidden") return { hidden:true };
    return { text:"Available", cls:"", off:false };
  }
  function safe(u){
    u = (u||"").trim();
    if (/^https:\/\//i.test(u)) return u;
    if (/^(\.\/)?[\w\-\/]+\.(jpg|jpeg|png|webp|avif)$/i.test(u)) return u;
    return "";
  }
  function wa(it){
    var msg = it.type === "ride"
      ? "Hello Abiodun Global Services, I would like to book the " + it.title + " for a pick-up."
      : "Hello Abiodun Global Services, I saw the " + it.title + " on your website. Is it available, and what is the price?";
    return "https://wa.me/" + AGS_WHATSAPP + "?text=" + encodeURIComponent(msg);
  }
  function list(type){
    return AGS_LISTINGS.filter(function(it){ return !status(it.status).hidden && (!type || it.type === type); });
  }
  function el(tag, cls, text){ var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function icon(id){
    var ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns,"svg"), u = document.createElementNS(ns,"use");
    s.setAttribute("class","ic"); u.setAttribute("href","#"+id); s.appendChild(u); return s;
  }
  /* opts.onPhoto(src,title) opens the photo viewer; opts.onBook(item) handles "Book this vehicle" */
  function card(it, opts){
    opts = opts || {};
    var st = status(it.status);
    var a = el("article", "listing" + (st.off ? " off" : ""));
    var m = el("div", "media"), src = safe(it.photo);
    if (src){
      var im = document.createElement("img"); im.src = src; im.alt = it.title; im.loading = "lazy";
      if (opts.onPhoto){ im.addEventListener("click", function(){ opts.onPhoto(src, it.title); }); m.appendChild(el("span","zoom-hint","Tap to enlarge")); }
      m.insertBefore(im, m.firstChild);
    } else { m.appendChild(icon(ICON[it.type] || "i-car")); }
    m.appendChild(el("span", "badge status" + (st.cls ? " " + st.cls : ""), st.text));
    a.appendChild(m);
    var b = el("div","lbody");
    b.appendChild(el("span","lcat", LABEL[it.type] || ""));
    b.appendChild(el("h3","", it.title));
    if (it.price) b.appendChild(el("div","lprice", it.price));
    if (it.details) b.appendChild(el("p","lmeta", it.details));
    var btn;
    if (it.type === "ride" && !st.off && opts.onBook){
      btn = el("button","btn btn-red"); btn.type = "button";
      btn.appendChild(document.createTextNode("Book this vehicle ")); btn.appendChild(icon("i-arrow"));
      btn.addEventListener("click", function(){ opts.onBook(it); });
    } else {
      btn = el("a", st.off ? "btn btn-line" : "btn btn-wa"); btn.href = wa(it); btn.target = "_blank"; btn.rel = "noopener";
      btn.appendChild(icon("i-wa"));
      btn.appendChild(document.createTextNode(st.off ? " Ask for something similar" : (it.type === "ride" ? " Book on WhatsApp" : " Ask on WhatsApp")));
    }
    b.appendChild(btn); a.appendChild(b);
    return a;
  }
  return { list:list, card:card, status:status };
})();
